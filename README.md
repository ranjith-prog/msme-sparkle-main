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
cd server
npm install
cd ../client
npm install
```

2. Configure backend:

```bash
cd server
cp .env.example .env
```

Set `MONGO_URI`, `RAZORPAY_KEY_ID`, and `RAZORPAY_KEY_SECRET`.

3. Configure frontend:

```bash
cd client
cp .env.example .env
```

Set `VITE_API_BASE_URL` and `VITE_RAZORPAY_KEY_ID`.

4. Start MongoDB locally or use MongoDB Atlas.

5. Add sample products:

```bash
cd server
npm run seed
```

6. Run the backend:

```bash
cd server
npm run dev
```

7. Run the React app:

```bash
cd client
npm run dev
```

Open `http://localhost:5173`.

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
