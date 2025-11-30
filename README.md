# Rating Marketplace Hub

A modern web application that aggregates and displays product reviews from multiple e-commerce platforms (Amazon, BestBuy, and Walmart) in one unified interface. Compare products and read verified reviews from different sources without juggling multiple tabs.

## 🌟 Features

### Product Catalog
- **Browse Products**: View a curated catalog of 50+ products across various categories (smartphones, laptops, tablets, wearables, audio devices, cameras, gaming consoles, and more)
- **Search Functionality**: Real-time search to quickly find products by name
- **Pagination**: Navigate through products with an intuitive pagination system (8 items per page)
- **URL State Management**: Page numbers are preserved in URL, allowing you to bookmark or share specific pages

### Product Detail Pages
- **Comprehensive Reviews**: View aggregated reviews from Amazon, BestBuy, and Walmart for each product
- **Source Breakdown**: See average ratings per platform with visual breakdown bars
- **Rating Distribution**: Histogram showing the distribution of ratings (1-5 stars)
- **Review Statistics**: Get insights into review patterns and ratings

### Advanced Filtering
- **Filter by Source**: Filter reviews by platform (Amazon, BestBuy, Walmart, or All)
- **Filter by Rating**: Filter reviews by star rating (1★, 2★, 3★, 4★, 5★, or All)
- **Combined Filters**: Use both source and rating filters simultaneously
- **Pagination**: Navigate through filtered results (5 reviews per page)

### Review Management
- **Fetch Latest Reviews**: Manually trigger fetching of the latest reviews from all sources
- **Real-time Updates**: Reviews are fetched from the backend API and displayed in real-time
- **Review Details**: Each review displays:
  - Author name
  - Source platform (with color-coded tags)
  - Star rating
  - Review title and body
  - Publication date

### User Interface
- **Modern Design**: Beautiful gradient-based UI with smooth animations
- **Color-Coded Source Tags**: 
  - Amazon: Orange gradient
  - BestBuy: Purple gradient
  - Walmart: Blue gradient
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Mobile-First**: Compact card layouts for mobile screens
- **Smooth Navigation**: Seamless page transitions with React Router

## 🛠️ Technology Stack

### Frontend
- **React 19**: Modern React with hooks
- **React Router DOM 7**: Client-side routing
- **Vite**: Fast build tool and dev server
- **CSS3**: Custom styling with gradients, animations, and responsive design

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web server framework
- **MySQL2**: Database connectivity
- **CORS**: Cross-origin resource sharing

## 📦 Installation

1. **Extract the project files**
   - Unzip the project ZIP file to your desired location
   - Navigate to the extracted folder
   ```bash
   cd RatingWebsite
   ```

2. **Install Node.js dependencies**
   ```bash
   npm install
   ```

3. **Set up MySQL Database**

   a. **Install MySQL** (if not already installed)
   - Download and install MySQL from [mysql.com](https://dev.mysql.com/downloads/mysql/)
   - Or use a package manager:
     - **Windows**: Download MySQL Installer
     - **macOS**: `brew install mysql`
     - **Linux**: `sudo apt-get install mysql-server` (Ubuntu/Debian) or `sudo yum install mysql-server` (CentOS/RHEL)

   b. **Start MySQL service**
   ```bash
   # Windows (run as Administrator)
   net start MySQL80

   # macOS
   brew services start mysql

   # Linux
   sudo systemctl start mysql
   ```

   c. **Create database and user**
   ```sql
   -- Login to MySQL
   mysql -u root -p

   -- Create database
   CREATE DATABASE rating_db;

   -- Create user (optional, or use root)
   CREATE USER 'rating_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON rating_db.* TO 'rating_user'@'localhost';
   FLUSH PRIVILEGES;

   -- Use the database
   USE rating_db;
   ```

   d. **Import the database schema and data** (Recommended)
   
   The project includes a pre-configured SQL export file in the `Database` folder. You can import it to automatically create the `reviews` table with sample data.
   
   **Method 1: Using MySQL command line**
   ```bash
   # From the project root directory
   mysql -u root -p rating_db < Database/rating_db_export.sql
   
   # Or if using a specific user
   mysql -u rating_user -p rating_db < Database/rating_db_export.sql
   ```
   
   **Method 2: Using MySQL command line (interactive)**
   ```bash
   # Login to MySQL
   mysql -u root -p
   
   # Use the database
   USE rating_db;
   
   # Import the SQL file (use absolute path or relative path from MySQL directory)
   SOURCE Database/rating_db_export.sql;
   ```
   
   **Method 3: Using MySQL Workbench or phpMyAdmin**
   - Open MySQL Workbench or phpMyAdmin
   - Select the `rating_db` database
   - Go to "Server" → "Data Import" (MySQL Workbench) or "Import" tab (phpMyAdmin)
   - Select the file: `Database/rating_db_export.sql`
   - Click "Start Import" or "Go"
   
   **Note:** The SQL file will automatically create the `reviews` table with the correct structure and may include sample data.

   e. **Create the reviews table manually** (Alternative)
   
   If you prefer to create the table manually without importing the SQL file, you can use the following SQL:
   ```sql
   CREATE TABLE reviews (
     id INT AUTO_INCREMENT PRIMARY KEY,
     product_id VARCHAR(50) NOT NULL,
     source VARCHAR(50) NOT NULL,
     review_id VARCHAR(50) NOT NULL,
     author VARCHAR(100),
     rating INT CHECK (rating BETWEEN 1 AND 5),
     title VARCHAR(255),
     body TEXT,
     created_at DATETIME,
     fetched_at DATETIME,
     UNIQUE KEY(product_id, source, review_id)
   );
   ```

   **Table Structure Notes:**
   - `review_id + source + product_id` ensures uniqueness and avoids duplicates
   - `fetched_at` tracks when the review was retrieved from the source
   - `rating` is constrained between 1 and 5

4. **Configure database connection**

   Update the MySQL connection settings in `Backend/server.js` or set environment variables:
   
   **Option 1: Environment variables (recommended)**
   ```bash
   # Create a .env file (optional)
   export MYSQL_HOST=localhost
   export MYSQL_USER=rating_user
   export MYSQL_PASSWORD=your_password
   export MYSQL_DB=rating_db
   export PORT=4000
   ```

   **Option 2: Direct configuration in Backend/server.js**
   ```javascript
   const pool = mysql.createPool({
     host: 'localhost',
     user: 'rating_user',
     password: 'your_password',
     database: 'rating_db',
     // ...
   })
   ```

5. **Update API base URL** (if needed)
   - Update the `API_BASE_URL` constant in `Frontend/src/App.jsx` if your backend runs on a different port or domain
   ```javascript
   const API_BASE_URL = 'http://localhost:4000'
   ```

6. **Start the development servers**
   ```bash
   # Terminal 1: Start frontend dev server
   npm run dev

   # Terminal 2: Start backend server
   npm run server
   ```

7. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

## 🚀 Usage

### Frontend Development
```bash
npm run dev
```
Starts the Vite dev server, typically on `http://localhost:5173`

### Backend Server
```bash
npm run server
```
Starts the Node.js server (using Express.js) on port 4000 (or PORT from environment)

### API Endpoints

The backend provides the following endpoints:

- `GET /api/products/:productId/reviews` - Get all reviews for a product
- `GET /api/products/:productId/aggregate` - Get aggregated statistics (average ratings, distribution, etc.)
- `POST /api/products/:productId/fetch` - Trigger fetching latest reviews

## 📱 Responsive Breakpoints

- **Desktop**: Full 4-column grid layout
- **Tablet** (≤900px): Adjusted layouts for filter panels and detail pages
- **Mobile** (≤640px): Single column layout with compact cards
- **Small Mobile** (≤480px): Further optimized spacing and typography

## 🎨 Key Components

### MarketplacePage
Main landing page displaying the product catalog with search and pagination.

### ProductReviewsPage
Detail page showing:
- Product information and image
- Source breakdown with average ratings
- Rating distribution histogram
- Filterable review list
- Fetch reviews button

### SourceTag
Reusable component displaying source platform with color-coded gradient tags.

### ReviewList
Component with dual filtering (source + rating) and pagination.

## 📂 Project Structure

```
RatingWebsite/
├── Frontend/
│   ├── src/
│   │   ├── App.jsx          # Main application component with routing
│   │   ├── App.css          # Global styles and component styles
│   │   ├── index.css        # Base styles and CSS reset
│   │   └── main.jsx         # Application entry point
│   ├── index.html           # HTML entry point
│   ├── vite.config.js       # Vite configuration
│   ├── eslint.config.js     # ESLint configuration
│   └── public/              # Public assets
├── Backend/
│   ├── server.js            # Node.js backend server (using Express.js)
│   └── mockdata-*.json      # Mock review data for different sources
├── Database/
│   └── rating_db_export.sql  # Database export file
├── package.json             # Dependencies and scripts
└── README.md               # This file
```

## 🔧 Configuration

### API Base URL
Update the `API_BASE_URL` constant in `Frontend/src/App.jsx` to point to your backend server:
```javascript
const API_BASE_URL = 'http://localhost:4000'  // For local development
// or
const API_BASE_URL = 'https://your-api-domain.com'  // For production
```

### Database Configuration
The MySQL connection is configured in `Backend/server.js` using environment variables or default values:

**Environment Variables:**
- `MYSQL_HOST` - MySQL host (default: `localhost`)
- `MYSQL_USER` - MySQL username (default: `root`)
- `MYSQL_PASSWORD` - MySQL password (default: empty)
- `MYSQL_DB` - Database name (default: `rating_db`)
- `PORT` - Server port (default: `4000`)

**Default Configuration:**
```javascript
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DB || 'rating_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})
```

## 📝 Features in Detail

### Search & Filter
- Real-time product search as you type
- Search resets pagination to page 1
- Clear search button for quick reset

### Pagination
- URL-based pagination state
- Preserves page number when navigating to product details and back
- Responsive pagination controls

### Review Filtering
- Independent filters for source and rating
- Filters can be combined for precise results
- Filter state resets pagination automatically
- Visual feedback for active filters

### Source Tags
- Distinctive color schemes for each platform
- Gradient backgrounds for visual appeal
- Consistent styling across the application

## 🎯 Future Enhancements

Potential improvements:
- User authentication and saved preferences
- Comparison tool for multiple products
- Export reviews to PDF/CSV
- Advanced analytics and insights
- Review sentiment analysis
- Product recommendations

## 📄 License

This project is open source and available for educational purposes. Feel free to use, modify, and distribute as needed.

## 👥 Contributing

This is an open-source educational project. Contributions, suggestions, and feedback are welcome!

## 📚 Educational Purpose

This project was developed as an academic submission demonstrating:
- Full-stack web development with React and Express.js
- Database integration with MySQL
- RESTful API design
- Responsive web design
- Modern UI/UX practices

---

Built with ❤️ using React and Express.js
