# 💎 FinanceIQ — Smart Personal Finance Tracker

A full-stack web application for tracking income/expenses, visualizing finances with charts, and getting smart purchase advice across major shopping platforms.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- **No Database Required!** (Uses local lightweight JSON file storage)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### 3. Open Browser
Visit → **http://localhost:5000**

---

## 📁 Project Structure

```
Finance Tracker/
├── public/
│   ├── index.html          # Single-page app
│   ├── css/styles.css      # All styling (dark + light themes)
│   └── js/
│       ├── api.js          # Backend API calls
│       ├── charts.js       # Chart.js wrappers
│       ├── ambient.js      # Animated background
│       └── app.js          # Main application logic
├── server/
│   ├── models/
│   │   ├── User.js         # User schema (bcrypt hashed password)
│   │   ├── Transaction.js  # Income/Expense schema
│   │   └── Product.js      # Product schema
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   └── productController.js  # 35+ mock products
│   ├── routes/
│   │   ├── auth.js
│   │   ├── transactions.js
│   │   └── products.js
│   ├── middleware/auth.js   # JWT middleware
│   └── server.js           # Express entry point
├── .env                    # Environment config
└── package.json
```

---

## 🔗 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login + get JWT |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/budget` | Update monthly budget |
| GET | `/api/transactions` | List transactions (filter by type/category/date) |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |
| DELETE | `/api/transactions/all` | Delete all transactions for current user |
| GET | `/api/transactions/summary` | Dashboard stats + chart data |
| GET | `/api/products/search?q=iphone` | Price comparison |
| GET | `/api/products/list` | All available products |

---

## 🎨 Features

- ✅ JWT Authentication (Signup/Login)
- ✅ Neon glass UI with animated 3D-style falling coins background
- ✅ Dashboard with balance, income, expense cards and recent transactions
- ✅ Add/Edit/Delete transactions + bulk delete
- ✅ Filter by type, category, date range
- ✅ Pie, Bar, and Line charts (Chart.js)
- ✅ Monthly budget with progress bar & warnings
- ✅ Predictive Budgeting (forecasts your end-of-month spending)
- ✅ Savings Challenge (No-Spend Days tracker)
- ✅ Automated Categorization (auto-tags categories based on description keywords)
- ✅ Smart Purchase Advisor with expanded catalog (fashion, jewelry, baby care, stationery, home, and more)
- ✅ Affordability check vs monthly budget
- ✅ UPI SMS Parser (create transactions directly from bank texts)
- ✅ Dark/Light mode toggle
- ✅ Export & Import transactions via CSV
- ✅ Local Data Storage (no external database setup needed)
- ✅ Responsive design (mobile-friendly)

---

## ⚙️ Environment Variables (.env)

```
PORT=5000
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=30d
```

---

## 🛍️ Supported Products (Purchase Advisor)

Includes electronics, laptops, audio, TVs, gaming, fashion, jewelry, baby care, stationery, home appliances, kitchen, sports, books, toys, automotive, pet supplies, and grocery essentials.
