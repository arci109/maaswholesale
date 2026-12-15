// Load environment variables from .env before anything else
require('dotenv').config();

const express   = require('express');
const path      = require('path');
const fs        = require('fs');
const { buildProducts }  = require('./data/catalog-seed');

const compression = require('compression');

const app = express();
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});
app.use(compression());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
  etag: true,
  setHeaders: (res, filePath) => {
    if (process.env.NODE_ENV !== 'production') {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    }
  }
}));

// Business details and social profiles
const site = {
  name: 'MAAS Wholesale',
  tel: '4460 0456', telRaw: '97444600456',
  orders: '4006 8222', ordersRaw: '97440068222',
  whatsapp: '3000 9265', whatsappRaw: '97430009265',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=97430009265',
  email: 'info@maas.qa',
  hours: 'Sat - Thu, 6:00 AM - 6:00 PM',
  officeAddress: 'Building No: 140, Street: 2, Zone: 57, Doha, Qatar',
  officeMapUrl: 'https://maps.app.goo.gl/9f4tFNFjwVUB945d6',
  warehouseAddress: 'Building No: 138, Street: 3155, Zone: 91, Birkat Al Awamer, Qatar',
  warehouseMapUrl: 'https://maps.app.goo.gl/TtqmTgkofoQGPApUA',
  address: 'Building No: 140, Street: 2, Zone: 57, Doha, Qatar',
  mapUrl: 'https://maps.app.goo.gl/TtqmTgkofoQGPApUA',
  catalogPdf: '/MAAS-Catalogue.pdf',
  developer: {
    name: 'One Point Designing W.L.L',
    url: 'https://onepointqa.com/'
  },
  socials: {
    instagram: 'https://www.instagram.com/maas_wholesale/',
    facebook: 'https://www.facebook.com/profile.php?id=61593976804273',
    whatsapp: 'https://api.whatsapp.com/send?phone=97430009265',
    tiktok: 'https://www.tiktok.com/@maas_wholesale',
    snapchat: 'https://www.snapchat.com/add/maaswholesale?share_id=mzTmDgj0QIGWgMCyR9bG_w&locale=en_QA',
    x: 'https://x.com/MaasWholesale',
    google: 'https://g.page/r/Ca2wRVWp8U5-EAE/review'
  }
};
app.use((req, res, next) => { res.locals.site = site; next(); });

function loadProducts() {
  const file = path.join(__dirname, 'data', 'products.json');
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (e) {
    console.warn('data/products.json not found. Showing the built-in product list without photos. Run "npm run extract" to add them.');
    return buildProducts();
  }
}

const BRAND_NAMES = [
  'Raahat', 'Mehfil Gold', 'Al Rida Gold', 'Fara', 'Zahra',
  'Storm', 'Hilli', 'Thai Choice', 'Milma', 'Kadhir',
  'UniTaste', 'Fudees', 'Falak', 'Tata Tea', 'Kitchen Treasures',
  'Double Horse', 'Aashirvaad', 'India Salaam', 'Royal Farm', 'Janapriyam',
  "Nambisan's", 'Elite', 'Filetti', 'Ajmi', 'Unikai',
  'Mena', 'Zeina', 'Taybat', "A'Saffa", 'Al Watania',
  'Sadia', 'Entaj', 'Doux', 'Cedrob', 'Khayrat',
  'Frangosul', 'Taza', 'Allana', 'Al Alam', 'Al-Tamam'
];
function loadBrands() {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'brands.json'), 'utf8')); }
  catch (e) { return BRAND_NAMES.map(name => ({ name, logo: null })); }
}

app.get('/', (req, res) => {
  const products = loadProducts();
  res.render('index', {
    active: '/',
    title: 'Food Service, Wholesale & Distribution in Qatar',
    desc: 'MAAS Wholesale supplies hotels, restaurants, caterers and retailers across Qatar.',
    count: products.length,
    brands: loadBrands()
  });
});
app.get('/about', (req, res) => res.render('about', { brands: loadBrands(), active: '/about', title: 'About Us', desc: 'Established 2001. Independent storage, own fleet and sales force, HACCP-based quality.' }));
app.get('/products', (req, res) => {
  const products = loadProducts();
  res.render('products', { active: '/products', title: 'Product Catalogue', desc: 'Full MAAS Wholesale catalogue: rice, flour, condiments, canned foods, detergents and more.', products });
});
app.get('/services', (req, res) => res.render('services', { active: '/services', title: 'Services', desc: 'Bulk supply, cold storage logistics, dry goods, order consolidation and private labeling.' }));
app.get('/contact', (req, res) => res.render('contact', { active: '/contact', title: 'Contact', desc: 'Contact MAAS Wholesale Qatar by phone, WhatsApp, or email.', product: String(req.query.product || '').slice(0, 200) }));

app.use((req, res) => res.status(404).send('Page not found. <a href="/">Back to the MAAS Wholesale home page</a>'));

function start(port, tries = 0) {
  const server = app.listen(port, () => console.log(`MAAS Wholesale is running at http://localhost:${port}`));
  server.on('error', err => {
    if (err.code === 'EADDRINUSE' && tries < 10) {
      console.warn(`Port ${port} is already in use. Trying ${port + 1}...`);
      start(port + 1, tries + 1);
    } else {
      console.error(err.code === 'EADDRINUSE'
        ? `Ports ${port - tries}-${port} are all in use. Stop the other process or set PORT to a free port.`
        : `Server error: ${err.message}`);
      process.exit(1);
    }
  });
}
start(Number(process.env.PORT) || 3000);
