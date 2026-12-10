# Vivets Clothes

A responsive clothing shop website built with Node.js, Express, Handlebars and Bootstrap 5, for the Web Design and Development 2026 module at ATU Sligo.

Vivets Clothes sells everyday basics and streetwear: hoodies, T-shirts, jeans, jackets, caps and trainers.

## Requirements

- [Node.js](https://nodejs.org/) version 18 or newer (tested with Node 22)
- An internet connection when viewing the site, because Bootstrap is loaded from the jsDelivr CDN

## How to run it

1. Clone the repository:

   ```bash
   git clone https://github.com/adevic-08/StarterAppForProject2026WebDevelopmentAndDesign
   ```

2. Go into the project folder:

   ```bash
   cd StarterAppForProject2026WebDevelopmentAndDesign
   ```

3. Install the libraries (Express and express-handlebars):

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node app.js
   ```

5. Open <http://localhost:3000> in a browser.

To stop the server, press `Ctrl+C` in the terminal. If you see "Port 3000 is already in use", the app is already running in another terminal.

## Test login

| Email | Password |
|---|---|
| `test@vivets.ie` | `Password123` |

## Pages

| URL | Page |
|---|---|
| `/` | Home, with a full-width hero image |
| `/shop` | All six products in a responsive grid |
| `/product/1` to `/product/6` | One page per product |
| `/about` | About Us |
| `/contact` | Contact form, shop address and opening hours |
| `/cart` | Shopping cart (saved in the browser's localStorage) |
| `/checkout` | Delivery details and pay on delivery (no card details are ever asked for) |
| `/login` and `/register` | Login and Register forms |

## Project structure

```
app.js                 Express server and all routes
data/products.json     The six products (name, price, image, description)
public/css/styles.css  Custom CSS (colours, hero, cart quantity box)
public/js/cart.js      Shopping cart, stored in localStorage
public/images/         Product and page images
views/                 Handlebars pages
views/layouts/         The shared page layout
views/partials/        Head, navbar and footer used on every page
```

## Known limitations (prototype)

- Orders and contact messages are not saved anywhere, and no emails are sent.
- Accounts created with the Register form can log in, but they are kept in the server's memory, so they are lost when the server restarts. The test account above is always there.
- Logging in is not remembered between pages (there are no sessions).
- Passwords are stored in plain text. A real site would store hashed passwords (for example with bcrypt) in a database.
