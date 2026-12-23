# Pochuk - Children Clothing MERN Store

Pochuk is a MERN children's clothing store built with React, Vite, Express, and MongoDB.

## Live website

https://pochuk.vercel.app

## Features

- Animated colorful storefront
- Product search, category filtering, and price sorting
- Product detail pages
- Shopping cart
- Sign up and login with JWT
- Cash-on-delivery orders
- Automatic stock updates
- Customer order history
- Admin product and order management

## Local development

Requirements:

- Node.js 20 or newer
- MongoDB Community Server or MongoDB Atlas

1. Install dependencies:

   ```bash
   npm run install-all
   ```

2. Create `server/.env` from `server/.env.example`.
3. Set `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
4. Seed and start the project:

   ```bash
   npm run seed
   npm run dev
   ```

Open `http://localhost:5173`.

## Vercel deployment

The project includes Vercel configuration for the React frontend and Express API.

Required Vercel environment variables:

- `MONGO_URI`
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Deploy with:

```bash
npx vercel deploy --prod
```

For MongoDB Atlas, allow network access from `0.0.0.0/0` and use an Atlas connection string.

## Project structure

- `client/` - React and Vite frontend
- `server/` - Express API, MongoDB models, routes, and seed script
- `api/index.js` - Vercel serverless Express entry point
- `vercel.json` - Vercel build and routing configuration
