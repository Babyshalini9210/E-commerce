const express = require('express');
const Product = require('../models/product');
const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  res.json(product);
});

router.post('/', async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

module.exports = router;
