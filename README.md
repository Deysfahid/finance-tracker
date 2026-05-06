# 💎 FinanceIQ — Smart Personal Finance Tracker

A full-stack web application for tracking income/expenses, visualizing finances with charts, and getting smart purchase advice across Amazon, Flipkart & Croma.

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
| GET | `/api/transactions/summary` | Dashboard stats + chart data |
| GET | `/api/products/search?q=iphone` | Price comparison |
| GET | `/api/products/list` | All available products |

---

## 🎨 Features

- ✅ JWT Authentication (Signup/Login)
- ✅ Dashboard with balance, income, expense cards
- ✅ Add/Edit/Delete transactions
- ✅ Filter by type, category, date range
- ✅ Pie, Bar, and Line charts (Chart.js)
- ✅ Monthly budget with progress bar & warnings
- ✅ **Predictive Budgeting** (forecasts your end-of-month spending)
- ✅ **Savings Challenge** (gamified 'No-Spend Days' tracker)
- ✅ **Automated Categorization** (auto-tags categories based on description keywords)
- ✅ Smart Purchase Advisor (35+ products, no paid API)
- ✅ Affordability check vs monthly budget
- ✅ **UPI SMS Parser** (create transactions directly from bank texts)
- ✅ Dark/Light mode toggle
- ✅ Export & Import transactions via CSV
- ✅ **Local Data Storage** (no external database setup needed)
- ✅ Responsive design (mobile-friendly)

---

## ⚙️ Environment Variables (.env)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/finance-tracker
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=30d
```

---

## 🛍️ Supported Products (Purchase Advisor)

iphone 13/14/15, samsung galaxy s23/s24, oneplus 12, macbook air m2, macbook pro m3, dell xps 15, sony wh-1000xm5, airpods pro 2, ps5, xbox series x, nintendo switch oled, samsung 65 inch 4k tv, lg oled 55 inch, kindle paperwhite, apple watch series 9, ipad pro 12.9, and many more!
