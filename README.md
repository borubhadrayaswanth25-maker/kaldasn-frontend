# KALDASN — Frontend

React + TypeScript storefront for the KALDASN 3D printing e-commerce platform.  
Talks to the [kaldasn-backend](https://github.com/borubhadrayaswanth25-maker/kaldasn-backend) over a REST API.

---

## Tech stack

| Layer | Library |
|---|---|
| UI | React 19 + TypeScript |
| Build tool | Vite |
| Routing | React Router v7 |
| Server state | TanStack Query (React Query) |
| Client state | Zustand (cart, drawer, toast — persisted to localStorage) |
| HTTP client | Axios |
| Styling | Tailwind CSS v3 + CSS custom properties |
| Fonts | Cormorant Garamond (headings) + Manrope (body) via Google Fonts |

---

## Repo structure

```
kaldasn-frontend/
│
├── public/
│   ├── kaldasn-seal.png     # Mahakaal seal — used in navbar, hero, footer
│   └── kaldasn-icon.jpg     # Favicon
│
├── src/
│   ├── App.tsx              # Route definitions
│   ├── main.tsx             # React root — QueryClient + BrowserRouter
│   ├── index.css            # Global styles + design tokens (CSS vars)
│   ├── vite-env.d.ts        # Vite type declarations
│   │
│   ├── api/                 # Axios functions — one file per resource
│   │   ├── client.ts        # Base Axios instance (reads VITE_API_BASE_URL)
│   │   ├── products.ts
│   │   ├── orders.ts
│   │   └── prototypes.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx       # Sticky header — logo, nav links, cart icon
│   │   │   └── Footer.tsx       # Site footer
│   │   └── ui/
│   │       ├── CartDrawer.tsx   # Slide-in cart panel
│   │       ├── ProductModal.tsx # Full-screen product popup
│   │       ├── ProductArt.tsx   # SVG product illustrations (all 12 pieces)
│   │       └── Toast.tsx        # Bottom-centre notification
│   │
│   ├── pages/
│   │   ├── HomePage.tsx             # /
│   │   ├── CollectionPage.tsx       # /collection
│   │   ├── ProductPage.tsx          # /collection/:id
│   │   ├── PrototypePage.tsx        # /prototype
│   │   ├── CheckoutPage.tsx         # /checkout
│   │   ├── OrderConfirmationPage.tsx# /order/:id
│   │   └── LoginPage.tsx            # /login
│   │
│   ├── store/
│   │   ├── cartStore.ts     # Cart items — persisted to localStorage
│   │   ├── drawerStore.ts   # Cart drawer open/close state
│   │   └── toastStore.ts    # Toast message state
│   │
│   └── types/
│       └── index.ts         # Shared TypeScript interfaces (Product, Order, etc.)
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Local setup

**Prerequisites:** Node.js 18 or later. The backend must be running — see [kaldasn-backend](https://github.com/borubhadrayaswanth25-maker/kaldasn-backend).

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/kaldasn-frontend.git
cd kaldasn-frontend

# 2. Install dependencies
npm install

# 3. Create your .env file
cp .env.example .env
# Default points to http://localhost:8000/api/v1 — no change needed for local dev

# 4. Start the dev server
npm run dev
```

The app is now running at **http://localhost:5173**

---

## Environment variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000/api/v1` | Backend API base URL |

For production, set this to your deployed backend URL in Netlify's environment variable settings.

---

## Available pages

| Route | Page | What it does |
|---|---|---|
| `/` | Home | Hero with seal image, three ways to order, values, prototype CTA |
| `/collection` | Shop | Product grid with category sidebar, search, sort |
| `/collection/:id` | Product detail | SVG art with 3 views, specs, significance, add to cart |
| `/prototype` | Prototype request | Form with file upload — business details, category, photos |
| `/checkout` | Checkout | Cart summary, delivery form, payment options |
| `/order/:id` | Order confirmation | Order details after successful checkout |
| `/login` | Sign in / Register | Two-column auth page with OTP flow |

---

## Other commands

```bash
# Type-check + build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Design system

All colours come from CSS custom properties defined in `src/index.css`.  
Never hardcode hex values in components — always use the tokens.

| Token | Value | Used for |
|---|---|---|
| `--ink` | `#121019` | Dark backgrounds (navbar, hero, values) |
| `--ash` / `--ash-2` | `#EAE4D7` / `#F4EFE6` | Page background, cards, panels |
| `--gold` / `--gold-hi` / `--gold-deep` | `#C9A227` / `#E4C36A` / `#9C7518` | Buttons, accents, prices |
| `--on-ink` / `--on-ink-dim` | `#EFE9DC` / `#A99F8C` | Text on dark sections |
| `--text` / `--text-dim` | `#221E27` / `#6A6152` | Body text, labels |
| `--ash-line` / `--ink-line` | `#D6CCB8` / `#302B3B` | Borders on light / dark backgrounds |
