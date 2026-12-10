// load express
const express = require('express');
// load handlebars
const exphbs = require('express-handlebars');

// instantiate express
const app = express();

const PORT = 3000;

// configure express to use handlebars as templating engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    // use this layout by default - if you have different layout
    // for say home page - you can toggle this in your code
    defaultLayout: 'default',
    // set location of layouts
    layoutsDir: 'views/layouts',
    // set location of partials - header, footer, etc
    partialsDir: 'views/partials',
    // helpers are small functions you can call from a template
    // e.g. {{euro price}} turns 12.5 into €12.50
    helpers: {
      euro: (amount) => '€' + Number(amount).toFixed(2),
    },
  })
);

// load the product catalogue from a JSON file
// each product has: id, name, description, price, image, alt
const products = require('./data/products.json');
// set the view engine to handlesbards
app.set('view engine', 'hbs');
// where to find all of the view
app.set('views',  'views');


// where to find static files - css, images, js

app.use(express.static('public'));

// lets routes read form data that was sent with method="post" (it arrives in req.body)
app.use(express.urlencoded({ extended: false }));

// home page or home route
app.get('/', (req, res) => {
  // set active for navigation
  const state = { home: true };
  // set specifics for <head>: the title and the meta description used by search engines
  const head = {
    title: 'Vivets Clothes - Everyday Basics and Streetwear',
    description: 'Vivets Clothes sells everyday basics and streetwear: hoodies, T-shirts, jeans, jackets, caps and trainers. Pay on delivery.',
  };
  res.render('index', { state, head });
});

// contact route
app.get('/contact', (req, res) => {
  const state = { contact: true };
  const head = { title: 'Contact - Vivets Clothes', description: 'Contact Vivets Clothes: send us a message, or visit our shop in Sligo. Opening hours, email and phone number.' };
  res.render('contact', { state, head });
});

// the contact form posts here; show the page again with a thank-you message
app.post('/contact', (req, res) => {
  const state = { contact: true };
  const head = { title: 'Contact - Vivets Clothes', description: 'Contact Vivets Clothes: send us a message, or visit our shop in Sligo. Opening hours, email and phone number.' };
  res.render('contact', { state, head, sent: true });
});

// about route
app.get('/about', (req, res) => {
  const state = { about: true };
  const head = { title: 'About Us - Vivets Clothes', description: 'About Vivets Clothes, a Sligo clothing shop selling simple, comfortable everyday basics and streetwear at fair prices.' };
  res.render('about', { state, head });
});

// login route - shows the login form
app.get('/login', (req, res) => {
  const state = { login: true };
  const head = { title: 'Login - Vivets Clothes', description: 'Log in to your Vivets Clothes account.' };
  res.render('login', { state, head });
});

// the list of user accounts. It starts with one test account, and the register form adds to it.
// It is kept in the server's memory (prototype), so new accounts are lost when the server restarts.
const users = [
  { name: 'Test User', email: 'test@vivets.ie', password: 'Password123' },
];

app.post('/login', (req, res) => {
  const state = { login: true };
  const head = { title: 'Login - Vivets Clothes', description: 'Log in to your Vivets Clothes account.' };
  // trim() removes spaces at either end, toLowerCase() makes Test@Vivets.ie match test@vivets.ie
  // (the password is checked exactly, because passwords are case-sensitive)
  const email = req.body.email.trim().toLowerCase();
  // find the account with this email and this exact password (undefined if there is none)
  const user = users.find((u) => u.email === email && u.password === req.body.password);
  if (user) {
    res.render('login', { state, head, success: true });
  } else {
    res.render('login', { state, head, error: true });
  }
});

// register route - shows the register form
app.get('/register', (req, res) => {
  const state = { login: true };
  const head = { title: 'Register - Vivets Clothes', description: 'Create a Vivets Clothes account.' };
  res.render('register', { state, head });
});

// the register form posts here and adds the new account to the users list
app.post('/register', (req, res) => {
  const state = { login: true };
  const head = { title: 'Register - Vivets Clothes', description: 'Create a Vivets Clothes account.' };
  const email = req.body.email.trim().toLowerCase();
  // only one account per email address
  if (users.find((u) => u.email === email)) {
    return res.render('register', { state, head, taken: true });
  }
  users.push({ name: req.body.name, email: email, password: req.body.password });
  res.render('register', { state, head, success: true });
});

// shop route - lists every product
app.get('/shop', (req, res) => {
  const state = { shop: true };
  const head = { title: 'Shop - Vivets Clothes', description: 'Shop hoodies, T-shirts, jeans, jackets, caps and trainers at Vivets Clothes. Pay on delivery.' };
  // pass the whole products array to the "shop" view
  // the view loops over it with {{#each products}}
  res.render('shop', { state, head, products });
});

// product detail route - :id is a route parameter
// e.g. /product/3 gives req.params.id === '3'
app.get('/product/:id', (req, res) => {
  // find the one product whose id matches the URL
  const product = products.find((p) => p.id === req.params.id);

  // no match - send a 404 page instead
  if (!product) {
    const head = { title: 'Product not found - Vivets Clothes' };
    return res.status(404).render('404', { head });
  }

  // a product page is part of the shop, so the Shop link stays highlighted
  const state = { shop: true };
  const head = { title: product.name + ' - Vivets Clothes', description: product.description };
  res.render('product', { state, head, product });
});

// cart route - the page itself is mostly empty;
// public/js/cart.js fills it in from localStorage in the browser
app.get('/cart', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Your Cart - Vivets Clothes', description: 'Your Vivets Clothes shopping cart.' };
  res.render('cart', { state, head });
});

// checkout route - a starting point for your checkout form
app.get('/checkout', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Checkout - Vivets Clothes', description: 'Enter your delivery details and pay on delivery.' };
  res.render('checkout', { state, head });
});

// the checkout form posts here when "Place order" is clicked
// no payment is taken: the brief says pay on delivery only
app.post('/checkout', (req, res) => {
  const head = { title: 'Order Placed - Vivets Clothes' };
  // req.body.fullName is the value of the input with name="fullName"
  const name = req.body.fullName;
  res.render('order-confirmed', { head, name });
});


// sends the product list as JSON so cart.js can look up
// names, prices and images for the ids stored in the cart
// e.g. GET /api/products returns the whole products array
// this is not rendered instead it returns data to the browser in JSON format
app.get('/api/products', (req, res) => {
  res.json(products);
});



// any other URL: show the 404 page (this must come after all the other routes)
app.use((req, res) => {
  const head = { title: 'Page not found - Vivets Clothes' };
  res.status(404).render('404', { head });
});

// Start the server
// this code will give an error if the port is already in use,
//  for example if you have another terminal running the app

app.listen(PORT, (error) => {
  // error is only set if the server could not start
  if (error) {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Is the app already running in another terminal?`);
    } else {
      console.error('Server failed to start:', error.message);
    }
    process.exit(1); // stop the program with a "failed" exit code
  }

  console.log(`Server is running on http://localhost:${PORT}`);
});