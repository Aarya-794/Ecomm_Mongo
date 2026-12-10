# Aangan

Aangan is an Indian ecommerce storefront for everyday products across electronics, home, clothing, footwear, accessories, sports, books, and beauty. It includes product discovery, AI-assisted/fuzzy search, a persistent shopping bag, checkout, account authentication, and order history.
## Run locally

Requirements: Node.js 20 or newer, npm, and a MongoDB database reachable from this machine.
1. Install dependencies:

	```bash
2. Create `.env.local` or `.env` in the repository root:

	```dotenv
	MONGO_URI=mongodb://127.0.0.1:27017/aangan
	OPENAI_KEY=
	```
	`MONGO_URI` is required. `OPENAI_KEY` enables AI keyword extraction; Fuse.js fuzzy search remains available if the key is missing or the API is unavailable. Never commit real credentials.
3. Start the development server:

	```bash
4. Open [http://localhost:3000](http://localhost:3000).

To seed products, send a `POST` request to `/api/seed`. It adds varied products without deleting existing records and assigns per-product image URLs. `GET /api/seed` is read-only and returns the current product count.
## Commands

| Command | Purpose |
| `npm run dev` | Start Next.js development with Webpack |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Create a production build |
| `npm run start` | Serve a completed production build |

## Main pages
| URL | Page |
| --- | --- |
| `/` | Catalog, search, category filters, sorting, and add-to-bag |
| `/products/[id]` | Product detail |
| `/cart` | Editable shopping bag |
| `/checkout` | Delivery details, order customization, COD, and order placement |
| `/about` | About Aangan |
| `/login` and `/signup` | Account access |
| `/account` | Signed-in user's order history |
For architecture, API contracts, data models, environment variables, and current limitations, see [PROJECT_DETAILS.md](PROJECT_DETAILS.md).

## Current integrations and limits
- MongoDB stores products, users, sessions, and orders.
- Cash on delivery is the only active payment method. UPI and cards are shown as upcoming; no payment gateway is connected.
- Product images use unique seeded Picsum URLs. Replace these placeholders with owned or licensed product photography before commercial use.
- Authentication includes signup, login, logout, and database-backed sessions. Password reset, email verification, and rate limiting are not implemented.
- Guest checkout is supported. Orders placed as guests are not automatically linked to accounts later.

## References
- [Next.js documentation](https://nextjs.org/docs)
- [React documentation](https://react.dev/)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Mongoose documentation](https://mongoosejs.com/docs/)
- [OpenAI API documentation](https://platform.openai.com/docs/)
- [Fuse.js documentation](https://www.fusejs.io/)
- [Lucide icons](https://lucide.dev/)
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
