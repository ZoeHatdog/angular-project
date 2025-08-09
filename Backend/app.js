const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
const path = require('path');
app.use('/assets/img', express.static(path.join(__dirname, 'public/img')));

const products = [
  { id: 1, title: "Laptop", price: 1000, stock: 12, image: "laptop.jpg" },
  { id: 2, title: "Phone", price: 267.84, stock: 20, image: "phone.jpg" },
  { id: 3, title: "Headphones", price: 16.05, stock: 50, image: "headphones.jpg" },
  { id: 4, title: "Smartwatch", price: 53.55, stock: 18, image: "smartwatch.jpg" },
  { id: 5, title: "Tablet", price: 142.84, stock: 15, image: "tablet.jpg" },
  { id: 6, title: "Wireless Mouse", price: 8.91, stock: 60, image: "mouse.jpg" },
  { id: 7, title: "Keyboard", price: 35.70, stock: 25, image: "keyboard.jpg" },
  { id: 8, title: "Gaming Monitor", price: 160.70, stock: 10, image: "monitor.jpg" },
  { id: 9, title: "Loud Speaker", price: 23.20, stock: 40, image: "speaker.jpg" },
  { id: 10, title: "Hard Drive", price: 44.63, stock: 0, image: "hard-drive.jpg" }
];


app.get('/api/products', (req, res) => {
  const formattedProducts = products.map(p => ({
    ...p,
    image: `http://localhost:3000/assets/img/${p.image}`  // full URL including port
  }));
  res.json(formattedProducts);
});

module.exports=app;
