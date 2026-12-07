const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());

const db = new sqlite3.Database('./database.sqlite');
db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS product (id INTEGER PRIMARY KEY, name TEXT, price REAL)");
  db.run("INSERT OR IGNORE INTO product (id, name, price) VALUES (1, 'Giày Sneaker', 1200000), (2, 'Áo Thun', 250000)");
});

app.get('/api/products', (req, res) => {
  db.all("SELECT * FROM product", [], (err, rows) => res.json(rows));
});

app.listen(8002, () => console.log('Product Service running on 8002'));
