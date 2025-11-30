import process from 'node:process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import mysql from 'mysql2/promise'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 4000

const MOCK_DATA_FILES = {
  Amazon: 'mockdata-amazon.json',
  BestBuy: 'mockdata-bestbuy.json',
  Walmart: 'mockdata-walmart.json',
}

const mockDataBySource = {}

for (const [source, file] of Object.entries(MOCK_DATA_FILES)) {
  try {
    const absolutePath = path.resolve(__dirname, file)
    const raw = fs.readFileSync(absolutePath, 'utf8')
    mockDataBySource[source] = JSON.parse(raw)
  } catch (error) {
    console.warn(`Unable to load mock data for ${source} (${file}):`, error.message)
    mockDataBySource[source] = []
  }
}

const formatDateTime = (value) => {
  if (!value) return null
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toISOString().slice(0, 19).replace('T', ' ')
}

const collectMockReviews = (productId) => {
  const results = []
  for (const [source, entries] of Object.entries(mockDataBySource)) {
    const productEntry = (entries || []).find(
      (entry) => entry.product_id?.toUpperCase() === productId,
    )
    if (!productEntry) continue

    ;(productEntry.reviews || []).forEach((review, index) => {
      const reviewId =
        review.review_id ||
        `${productId}-${source}-${index + 1}`.replace(/[^A-Z0-9-]/gi, '')
      results.push({
        product_id: productId,
        source: review.source || source,
        review_id: reviewId,
        author: review.author || review.reviewer_name || null,
        rating: review.rating ?? null,
        title: review.title || null,
        body: review.body || review.content || null,
        created_at: review.created_at ? formatDateTime(review.created_at) : null,
      })
    })
  }
  return results
}

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DB || 'rating_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

app.use(cors())
app.use(express.json())

app.get('/api/health', async (req, res) => {
  try {
    const connection = await pool.getConnection()
    connection.release()
    res.json({ status: 'ok' })
  } catch (error) {
    console.error('Health check failed', error)
    res.status(500).json({ status: 'error' })
  }
})

app.get('/api/products/:id/reviews', async (req, res) => {
  const productId = (req.params.id || '').toUpperCase()
  try {
    const [rows] = await pool.execute(
      `SELECT product_id, source, review_id, author, rating, title, body, created_at, fetched_at
       FROM reviews
       WHERE product_id = ?
       ORDER BY created_at DESC, id DESC`,
      [productId],
    )
    res.json({ reviews: rows })
  } catch (error) {
    console.error('Error fetching reviews', error)
    res.status(500).json({ message: 'Failed to fetch reviews' })
  }
})

app.get('/api/products/:id/aggregate', async (req, res) => {
  const productId = (req.params.id || '').toUpperCase()
  try {
    const [[overall]] = await pool.execute(
      `SELECT COUNT(*) AS totalReviews, AVG(rating) AS overallAverage
       FROM reviews
       WHERE product_id = ?`,
      [productId],
    )

    const [perSourceRows] = await pool.execute(
      `SELECT source, AVG(rating) AS average, COUNT(*) AS count
       FROM reviews
       WHERE product_id = ?
       GROUP BY source`,
      [productId],
    )

    const [histogramRows] = await pool.execute(
      `SELECT rating, COUNT(*) AS count
       FROM reviews
       WHERE product_id = ?
       GROUP BY rating`,
      [productId],
    )

    const histogramMap = new Map(
      histogramRows.map((row) => [Number(row.rating), Number(row.count)]),
    )
    const histogram = Array.from({ length: 5 }, (_, index) => {
      const rating = 5 - index
      return { rating, count: histogramMap.get(rating) || 0 }
    })

    res.json({
      productId,
      totalReviews: Number(overall?.totalReviews) || 0,
      overallAverage:
        overall?.totalReviews > 0 ? Number(overall.overallAverage) : null,
      perSource: perSourceRows.map((row) => ({
        source: row.source,
        average: Number(row.average),
        count: Number(row.count),
      })),
      histogram,
    })
  } catch (error) {
    console.error('Error generating aggregate', error)
    res.status(500).json({ message: 'Failed to fetch aggregate data' })
  }
})

app.post('/api/products/:id/fetch', async (req, res) => {
  const productId = (req.params.id || '').toUpperCase()
  if (!productId) {
    return res.status(400).json({ message: 'Product ID is required' })
  }

  try {
    const reviews = collectMockReviews(productId)
    if (reviews.length === 0) {
      return res.status(404).json({ message: 'No mock reviews available.' })
    }

    const fetchedAt = formatDateTime(new Date())
    const values = reviews.map((review) => [
      review.product_id,
      review.source,
      review.review_id,
      review.author,
      review.rating,
      review.title,
      review.body,
      review.created_at,
      fetchedAt,
    ])

    const placeholders = values.map(() => '(?, ?, ?, ?, ?, ?, ?, ?, ?)').join(', ')
    const flatValues = values.flat()

    await pool.query(
      `INSERT INTO reviews
        (product_id, source, review_id, author, rating, title, body, created_at, fetched_at)
       VALUES ${placeholders}
       ON DUPLICATE KEY UPDATE
        author = VALUES(author),
        rating = VALUES(rating),
        title = VALUES(title),
        body = VALUES(body),
        created_at = VALUES(created_at),
        fetched_at = VALUES(fetched_at)`,
      flatValues,
    )

    res.json({ productId, upserted: values.length })
  } catch (error) {
    console.error('Error fetching mock reviews', error)
    res.status(500).json({ message: 'Failed to fetch reviews from mock data.' })
  }
})

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`)
})

