# KidsNest — Full-Stack Kids Fashion E-Commerce Platform

KidsNest is a full-stack e-commerce web application built with **React 19 + Vite + Tailwind CSS v4** on the frontend and **Node.js + Express + MongoDB (Mongoose)** on the backend.

> **Important Note on Live Verification:** The backend code, Mongoose schemas, idempotent seed script, Razorpay/Cloudinary/SMTP integrations, and automated unit tests are implemented and verified. Local `mongod` is not installed on this development machine yet, so live DB/API integration testing requires either installing MongoDB locally or providing a development **MongoDB Atlas** URI in `server/.env`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, React Router 7, Framer Motion, Axios, `react-hot-toast`, `react-icons` |
| **Backend** | Node.js 24, Express 5, Mongoose 8, Zod validation, `helmet`, `cors`, `express-rate-limit` |
| **Auth** | `bcryptjs` password hashing + JWT stored in `httpOnly` cookies + role-based access (`customer` / `admin`) |
| **Database** | MongoDB / MongoDB Atlas (separate dev & prod databases) |
| **Images** | Cloudinary (server-side uploads, WebP transform) |
| **Payments** | Razorpay (**test mode first**) + Cash on Delivery (COD) with server-side HMAC-SHA256 verification & webhook idempotency |
| **Email** | Configurable SMTP via Nodemailer (never fakes delivery on failure) |
| **Hosting** | Vercel (Frontend, `vercel.json`) + Render (Backend, `render.yaml`) + MongoDB Atlas |

---

## Folder Structure

```text
kids-store/
├── .env.example              # Frontend env placeholders
├── vercel.json               # SPA routing fallback for Vercel
├── render.yaml               # Backend service blueprint for Render
├── public/images/            # Compressed WebP storefront assets
├── src/
│   ├── config/store.js       # Unified store contact info
│   ├── context/              # AuthContext, CartContext, WishlistContext
│   ├── data/                 # Canonical catalog (26 items, 56 variants), categoryTree, brands, sizeChart, coupons
│   ├── services/api.js       # Centralized Axios client (withCredentials)
│   ├── utils/pricing.js      # ₹49 delivery below ₹999, free at/above ₹999
│   ├── components/
│   │   ├── layout/           # Sidebar, Header, Footer, CartDrawer, AuthLayout, ErrorBoundary, ScrollToTop
│   │   ├── product/          # ProductGallery (zoom/lightbox), ProductInfo, SizeChartModal, PincodeChecker
│   │   ├── sections/         # HeroSection, FeaturedBrands, Stats, Lookbook, Guides, Reviews
│   │   └── ui/               # Button, FormInput, PageContainer, PageHero, FilterBar, ProductGrid, ProductCard
│   └── pages/                # Home, Shop, Category, Brands, Brand, ProductDetails, Lookbook, Guides,
│                             # Cart, Checkout, OrderSuccess, Wishlist, Login, Signup, ForgotPassword,
│                             # Account, Orders, AdminPage, About, Contact, NotFound
└── server/
    ├── .env.example          # Backend env placeholders
    ├── package.json
    ├── tests/core.test.js    # Pricing, coupons, HMAC signature & order-number tests
    └── src/
        ├── config/           # env.js, db.js, cloudinary.js, razorpay.js, mailer.js
        ├── models/           # User, Brand, Category, Product, StockMovement, Cart, Wishlist,
        │                     # Address, Coupon, Order, Payment, Review, Newsletter, ContactInquiry
        ├── middleware/       # auth, rateLimit, validate, upload, errorHandler
        ├── utils/            # pricing, stock (atomic $inc + ledger), orderNumber, crypto, asyncHandler
        ├── validators/       # Zod schemas
        ├── controllers/      # auth, catalog, cart, wishlist, address, order, payment, review,
        │                     # marketing, upload, admin
        ├── routes/index.js   # /api/v1/* + /api/v1/health
        ├── seed/seed.js      # Idempotent seed (reads src/data/*, zero duplicates)
        ├── app.js
        └── server.js
```

---

## Local Development Setup

### 1. Install Dependencies
```bash
npm install
npm install --prefix server
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
cp server/.env.example server/.env
```
Edit `server/.env` and set at minimum:
- `MONGODB_URI` (local `mongodb://127.0.0.1:27017/kidsnest_dev` or a separate **dev** Atlas database)
- `JWT_SECRET` (long random secret)
- `COOKIE_SECRET` (long random secret)
- Optional: `SEED_ADMIN_EMAIL` & `SEED_ADMIN_PASSWORD` (10+ chars), Cloudinary, Razorpay test keys, SMTP.

### 3. Seed the Development Database (Idempotent)
```bash
npm run server:seed
```
Safe to run multiple times — uses `upsert` / `$setOnInsert` so duplicate products are never created.

### 4. Run Backend & Frontend
```bash
# Terminal 1 — Backend API (http://localhost:5000)
npm run server:dev

# Terminal 2 — Frontend (http://localhost:5173, proxies /api -> :5000)
npm run dev
```

Health check: `http://localhost:5000/api/v1/health`

---

## Key Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite frontend dev server (`localhost:5173`) |
| `npm run build` | Production frontend build (`dist/`) |
| `npm run lint` | Run ESLint across frontend |
| `npm run server:dev` | Start Express API with `--watch` (`localhost:5000`) |
| `npm run server:start` | Start Express API in production mode |
| `npm run server:seed` | Run idempotent database seed script |
| `npm run server:test` | Run backend Node test suite (`pricing`, `coupons`, `HMAC`, `orderNumber`) |

---

## Core API Overview (`/api/v1`)

- **Health:** `GET /health`
- **Auth:** `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `PATCH /auth/profile`, `POST /auth/change-password`, `POST /auth/forgot-password`, `POST /auth/reset-password`
- **Catalog:** `GET /products`, `GET /products/:idOrSlug`, `GET /products/:idOrSlug/related`, `GET /categories`, `GET /brands` *(public responses always omit `variants.costPrice`)*
- **Reviews:** `GET /products/:productId/reviews`, `POST /products/:productId/reviews` *(verified delivered buyers only; pending admin approval; no children's faces)*
- **Cart / Wishlist / Addresses:** `GET/POST/PATCH/DELETE /cart*`, `/wishlist*`, `/addresses*`
- **Coupons:** `POST /coupons/validate`
- **Orders:** `POST /orders`, `GET /orders`, `GET /orders/:id`, `POST /orders/:id/cancel` *(atomic stock decrement/restore + `StockMovement` ledger)*
- **Razorpay:** `POST /payments/razorpay/create-order`, `POST /payments/razorpay/verify`, `POST /payments/razorpay/webhook` *(HMAC-SHA256 verified + duplicate event ID protection)*
- **Uploads (Admin):** `POST /uploads/image`, `DELETE /uploads/image` *(Cloudinary, 5 MB max, JPEG/PNG/WebP/AVIF)*
- **Admin (`/admin/*`):** `dashboard`, `products`, `stock/adjust`, `stock/history`, `brands`, `categories`, `orders`, `customers`, `coupons`, `reviews`

---

## Cloud Deployment Checklist

1. **MongoDB Atlas:** Create separate `kidsnest_dev` and `kidsnest_prod` databases, restricted DB user, and safe IP allowlist.
2. **Backend (Render):** Connect repo using `render.yaml` (`rootDir: server`). Set `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `COOKIE_SECRET`, `CLIENT_URL=https://<your-vercel-domain>`, Cloudinary, Razorpay **test** keys, and SMTP secrets. Health check path: `/api/v1/health`.
3. **Frontend (Vercel):** Set `VITE_API_URL=https://<your-render-api>/api/v1`. `vercel.json` handles React Router SPA rewrites.
4. **Razorpay Live Mode:** Keep `rzp_test_` keys until end-to-end sandbox checkout, signature verification, and webhook delivery are verified.
5. **Security:** Never expose secrets in `VITE_*` variables or commit `.env` files.
