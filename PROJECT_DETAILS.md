# Aangan Project Details

## Overview

Aangan is a responsive Indian ecommerce application for browsing a broad product catalog, searching for items, managing a shopping bag, and placing cash-on-delivery orders. The storefront uses INR, India-oriented delivery fields, product images, and a persistent light/dark preference.

## Technology stack

| Area | Technology | Role |
| --- | --- | --- |
| Language | JavaScript (ES modules and JSX) | Application source |
| Framework | Next.js 16.4.2 App Router | File-based routes, server rendering, and API route handlers |
| UI library | React 19.3.0 | Server and client components |
| Styling | Tailwind CSS 4 | Responsive utility styling |
| CSS processing | `@tailwindcss/postcss` | Tailwind processing for Webpack |
| Client compilation | React Compiler via `babel-plugin-react-compiler` | Enabled in `next.config.mjs` |
| Database | MongoDB | Persistent application data |
| ODM | Mongoose 9.11.2 | Schemas, validation, queries, indexes |
| Password security | `bcryptjs` | Password hash and verification |
| Session tokens | Node.js `crypto` | Random tokens and SHA-256 token hashes |
| AI search | OpenAI Node SDK, `gpt-4o-mini` | Product keyword extraction and spelling correction |
| Search fallback | Fuse.js | Typo-tolerant product matching |
| Icon library | `lucide-react` | Navigation, category, cart, account, and payment icons |
| Fonts | `next/font/google` Geist and Geist Mono | Optimized fonts |
| Linting | ESLint 9 and `eslint-config-next` | Static checks |
| Package manager | npm | Dependency and script management |

`axios` and `next-auth` are listed in `package.json` but are not used by the current app. HTTP requests use the native Fetch API; authentication is custom and backed by MongoDB sessions.

## Repository map

```text
app/
  page.js                       Catalog route and server-side product loading
  layout.js                     Shared shell, metadata, cart provider, navbar, footer
  product-catalog.js            Search, categories, sorting, product cards, load more
  auth-form.js                  Shared sign-in and signup form
  cart-provider.js              Cart state and localStorage persistence
  site-nav.js                   Navigation, session indicator, theme switch
  theme-toggle.js               Persistent day/night preference
  add-to-bag-button.js          Shared add-to-cart action
  products/[id]/page.js          Product details
  cart/page.js                  Shopping bag
  checkout/page.js              Delivery, COD, order placement
  account/page.js               Authenticated order history
  about/page.js                 About Aangan
  login/page.js                 Sign-in page
  signup/page.js                Signup page
  api/products/route.js         Product list API
  api/ai-search/route.js        AI and fuzzy search API
  api/orders/route.js           Order creation API
  api/seed/route.js             Seed status and product seeding
  api/auth/*/route.js           Signup, login, session, and logout APIs
models/
  Product.js                    Catalog product schema
  Order.js                      Order and item snapshot schema
  User.js                       Account schema
  UserSession.js                Hashed session-token schema
lib/
  db.js                         Mongoose connection helper
  auth.js                       Session creation, lookup, and deletion
```

## Main application flows

### Catalog and cart

The home page loads products from MongoDB in a Server Component and passes plain serializable product data to the client catalog. Users can search, filter by category, sort by price or name, load more items, view product details, and add items to the bag.

Cart contents are saved in browser `localStorage` under `aangan-cart`. They persist in that browser but do not synchronize across devices. Checkout reloads products from MongoDB and calculates prices on the server; browser-submitted prices are not trusted.

### Product search

`POST /api/ai-search` accepts `{ "query": "..." }`. When `OPENAI_KEY` is configured, `gpt-4o-mini` is asked for concise comma-separated keywords and spelling corrections. Fuse.js searches title, description, and category. If OpenAI is unavailable or has no credits, Fuse.js searches the original query. Search terms are normalized and common filler words are ignored.

### Authentication and sessions

Signup accepts a name, email, and password. Emails are normalized; passwords are hashed with bcryptjs (12 rounds) and are never stored as plaintext. Login compares the submitted password with the saved hash.

On signup/login, the server generates a random 256-bit session token. MongoDB stores only its SHA-256 hash in `UserSession`; the raw token is kept in a seven-day, HTTP-only, SameSite=Lax cookie. Production cookies are marked Secure. Logout removes the matching database session and clears the cookie.

`/account` redirects unauthenticated visitors to `/login` and displays at most the 50 newest orders matching the session's user ID.

### Orders and order customization

Checkout collects customer contact/address fields and an optional delivery-instructions note (maximum 500 characters). The server validates the request, reloads product data, calculates totals, snapshots title/image/unit price, and saves the order.

Signed-in orders include a `user` reference and appear in account history. Guest checkout is permitted; guest orders have no account owner and are not automatically linked to accounts later.

Cash on delivery is the only active payment method. UPI and card options are placeholders until a gateway and payment verification flow are integrated. Delivery fee is currently zero.

## MongoDB models

### Product

- `title`, `description`, `category`, and `image`: strings
- `price`: numeric INR price

### User

- `name`: display name
- `email`: normalized and unique
- `passwordHash`: bcrypt hash, excluded from default query selection
- Mongoose timestamps: `createdAt`, `updatedAt`

### UserSession

- `user`: reference to `User`
- `tokenHash`: unique SHA-256 digest of the session token
- `expiresAt`: seven-day expiry with a MongoDB TTL index
- Mongoose timestamps

### Order

- `user`: optional reference to `User` for signed-in orders
- `customer`: name, email, phone, address, city, state, and postal code
- `deliveryInstructions`: optional string, maximum 500 characters
- `items`: product reference, title/image/price snapshot, and quantity
- `subtotal`, `deliveryFee`, `total`: server-calculated numeric values
- `paymentMethod`: currently `cod`
- `status`: `placed`, `cancelled`, `shipped`, or `delivered`
- Mongoose timestamps

## API reference

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/products` | Return product records |
| `POST` | `/api/ai-search` | Search using AI-extracted keywords and Fuse.js |
| `GET` | `/api/seed` | Read-only seed status and product count |
| `POST` | `/api/seed` | Add varied seed products without deleting existing records and refresh image URLs |
| `POST` | `/api/orders` | Validate and create an order |
| `POST` | `/api/auth/signup` | Create user and session |
| `POST` | `/api/auth/login` | Verify credentials and create session |
| `GET` | `/api/auth/session` | Return current user or `null` |
| `POST` | `/api/auth/logout` | Delete current session |

The seed POST creates 500 varied product variants across ten categories in addition to the original sample products. Existing candidate titles are skipped. It assigns image URLs derived from MongoDB IDs. Protect or remove this development seed endpoint before publishing the service.

## Environment configuration

Create `.env.local` or `.env` in the repository root. Environment files are ignored by Git; never commit credentials.

| Variable | Required | Description |
| --- | --- | --- |
| `MONGO_URI` | Yes | MongoDB connection string |
| `OPENAI_KEY` | No | OpenAI API key; fuzzy search is used if unavailable |

Example for local MongoDB:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/aangan
OPENAI_KEY=
```

## Run and validate

Requirements: Node.js 20 or newer, npm, and access to MongoDB.

```bash
npm install
npm run dev
npm run lint
npm run build
npm run start
```

The development server runs at [http://localhost:3000](http://localhost:3000). The `dev` script runs Next.js with Webpack. `next.config.mjs` allows the development LAN origin `192.168.1.103`; update/remove this entry as appropriate for another network or production.

There is no automated test script configured. `npm run lint` is the project-wide static check; it currently has zero errors and one warning for the anonymous default export in `postcss.config.mjs`.

## Current limitations and production checklist

- No online payment provider, payment webhooks, refunds, or fraud controls.
- No password reset, email verification, or authentication rate limiting.
- No inventory reservation, shipping integration, tax calculation, admin dashboard, or order cancellation UI.
- Previously placed guest orders cannot be assigned to accounts automatically.
- Catalog images come from Picsum placeholder photography, not verified or licensed product assets.
- A production build in this Windows workspace previously hit a Next/Turbopack junction-point error under `.next`; rerun `npm run build` in the intended deployment environment.
- Use HTTPS in production so session cookies are Secure. Review the seed endpoint and development origin config before deployment.

## External references

- [Next.js](https://nextjs.org/docs)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [MongoDB](https://www.mongodb.com/docs/)
- [Mongoose](https://mongoosejs.com/docs/)
- [OpenAI API](https://platform.openai.com/docs/)
- [Fuse.js](https://www.fusejs.io/)
- [Lucide](https://lucide.dev/)
- [bcryptjs](https://www.npmjs.com/package/bcryptjs)