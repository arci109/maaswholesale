// Fallback seed helper: products are stored in data/products.json extracted from the 2026 catalogue.
const fs = require('fs');
const path = require('path');

function buildProducts() {
  const file = path.join(__dirname, 'products.json');
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    return [];
  }
}

module.exports = { buildProducts };
