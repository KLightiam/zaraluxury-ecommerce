# Zara Luxury

An online store for clothing, shoes, accessories and homeware, built with React. Shoppers can browse and search the catalogue, manage their bag, choose a delivery speed for each item, place an order and follow each parcel's delivery.

## Features

- **Shop:** search by name or keyword, filter by department (clothing, shoes, accessories, kitchen, home, bath) and sort by price or rating. Search, filter and sort are kept in the URL, so results can be shared and the back button works.
- **Bag and checkout:** change quantities, remove items and pick a delivery option per item. Totals, shipping and tax update straight away.
- **Orders:** every past order with its items, delivery dates, "Buy again" and parcel tracking.
- **Tracking:** shows whether a parcel is preparing, shipped or delivered, worked out from the order time and estimated delivery date.
- Loading, empty and error states on every page, keyboard-accessible controls and a layout that works on phones.

## Tech

React 19, React Router 7, Axios, Day.js and Vite. Styling is plain CSS with shared design tokens in `src/index.css`. Fonts (Bodoni Moda and Instrument Sans) are self-hosted through Fontsource. Tests use Vitest and Testing Library.

## Running it

The store talks to a REST API on `http://localhost:3000`, which the Vite dev server proxies under `/api` and `/images`. Start the backend first, then:

```sh
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest
npm run lint
npm run build
```

Sample data for the API (products, cart, delivery options, orders) is in `starting-pages/backend/`.

### API used

| Method | Path | Used for |
| --- | --- | --- |
| GET | `/api/products` | Catalogue |
| GET | `/api/cart-items?expand=product` | Bag contents |
| POST | `/api/cart-items` | Add to bag `{ productId, quantity }` |
| PUT | `/api/cart-items/:productId` | Change `{ quantity }` or `{ deliveryOptionId }` |
| DELETE | `/api/cart-items/:productId` | Remove from bag |
| GET | `/api/delivery-options?expand=estimatedDeliveryTime` | Delivery choices |
| GET | `/api/payment-summary` | Totals |
| GET / POST | `/api/orders` | Order history / place order (`?expand=products` on GET) |
