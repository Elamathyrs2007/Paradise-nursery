# 🌿 Paradise Nursery

**Paradise Nursery** is a dynamic, single-page e-commerce shopping cart application for an online plant shop. It allows customers to browse a curated catalog of houseplants organized by category, view plant details (thumbnail, name, description, and price), add plants to a shopping cart, and manage the quantity and total cost of items in their cart in real time.

## Project Overview

This project was built as the final assignment for a front-end web development course. It brings together React, React Router, and Redux Toolkit to create a fully interactive, client-side shopping experience — from the landing page through product browsing to cart checkout.

## Features

- **Landing Page** – Introduces the Paradise Nursery brand with a full-bleed background image, company name, and a "Get Started" call-to-action button.
- **About Us Section** – Shares the company's story, mission, and values.
- **Product Listing Page**
  - Plants organized into at least three categories (Air Purifying, Aromatic Fragrant, and Low Maintenance Plants).
  - At least six unique plants per category, each with a thumbnail image, name, and price.
  - "Add to Cart" button on every plant that adds the item to the cart, disables itself once added, and increments the cart icon count.
  - Persistent navigation bar with links to Home, Plants, and Cart.
  - Live cart icon showing the total number of items in the cart.
- **Shopping Cart Page**
  - Displays every item in the cart with its thumbnail, name, and unit price.
  - Increase / decrease quantity controls that update line totals and the cart total instantly.
  - Delete button to remove an item from the cart entirely.
  - Running subtotal per plant and a grand total for the whole cart.
  - "Checkout" button that displays a "Coming Soon" message.
  - "Continue Shopping" button that returns to the Product Listing page.

## Tech Stack

- **React 18** – Component-based UI
- **Vite** – Build tooling and dev server
- **Redux Toolkit** – Global state management for the shopping cart
- **React Router DOM** – Client-side routing between pages
- **CSS3** – Custom styling, including the landing page background image

## Project Structure

```
paradise-nursery/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx           # App entry point, Redux + Router providers
│   ├── App.jsx             # Landing page (company name + Get Started button)
│   ├── App.css              # Landing page styling incl. background image
│   ├── AboutUs.jsx          # About Us company details component
│   ├── AboutUs.css
│   ├── ProductList.jsx      # Product listing page + navbar + cart icon
│   ├── ProductList.css
│   ├── CartItem.jsx         # Shopping cart page
│   ├── CartItem.css
│   ├── CartSlice.jsx        # Redux Toolkit slice for cart state
│   ├── store.js             # Redux store configuration
│   └── index.css
└── README.md
```

## Getting Started

```bash
# install dependencies
npm install

# run the development server
npm run dev

# build for production
npm run build
```

## Author

Built by Elamathy as the capstone project for the front-end web development course.
