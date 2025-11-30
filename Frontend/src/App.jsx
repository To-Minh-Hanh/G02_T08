import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import './App.css'

const PRODUCT_SOURCE = [
  {
    id: 'AF2042',
    name: 'iPhone 15 Pro Max',
    image:
      'https://images.unsplash.com/photo-1709859071282-9982d4d7fe81?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'LW2139',
    name: 'Samsung Galaxy S24 Ultra',
    image:
      'https://images.unsplash.com/photo-1705585175110-d25f92c183aa?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'WN2236',
    name: 'Xiaomi 14 Ultra',
    image:
      'https://helios-i.mashable.com/imagery/articles/07aiQGmZBUygcW0o6aNbofJ/images-1.fill.size_2000x2000.v1708410441.jpg',
  },
  {
    id: 'HE2333',
    name: 'Google Pixel 8 Pro',
    image:
      'https://m.media-amazon.com/images/I/71XEjCc4yLL._AC_SL1500_.jpg',
  },
  {
    id: 'SV2430',
    name: 'MacBook Pro 14" M3',
    image:
      'https://tse2.mm.bing.net/th/id/OIP.E8kaJLCpA8MXHNQVjA9xDwHaEK?w=1920&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'DM2527',
    name: 'Dell XPS 13 Plus',
    image:
      'https://i.ebayimg.com/images/g/hccAAOSwOtZleX~b/s-l960.jpg',
  },
  {
    id: 'OD2624',
    name: 'Lenovo Legion 7',
    image:
      'https://p1-ofp.static.pub/fes/cms/2022/08/04/m17ckukv02qkh6zql6qvi9uxzvgm7e864922.png',
  },
  {
    id: 'ZU2721',
    name: 'Asus ROG Strix G16',
    image:
      'https://laptopmedia.com/wp-content/uploads/2023/01/3-4-e1672813305688.jpg',
  },
  {
    id: 'KL2818',
    name: 'MSI Raider GE78',
    image:
      'https://th.bing.com/th/id/R.240784598b85df2ea7c9aa5ad46eefb6?rik=NaMdlT8WLVmvgQ&pid=ImgRaw&r=0',
  },
  {
    id: 'VC2915',
    name: 'iPad Pro M4',
    image:
      'https://tse3.mm.bing.net/th/id/OIP.YLQiBkPzxavfVvLxeXV3pwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'GT3012',
    name: 'Samsung Galaxy Tab S9 Ultra',
    image:
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhYAEKrHVIf6aCWGUIXbmYv0bdrY1vLFZK5VfJxiFK5tfSnPZ4L4Vn6A-J0lb3lGG24GCI00kIN1PF_Da-oh3_9KxC5mVYDnH69Imsd7BwmWdvpwknBTUZG3jPcp23xf63Y81wh6zR4nnQqJrYAWbOL2njBVOh1pQ1GutOVYo9bcuARes4M0zlZIYYxpVFO/s4030/img-5825.jpg',
  },
  {
    id: 'RK3109',
    name: 'Apple Watch Series 10',
    image:
      'https://www.androidauthority.com/wp-content/uploads/2024/09/Apple-Event-September-9-11-48-screenshot-1.jpg',
  },
  {
    id: 'CB3206',
    name: 'Xiaomi Smart Band 8',
    image:
      'https://maytinhvui.com/wp-content/uploads/2023/10/mi-band-8-active-vs-mi-band-8-5-1024x576.jpg',
  },
  {
    id: 'NS3303',
    name: 'Sony WH-1000XM5',
    image:
      'https://fdn.gsmarena.com/imgroot/news/22/05/sony-wh-1000xm5/inline/-1200/gsmarena_001.jpg',
  },
  {
    id: 'YJ3400',
    name: 'Bose QuietComfort Ultra',
    image:
      'https://tse2.mm.bing.net/th/id/OIP.5G3wvrDXmvzhfuYyC2htCAHaGT?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'JA3497',
    name: 'AirPods Pro 2',
    image:
      'https://techtilalle.dk/wp-content/uploads/2022/11/50478-99486-AirPods-Pro-2-lede-xl.jpg',
  },
  {
    id: 'UR3594',
    name: 'Marshall Emberton II',
    image:
      'https://tse1.mm.bing.net/th/id/OIP.awAHU6JQeEKWqIL_HfVWvQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'FI3691',
    name: 'GoPro Hero 12',
    image:
      'https://www.techspot.com/images/products/2023/cameras/org/2023-10-27-product.jpg',
  },
  {
    id: 'QZ3788',
    name: 'DJI Mini 4 Pro',
    image:
      'https://stormsend1.djicdn.com/tpc/uploads/spu/cover/4ea419b081f38056785ae8665d473190@ultra.png',
  },
  {
    id: 'BQ3885',
    name: 'Canon EOS R6 Mark II',
    image:
      'https://amateurphotographer.com/wp-content/uploads/sites/7/2023/02/Canon_EOS_R6_Mark_II-01.jpg?resize=2048',
  },
  {
    id: 'MH3982',
    name: 'Sony A7 IV',
    image:
      'https://amateurphotographer.com/wp-content/uploads/sites/7/2021/10/Sony-A7-IV-15-PA191073-acr.jpg',
  },
  {
    id: 'XY4079',
    name: 'Logitech MX Master 3S',
    image:
      'https://www.macworld.com/wp-content/uploads/2023/01/MX-Master-3S-hero.jpg?quality=50&strip=all',
  },
  {
    id: 'IP4176',
    name: 'Razer DeathAdder V3 Pro',
    image:
      'https://th.bing.com/th/id/R.ec4b6c50fb8b50ff605dcde9391a3736?rik=Jp1zuBU15xm%2bmA&pid=ImgRaw&r=0',
  },
  {
    id: 'TG4273',
    name: 'SteelSeries Apex Pro TKL',
    image:
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6519/6519674cv11d.jpg',
  },
  {
    id: 'EX4370',
    name: 'Keychron K6',
    image:
      'https://th.bing.com/th/id/R.1b66677c98ab78dd6c0e9cbe5e0f21cd?rik=2z7ADGxS3uqmpw&pid=ImgRaw&r=0',
  },
  {
    id: 'PO4467',
    name: 'Razer BlackShark V2 Pro',
    image:
      'https://www.custompc.com/wp-content/sites/custompc/2023/04/Razer-Blackshark-V2-Pro-2023-01.jpg',
  },
  {
    id: 'AF4564',
    name: 'Elgato Stream Deck MK.2',
    image:
      'https://tse1.mm.bing.net/th/id/OIP.h5K4HrWoH8EtUIZMT9VjbAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'LW4661',
    name: 'Samsung T7 Shield SSD',
    image:
      'https://img.us.news.samsung.com/us/wp-content/uploads/2023/01/30090051/SamsungT7Shield_R-Perspective_Black-scaled.jpg',
  },
  {
    id: 'WN4758',
    name: 'WD Black SN850X',
    image:
      'https://www.westerndigital.com/content/dam/store/en-us/assets/products/internal-storage/wd-black-sn850x-nvme-ssd/gallery/wd-black-sn850x-nvme-ssd-angled.png.thumb.1280.1280.png',
  },
  {
    id: 'HE4855',
    name: 'Seagate One Touch HDD',
    image:
      'https://tse4.mm.bing.net/th/id/OIP.j1eCfFrXthtya9YuuZWAOQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'SV4952',
    name: 'Anker PowerCore 20,000mAh',
    image:
      'https://i5.walmartimages.com/seo/Anker-Power-Bank-PowerCore-10K-Compact-Travel-Ready-10-000mAh-Battery-Pack-PowerIQ-Charging-Technology-5V-3A-High-Speed-Charging-iPhone-iPad-and-More_603af851-b08a-4764-851c-2123d52a47c6.1ed5ec5e1f27dcfbb3087eadf7fbcd2d.jpeg?odnHeight=573&odnWidth=573&odnBg=FFFFFF',
  },
  {
    id: 'DM5049',
    name: 'Baseus GaN 65W Charger',
    image:
      'https://img.gkbcdn.com/s3/p/2020-05-12/Baseus-65W-GaN-Fast-Charger-PD3-0-QC4-0-US-Plug-Black-903035-.jpg',
  },
  {
    id: 'OD5146',
    name: 'Ugreen 100W USB-C Hub',
    image:
      'https://m.media-amazon.com/images/I/61clpS0XRkL._AC_SL1500_.jpg',
  },
  {
    id: 'ZU5243',
    name: 'TP-Link Archer AX72',
    image:
      'https://th.bing.com/th/id/OIP.H_uooZOCYfxGRo82lS11GwHaE7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'KL5340',
    name: 'Google Nest WiFi Pro',
    image:
      'https://www.theeffect.net/wp-content/uploads/2020/05/Google-Nest-Wifi-Router-Point-Packaging-scaled.jpg',
  },
  {
    id: 'VC5437',
    name: 'Xiaomi Smart Camera C400',
    image:
      'https://tse3.mm.bing.net/th/id/OIP.4ETiyAPgfboy4OQzh_2yhQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'GT5534',
    name: 'Ezviz C6N 1080P',
    image:
      'https://down-id.img.susercontent.com/file/id-11134207-7r98t-llz4b15bz7vv91',
  },
  {
    id: 'RK5631',
    name: 'Philips Smart LED Bulb',
    image:
      'https://i5.walmartimages.com/asr/bb0bb281-126f-4d91-aefe-f022cea5bd42.628cdb0b7472766f0293777da6d3e211.jpeg',
  },
  {
    id: 'CB5728',
    name: 'Xiaomi Mi Air Purifier 4',
    image:
      'https://tse2.mm.bing.net/th/id/OIP.Y1IYFbCezokdyUqDUPB20wHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'NS5825',
    name: 'Dyson V15 Detect',
    image:
      'https://tse3.mm.bing.net/th/id/OIP.gX6kkPoeFqSGmxb0TuQY3AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'YJ5922',
    name: 'Roborock S8 Pro Ultra',
    image:
      'https://m.media-amazon.com/images/I/71d5+PcCDlL._AC_SL1500_.jpg',
  },
  {
    id: 'JA6019',
    name: 'Instant Pot Duo 7-in-1',
    image:
      'https://images-na.ssl-images-amazon.com/images/I/71lONZDrnyL.jpg',
  },
  {
    id: 'UR6116',
    name: 'Sharp Healsio Air Fryer',
    image:
      'https://my.sharp/sites/default/files/uploads/2023-02/KFAF50%2C70MST%203.jpg',
  },
  {
    id: 'FI6213',
    name: 'Xiaomi Mijia Smart Kettle Pro',
    image:
      'https://gizcoupon.com/wp-content/uploads/2022/11/NEW-XIAOMI-MIJIA-Smart-Kettle-2-Pro-Electric-Kettles-Kitchen-Appliances-LED-Display-24H-Intelligent-Temperature-3.jpg',
  },
  {
    id: 'QZ6310',
    name: 'Panasonic Nanoe Hair Dryer',
    image:
      'https://shop.panasonic.com/cdn/shop/files/EH-NA67-W_US_STANDARD_05.jpg?v=1699875231&width=2400',
  },
  {
    id: 'BQ6407',
    name: 'Kindle Paperwhite 11th Gen',
    image:
      'https://static1.xdaimages.com/wordpress/wp-content/uploads/2023/01/kindle-paperwhite-11th-gen-10-1.jpg',
  },
  {
    id: 'MH6504',
    name: 'Nintendo Switch OLED',
    image:
      'https://th.bing.com/th/id/R.820145c55f74714e01ae485021f40e40?rik=AKeLgOwllJkQdg&pid=ImgRaw&r=0',
  },
  {
    id: 'XY6601',
    name: 'PlayStation 5 Slim',
    image:
      'https://tse4.mm.bing.net/th/id/OIP.KIJ2ouB5iImK_w0yTa-JGQHaDl?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: 'IP6698',
    name: 'Xbox Series X',
    image:
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/d42c6a54-5b97-4707-8b4a-a8d3c7767c52.png',
  },
  {
    id: 'TG6795',
    name: 'Meta Quest 3',
    image:
      'https://www.androidauthority.com/wp-content/uploads/2023/06/Meta-Quest-3-official.jpg',
  },
  {
    id: 'EX6892',
    name: 'Apple Vision Pro',
    image:
      'https://tse3.mm.bing.net/th/id/OIP.s0ySUMTZZdjwuxIIOVhTfAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
]

const PRODUCT_CATALOG = PRODUCT_SOURCE

const API_BASE_URL = 'http://localhost:4000'

const REVIEW_SOURCES = ['Amazon', 'BestBuy', 'Walmart']

const REVIEW_PAGE_TAGLINES = [
  'Fresh cross-platform reviews pulled from Amazon, BestBuy, and Walmart.',
  'A neutral snapshot so you can buy with confidence before checkout.',
  'Community data, cleaned up with zero sponsored noise.',
]

const Spinner = ({ size = 'md' }) => (
  <span className={`spinner spinner--${size}`} aria-hidden="true" />
)

const formatDate = (isoDate) => {
  if (!isoDate) return ''
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return ''
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const ITEMS_PER_PAGE = 8

// Component để hiển thị source tag với màu riêng
function SourceTag({ source }) {
  const getSourceClass = (sourceName) => {
    const classMap = {
      Amazon: 'source-tag--amazon',
      BestBuy: 'source-tag--bestbuy',
      Walmart: 'source-tag--walmart',
    }
    return classMap[sourceName] || 'source-tag--default'
  }

  return (
    <span className={`source-tag ${getSourceClass(source)}`}>
      {source}
    </span>
  )
}

function MarketplacePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  
  // Lấy trang hiện tại từ URL query params, mặc định là 1
  const currentPageFromUrl = parseInt(searchParams.get('page') || '1', 10)
  const [currentPage, setCurrentPage] = useState(currentPageFromUrl)

  // Đồng bộ state với URL khi URL thay đổi (từ bên ngoài như browser back/forward)
  useEffect(() => {
    const pageFromUrl = parseInt(searchParams.get('page') || '1', 10)
    setCurrentPage(pageFromUrl)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()])

  const filteredProducts = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase()
    const filtered = PRODUCT_CATALOG.filter((product) =>
      product.name.toLowerCase().includes(normalized)
    )

    return filtered.sort((a, b) => a.name.localeCompare(b.name))
  }, [searchTerm])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE))
  const currentPageSafe = Math.min(currentPage, totalPages)
  const paginatedProducts = filteredProducts.slice(
    (currentPageSafe - 1) * ITEMS_PER_PAGE,
    currentPageSafe * ITEMS_PER_PAGE
  )

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
    // Reset về trang 1 khi search, và cập nhật URL
    const newParams = new URLSearchParams(searchParams)
    newParams.set('page', '1')
    setSearchParams(newParams)
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    // Cập nhật URL query params khi đổi trang
    const newParams = new URLSearchParams(searchParams)
    if (page === 1) {
      newParams.delete('page')
    } else {
      newParams.set('page', page.toString())
    }
    setSearchParams(newParams, { replace: true })
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="hero__text">
          <p className="hero__eyebrow">Marketplace review collective</p>
          <h1>Rating Marketplace Hub</h1>
          <p>
            We weave together calm, trustworthy verdicts from the biggest e-commerce
            marketplaces so you can compare favorites without juggling endless tabs.
          </p>
        </div>
      </header>

      <section className="filter-panel">
        <div className="filter-panel__info">
          <p className="filter-panel__eyebrow">Review vault search</p>
          <h2>Find trusted picks in seconds</h2>
          <p>
            Jump between curated categories sourced from Amazon, BestBuy, Walmart and
            more to spotlight the devices real shoppers rave about today.
          </p>
          <ul className="filter-panel__metrics">
            <li>
              <span className="value">{PRODUCT_CATALOG.length}</span>
              <span className="label">Catalog items</span>
            </li>
            <li>
              <span className="value">1020</span>
              <span className="label">Verified reviews</span>
            </li>
            <li>
              <span className="value">3</span>
              <span className="label">Data Sources</span>
            </li>
          </ul>
        </div>
        <div className="filter-panel__input">
          <label htmlFor="search" className="visually-hidden">
            Search products
          </label>
          <div className="filter-panel__field">
            <span className="filter-panel__icon" aria-hidden="true">⌕</span>
            <input
              id="search"
              type="search"
              placeholder="Type product name..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
            {searchTerm && (
              <button
                type="button"
                className="filter-panel__clear"
                aria-label="Clear search"
                onClick={() => setSearchTerm('')}
              >
                ×
              </button>
            )}
            <span className="filter-panel__glow" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="product-grid">
        {paginatedProducts.length === 0 ? (
          <p className="product-grid__empty">No matching products found.</p>
        ) : (
          paginatedProducts.map((product) => (
            <Link
              key={product.id}
              className="product-card"
              to={`/${product.id}/reviews?fromPage=${currentPageSafe}`}
              aria-label={`Open reviews for ${product.name}`}
            >
              <div className="product-card__image">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
              <div className="product-card__body">
                <h3>{product.name}</h3>
                <span className="product-card__cta">View reviews ↗</span>
              </div>
            </Link>
          ))
        )}
      </section>

      <section className="pagination">
        <button
          type="button"
          className="pagination__btn"
          onClick={() => handlePageChange(Math.max(1, currentPageSafe - 1))}
          disabled={currentPageSafe === 1}
        >
          ← Prev
        </button>
        {Array.from({ length: totalPages }).map((_, index) => {
          const page = index + 1
          const isActive = page === currentPageSafe
          return (
            <button
              key={page}
              type="button"
              className={`pagination__page ${isActive ? 'is-active' : ''}`}
              onClick={() => handlePageChange(page)}
              aria-current={isActive ? 'page' : undefined}
            >
              {page}
            </button>
          )
        })}
        <button
          type="button"
          className="pagination__btn"
          onClick={() => handlePageChange(Math.min(totalPages, currentPageSafe + 1))}
          disabled={currentPageSafe === totalPages}
        >
          Next →
        </button>
      </section>
    </div>
  )
}

function ProductReviewsPage() {
  const { productId = '' } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const normalizedId = productId.toUpperCase()
  const product = PRODUCT_CATALOG.find((item) => item.id === normalizedId)
  
  // Lấy trang từ URL nếu có
  const fromPage = searchParams.get('fromPage')

  const [reviews, setReviews] = useState([])
  const [aggregate, setAggregate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [refreshToken, setRefreshToken] = useState(0)
  const [fetching, setFetching] = useState(false)

  useEffect(() => {
    let isSubscribed = true
    const controller = new AbortController()

    const fetchData = async () => {
      if (!product) {
        setReviews([])
        setAggregate(null)
        setLoading(false)
        return
      }
      try {
        setLoading(true)
        setError(null)
        const [reviewsRes, aggregateRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/products/${normalizedId}/reviews`, {
            signal: controller.signal,
          }),
          fetch(`${API_BASE_URL}/api/products/${normalizedId}/aggregate`, {
            signal: controller.signal,
          }),
        ])

        if (!isSubscribed) return

        if (!reviewsRes.ok || !aggregateRes.ok) {
          throw new Error('Failed to load reviews')
        }

        const reviewsJson = await reviewsRes.json()
        const aggregateJson = await aggregateRes.json()

        setReviews(reviewsJson.reviews || [])
        setAggregate(aggregateJson)
      } catch (fetchError) {
        if (isSubscribed && fetchError.name !== 'AbortError') {
          console.error(fetchError)
          setError('Unable to load reviews right now.')
          setReviews([])
          setAggregate(null)
        }
      } finally {
        if (isSubscribed) {
          setLoading(false)
        }
      }
    }

    fetchData()
    return () => {
      isSubscribed = false
      controller.abort()
    }
  }, [normalizedId, product, refreshToken])

  const detailTagline =
    REVIEW_PAGE_TAGLINES[normalizedId.charCodeAt(0) % REVIEW_PAGE_TAGLINES.length]
  const handleJumpToReviews = () => {
    const section = document.getElementById('reviewListSection')
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const handleFetchReviews = async () => {
    if (!product || fetching) return
    try {
      setFetching(true)
      setError(null)
      const response = await fetch(`${API_BASE_URL}/api/products/${normalizedId}/fetch`, {
        method: 'POST',
      })
      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.message || 'Failed to fetch latest reviews.')
      }
      setRefreshToken((token) => token + 1)
      handleJumpToReviews()
    } catch (fetchError) {
      console.error(fetchError)
      setError(fetchError.message || 'Unable to fetch latest reviews right now.')
    } finally {
      setFetching(false)
    }
  }

  const handleBack = () => {
    if (fromPage && parseInt(fromPage, 10) > 1) {
      navigate(`/?page=${fromPage}`)
    } else {
      navigate(-1)
    }
  }

  if (!product) {
    const handleBackToCatalog = () => {
      if (fromPage && parseInt(fromPage, 10) > 1) {
        navigate(`/?page=${fromPage}`)
      } else {
        navigate('/')
      }
    }
    return (
      <div className="app detail">
        <div className="detail__not-found">
          <p>We couldn&apos;t find that product. Try returning to the main catalog.</p>
          <button type="button" className="back-button" onClick={handleBackToCatalog}>
            Back to catalog
          </button>
        </div>
      </div>
    )
  }

  const overallAverage = aggregate?.overallAverage ?? 0
  const totalReviews = aggregate?.totalReviews ?? 0
  const hasReviews = totalReviews > 0

  return (
    <div className="app detail">
      <button type="button" className="back-button" onClick={handleBack}>
        ← Back
      </button>
      <section className="detail__hero">
        <div className="detail__hero-text">
          <p className="hero__eyebrow">SourceBreakdown</p>
          <h1>{product.name}</h1>
          <p>{detailTagline}</p>
          <div className="detail__meta">
            <div>
              <span className="value">
                {overallAverage ? `${overallAverage.toFixed(1)}★` : '—'}
              </span>
              <span className="label">Avg rating</span>
            </div>
            <div>
              <span className="value">{hasReviews ? totalReviews : '—'}</span>
              <span className="label">reviews</span>
            </div>
                <button
                  type="button"
                  className="detail__cta"
                  onClick={handleFetchReviews}
                  disabled={fetching}
                >
                  {fetching && <Spinner size="inline" />}
                  {fetching ? 'Fetching…' : 'Fetch reviews'}
                </button>
          </div>
        </div>
        <div className="detail__hero-figure">
          <img src={product.image} alt={product.name} loading="lazy" />
        </div>
      </section>

      {loading && (
        <div className="detail__loading">
          <div className="loading-spinner">
            <div className="loading-spinner__ring"></div>
            <div className="loading-spinner__ring"></div>
            <div className="loading-spinner__ring"></div>
          </div>
          <p>Loading reviews for {product.name}…</p>
        </div>
      )}

      {hasReviews ? (
        <>
          <SourceBreakdown data={aggregate?.perSource || []} />
          <ReviewStats aggregate={aggregate} />
          <ReviewList reviews={reviews} />
        </>
      ) : (
        !loading &&
        !error && (
          <section className="panel empty-panel">
            <p>No reviews yet — click “Fetch Reviews” to retrieve them.</p>
          </section>
        )
      )}
      {error && <p className="detail__not-found">{error}</p>}
    </div>
  )
}

function SourceBreakdown({ data }) {
  return (
    <section className="panel source-breakdown">
      <header className="panel__header">
        <div>
          <p className="panel__eyebrow">SourceBreakdown</p>
          <h2>Average rating per platform</h2>
        </div>
        <span className="panel__hint">Live data sourced from Amazon · BestBuy · Walmart</span>
      </header>
      <div className="source-breakdown__rows">
        {data.map((item) => (
          <div key={item.source} className="source-breakdown__row">
            <div className="source-breakdown__label">
              <SourceTag source={item.source} />
              <strong>{item.average.toFixed(1)}★</strong>
            </div>
            <div className="source-breakdown__bar">
              <div
                className="source-breakdown__bar-fill"
                style={{ width: `${(item.average / 5) * 100}%` }}
              />
            </div>
            <span className="source-breakdown__sample">{item.count} reviews</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function ReviewStats({ aggregate }) {
  const histogram = aggregate?.histogram || []
  const total = histogram.reduce((sum, bucket) => sum + bucket.count, 0)
  return (
    <section className="panel review-stats">
      <div className="review-stats__histogram">
        <p className="panel__eyebrow">ReviewStats</p>
        <h2>Rating distribution</h2>
        {histogram.map((bucket) => {
          const percentage = total ? (bucket.count / total) * 100 : 0
          return (
            <div key={bucket.rating} className="histogram__row">
              <span className="histogram__label">{bucket.rating}★</span>
              <div className="histogram__bar">
                <div
                  className="histogram__bar-fill"
                  style={{ width: `${percentage}%` }}
                  aria-label={`${bucket.count} reviews`}
                />
              </div>
              <span className="histogram__count">{bucket.count}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function ReviewList({ reviews }) {
  const [selectedSource, setSelectedSource] = useState('All')
  const [selectedRating, setSelectedRating] = useState('All')
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 5

  const filtered = useMemo(() => {
    let result = reviews

    // Lọc theo source
    if (selectedSource !== 'All') {
      result = result.filter((review) => review.source === selectedSource)
    }

    // Lọc theo rating
    if (selectedRating !== 'All') {
      const ratingNum = parseInt(selectedRating, 10)
      result = result.filter((review) => review.rating === ratingNum)
    }

    return result
  }, [reviews, selectedSource, selectedRating])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPageSafe = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPageSafe - 1) * PAGE_SIZE, currentPageSafe * PAGE_SIZE)

  return (
    <section className="panel review-list" id="reviewListSection">
      <header className="panel__header">
        <div>
          <p className="panel__eyebrow">ReviewList</p>
          <h2>Recent verified reviews</h2>
        </div>
        <div className="review-list__filters-wrapper">
          <div className="review-list__filters">
            <span className="review-list__filter-label">Source:</span>
            {['All', ...REVIEW_SOURCES].map((source) => (
              <button
                key={source}
                type="button"
                className={`filter-chip ${selectedSource === source ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedSource(source)
                  setPage(1)
                }}
              >
                {source}
              </button>
            ))}
          </div>
          <div className="review-list__filters">
            <span className="review-list__filter-label">Rating:</span>
            {['All', '5', '4', '3', '2', '1'].map((rating) => (
              <button
                key={rating}
                type="button"
                className={`filter-chip filter-chip--rating ${selectedRating === rating ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedRating(rating)
                  setPage(1)
                }}
              >
                {rating === 'All' ? 'All' : `${rating}★`}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="review-list__items">
        {paginated.map((review) => (
          <article key={review.review_id} className="review-card">
            <div className="review-card__header">
              <div>
                <h3>{review.author || 'Anonymous'}</h3>
                <SourceTag source={review.source} />
              </div>
              <span className="review-card__rating">{review.rating}★</span>
            </div>
            {review.title && <p className="review-card__title">{review.title}</p>}
            {review.body && <p>{review.body}</p>}
            <span className="review-card__date">
              {formatDate(review.created_at) || formatDate(review.fetched_at) || '—'}
            </span>
          </article>
        ))}
      </div>

      <div className="review-list__pagination">
        <button
          type="button"
          onClick={() => setPage(Math.max(1, currentPageSafe - 1))}
          disabled={currentPageSafe === 1}
        >
          ← Prev
        </button>
        <span>
          Page {currentPageSafe} / {totalPages}
        </span>
        <button
          type="button"
          onClick={() => setPage(Math.min(totalPages, currentPageSafe + 1))}
          disabled={currentPageSafe === totalPages}
        >
          Next →
        </button>
      </div>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MarketplacePage />} />
        <Route path="/:productId/reviews" element={<ProductReviewsPage />} />
        <Route path="*" element={<MarketplacePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App