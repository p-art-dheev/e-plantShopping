# Paradise Nursery

Paradise Nursery is a React shopping-cart front end for a fictional houseplant shop. It lets
visitors browse houseplants organized by category, add them to a shopping cart, and adjust
quantities before checkout.

Built as the final project for the IBM "Developing Front-End Apps with React" course.

## Features

- **Landing page** — background image, company name, an About Us paragraph, and a "Get Started"
  button that links to the product listing.
- **Product listing page** — nine houseplants across three categories (Air-Purifying Plants,
  Aromatic Herbs, Low-Maintenance Succulents), each with a thumbnail, name, price, and an
  "Add to Cart" button that disables once the plant is in the cart.
- **Shopping cart page** — total number of plants, total cost, a per-item thumbnail/name/unit
  price/subtotal, increase/decrease quantity controls, a delete button, a "Continue Shopping"
  link, and a "Checkout" button that shows a "Coming Soon" message.
- **Header/navbar** — appears on the product listing and cart pages, with navigation to Home,
  Plants, and Cart, plus a cart icon that dynamically shows the total item count.
- Cart state is managed with **Redux Toolkit** (`src/redux/CartSlice.jsx`) and page navigation
  uses **React Router**.

## Tech stack

- React 19 + Vite
- Redux Toolkit / React-Redux
- React Router (`HashRouter`, so routes work on GitHub Pages without extra server config)

## Project structure

```
src/
  App.jsx              Landing page + route definitions
  App.css               Landing page styling, incl. background image
  main.jsx              App entry point, Redux Provider + Router
  components/
    Header.jsx           Navbar with dynamic cart count
    AboutUs.jsx           Company description used on the landing page
    ProductList.jsx       Product listing page
    CartItem.jsx           Shopping cart page
  redux/
    CartSlice.jsx          Redux slice: addItem, removeItem, increaseQuantity, decreaseQuantity
    store.js                Redux store
  data/
    plants.js                Plant catalog (name, price, image, category)
  assets/                     Hand-drawn SVG illustrations (plants + hero background)
```

## Getting started locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Build

```bash
npm run build
```

Outputs a production build to `dist/`.

## Deploying to GitHub Pages

This project is pre-configured for GitHub Pages: `vite.config.js` uses a relative base path and
routing uses `HashRouter`, so it works from any repository name without extra configuration.

1. Push this project to a public GitHub repository.
2. Install the deploy dependency (already listed in `package.json`) and run:

   ```bash
   npm run deploy
   ```

   This builds the app and publishes the `dist/` folder to the `gh-pages` branch using the
   `gh-pages` package.
3. In your repository settings, under **Pages**, set the source branch to `gh-pages`.
4. Your app will be live at `https://<your-username>.github.io/<repository-name>/`.
