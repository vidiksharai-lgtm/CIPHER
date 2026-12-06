# PPT Presentation Guide — *CYPHER*

**Tagline:** *"Zero Necessity, 100% Attraction!"*  
**Theme:** Black (`#09090F`) & Purple (`#7C3AED` / `#9333EA` / `#A855F7`)

## Slide 1 — Brand & Concept (25%)
- **CYPHER** sells funny, completely unnecessary inventions (*Bottled Silence ₹799*, *Invisible Umbrella ₹949*, *Nocturnal Solar Flashlight ₹899*, *Wi-Fi-Free Smart Brick ₹649*, *Pre-Melted Ice Cubes ₹299*) while delivering a super-helpful, frictionless shopping experience.

## Slide 2 — Color & Typography (25%)
- **Obsidian Black (`#09090F`) & Card Slate (`#171726`)** paired with **Electric Violet (`#7C3AED` / `#A855F7`)** and **Deal Green (`#4ADE80`)** for Indian discount badges (`40%–50% OFF`).
- **Typography**: `Plus Jakarta Sans` (UI & ₹ prices), `Instrument Serif` (Order Certificate), `JetBrains Mono` (badges & order IDs).

## Slide 3 — 12-Page User Flow & Navigation (15%)
- **Header**: Top-left CYPHER logo + User Profile icon; Top-right Wishlist (`♡`) + Cart (`🛒`).
- **Laptop**: Clean top navigation bar (`Home`, `Categories`, `My Orders`, `Profile`).
- **Mobile**: Fixed 4-tab Bottom Navigation Bar (`Home`, `Categories`, `My Orders`, `Profile`).
- **Flow**: `Splash (index.html)` → `Login / Sign Up (auth.html)` → `Home (home.html)` / `Categories (categories.html)` → `Product Details (product.html)` → `Wishlist (wishlist.html)` / `Cart (cart.html)` → `Checkout (checkout.html)` → `Order Success (order-success.html)` → `My Orders (orders.html)` → `Order Tracking (tracking.html)` → `User Profile (profile.html)`.

## Slide 4 — Full-Stack Architecture
- **Frontend**: Modular HTML5, CSS3, and ES6 JavaScript (`js/cypher-api.js`).
- **Backend & Database**: PowerShell `.NET HttpListener` REST API (`server.ps1`) + persistent JSON database (`data/cypher-db.json`) with salted SHA-256 authentication, customer reviews, wishlist persistence, and 5-stage live order tracking.
