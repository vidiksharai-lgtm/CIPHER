# CYPHER — Full-Stack Architecture & Implementation Plan

**Brand Name:** CYPHER  
**Tagline:** *"Zero Necessity, 100% Attraction!"*  
**Theme:** Black (`#09090F`) & Electric Purple (`#7C3AED` / `#9333EA` / `#A855F7`)  
**Currency:** Indian Rupees (`₹`) — All products priced between `₹249` and `₹999` with Indian discount offers

---

## 1. Project Structure

```text
the-worlds-most-useless-company/
├── server.ps1              # Backend HTTP + REST API Server (.NET HttpListener)
├── data/
│   └── cypher-db.json      # Persistent JSON Database (users, products, reviews, orders)
├── css/
│   └── cypher.css          # Black & Purple responsive theme + laptop/mobile nav
├── js/
│   └── cypher-api.js       # Frontend REST API client + shared header/bottom bar + cart
├── assets/                 # Product photography & crowned-0 CYPHER logo
├── index.html              # 1. Splash Screen
├── auth.html               # 2. Login / Sign Up
├── home.html               # 3. Home Page
├── categories.html         # 4. Product Categories (5 categories)
├── product.html            # 5. Product Details (qty, reviews, specs)
├── wishlist.html           # 6. Wishlist
├── cart.html               # 7. Shopping Cart (coupons CYPHER10 / ZERO50)
├── checkout.html           # 8. Checkout
├── order-success.html      # 9. Order Success
├── orders.html             # 10. My Orders
├── tracking.html           # 11. Order Tracking (5-stage live timeline)
└── profile.html            # 12. User Profile
```

---

## 2. Backend REST Endpoints (`server.ps1` → `data/cypher-db.json`)
- `GET /api/products` — Loads catalog & customer reviews from DB
- `POST /api/reviews` — Saves new product reviews to DB
- `POST /api/auth/signup` & `POST /api/auth/login` — Salted SHA-256 account auth
- `PUT /api/profile` — Updates user details & password in DB
- `POST /api/wishlist` — Persists user wishlist toggles in DB
- `GET /api/orders`, `POST /api/orders`, `POST /api/orders/advance` — Saves customer orders & updates 5-stage tracking (`Ordered` → `Confirmed` → `Shipped` → `Out for Delivery` → `Delivered`)
