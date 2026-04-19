# MSME Tool Rooms Product Platform

A production-oriented MERN e-commerce platform for MSME Tool Rooms. Users can browse industrial products, add items to cart, create orders, and pay through Razorpay.

## Architecture

React renders the customer storefront and uses Axios for API calls. Express exposes REST endpoints for products, orders, and payments. MongoDB stores product and order data through Mongoose models. Razorpay order creation and signature verification happen only on the backend.

```text
client/ React UI
  -> client/src/services/api.js Axios API layer
  -> server/ Express REST API
  -> MongoDB through Mongoose
  -> Razorpay payment gateway
```

## Folder Structure

```text
client/
  src/
    components/
    context/
    pages/
    services/api.js
    App.jsx
    main.jsx
server/
  config/
  controllers/
  middleware/
  models/
  routes/
  scripts/
  server.js
```

## Backend API

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `POST /api/orders`
- `GET /api/orders/:id`
- `POST /api/payment/create-order`
- `POST /api/payment/verify`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure Supabase:

Create a Supabase project at https://supabase.com and get your project URL and anon key.

```bash
cp .env.example .env
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the `.env` file.

3. Run the app:

```bash
npm run dev
```

Open `http://localhost:5173`.

## Authentication

The app uses Supabase for authentication. Users can sign up and sign in using email and password. The authentication state is managed through React Context.

## Razorpay Flow

1. Checkout creates a pending MongoDB order with `POST /api/orders`.
2. Backend creates a Razorpay order with `POST /api/payment/create-order`.
3. Frontend opens Razorpay Checkout.
4. Razorpay returns payment IDs and signature.
5. Backend verifies the HMAC signature in `POST /api/payment/verify`.
6. Order updates to `paymentStatus: paid` and `orderStatus: processing`.

## Notes

- Product creation is available as an optional admin endpoint. Add authentication before exposing it publicly.
- Cart state is stored in browser local storage.
- The order total is recalculated on the backend from trusted product prices.
