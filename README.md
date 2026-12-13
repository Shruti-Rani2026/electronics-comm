# ElectronicX — Power Your World

Premium electronics e-commerce frontend built with React + Vite + Tailwind + Zustand + React Router + Recharts.

## Existing backend preserved (VB.NET / MySQL / PBKDF2)
- Located at `C:\Electronic-X-master\` — VB.NET WinForms, MySQL (`seproject` DB), PBKDF2-SHA512 (100k iterations, salt:hash storage), `Users` table.
- This React frontend sits in `C:\electronics e comm\` and is backend-ready: all data access goes through `src/services/*` (mock now, Axios later). No credentials in frontend.

## Run
```
npm install
npm run dev    # http://localhost:5174
npm run build
npm run preview
```

## Demo accounts
- Admin: `admin@electronicx.com` / `admin123` → unlocks `/admin`
- Any other `*@*` with 6+ char password logs in as user (demo). Duplicate check: `taken@example.com` is treated as taken.

## Routes
`/`, `/shop`, `/search?q=`, `/product/:id`, `/category/:category`, `/deals`, `/brands`, `/about`, `/cart`, `/checkout`, `/login`, `/register`, `/account/*`, `/wishlist`, `/compare`, `/admin/*`

## Features
- 36 products across 10 categories, realistic INR pricing
- Search with suggestions + recent, filters, sorting, grid/list
- Product detail with gallery, color/qty, add to cart/buy now, wishlist, compare, tabs
- Cart with free-delivery progress, order summary
- 3-step checkout (address → delivery → payment) demo, order confirmation
- Wishlist, compare (4 max, same-category spec table)
- Deals with countdown, brands, about, account (profile/orders/wishlist/addresses/security/notifications)
- Admin dashboard with Recharts, product CRUD (local), order status updates, role guard
- Dark mode (Zustand persisted), responsive, image fallback, toasts, skeletons

## Architecture
`src/data/products.js` → `src/services/productService.js` / `authService.js` → `src/store/useStore.js` (Zustand) → components/pages.
Replace service internals with `axios` calls to Java REST (`/api/...`) without touching UI.
