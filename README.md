# ShopLite — Simple Ecommerce Storefront

A minimal online shop built with React and Vite. Browse products, add them to a cart, adjust quantities, and see a running total. No backend, payments, or user accounts — everything runs in the browser.

![React](https://img.shields.io/badge/React-19-61dafb)
![Vite](https://img.shields.io/badge/Vite-8-646cff)
![React Router](https://img.shields.io/badge/React_Router-7-ca4248)

## Features

- **Product catalog** — 10 tech products with images, prices, and descriptions
- **Shopping cart** — add items, change quantity, remove lines, clear cart
- **Cart badge** — header shows total item count
- **Persistence** — cart saved to `localStorage` (survives page refresh)
- **Responsive UI** — product grid and cart layout work on mobile and desktop

## Tech stack

| Layer        | Choice              |
|-------------|---------------------|
| UI          | React 19            |
| Build tool  | Vite 8              |
| Routing     | React Router DOM 7  |
| State       | React Context       |
| Styling     | Plain CSS           |
| Data        | Static `products.js` |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20+ recommended)
- npm (comes with Node)

### Install

```bash
cd "ecom web"
npm install