<<<<<<< HEAD
# Pochuk: Bachon ke Kapron ki Website (MERN)

## Zaroorat
- Node.js 20 ya naya: https://nodejs.org
- MongoDB: apne computer par MongoDB Community Server, ya free MongoDB Atlas (https://www.mongodb.com/atlas)

## Chalane ka tareeqa
1. ZIP extract karein aur `pochuk` folder VS Code mein kholein.
2. `server/.env.example` ko copy karke `server/.env` banayein. Phir us mein:
   - `MONGO_URI`: local ho to waisa hi rehne dein; Atlas ho to apna connection string
   - `JWT_SECRET`: koi lamba random text
   - `ADMIN_EMAIL` aur `ADMIN_PASSWORD`: apna admin login
3. Terminal mein:
       npm run install-all
       npm run seed
       npm run dev
4. Browser mein kholein: http://localhost:5173

## Features
- Animated background (gubbare, sitare, bubbles) aur rang badalta gradient
- Home, Shop (search, category, price sort), Product detail, Cart
- Sign up / Login (JWT, hashed password)
- Cash on Delivery order, stock khud kam hota hai
- My Orders
- Admin panel: product add/edit/delete, order status (Cancel par stock wapas)

## Apni tasveerein
Admin panel mein product ke "Image URL" mein apni photo ka link dalein.
Link na ho to rangeen drawing dikhti hai.

## Online (live) karna
Kisi Node hosting (masalan Render) par:
- Build command: `npm run install-all && npm run build`
- Start command: `npm start`
- Environment variables: `MONGO_URI`, `JWT_SECRET`
- Database mein products aur admin dalne ke liye apne computer se Atlas wali `MONGO_URI` ke saath `npm run seed` chalayein.

## Folders
    server/  Express API, models, routes, seed
    client/  React (Vite): pages, components, styles

## Abhi shamil nahi
Online payment (JazzCash, Easypaisa, card), image upload, password reset, email/SMS.
=======
# SyedSheesKalam-Children_Clothing_MERN
Children clothing store built using MERN
>>>>>>> 08868211f4bdb572282c10c6c0dd2bf14cda57a5
