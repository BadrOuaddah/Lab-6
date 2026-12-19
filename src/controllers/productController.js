const productService = require('../services/productService');

async function getAll(req, res) {
  res.json(await productService.getAll());
}

async function getById(req, res) {
  res.json(await productService.getById(Number(req.params.id)));
}

async function create(req, res) {
  const product = await productService.create(req.body);
  res.status(201).json(product);
}

async function update(req, res) {
  res.json(await productService.update(Number(req.params.id), req.body));
}

async function remove(req, res) {
  res.json(await productService.remove(Number(req.params.id)));
}

async function search(req, res) {
  res.json(await productService.search(req.query));
}

// Creates the category if necessary, then creates the product in one transaction.
async function createWithCategory(req, res) {
  const { name, price, category_id, categoryName } = req.body;
  const product = await productService.createWithCategory(
    { name, price, category_id },
    categoryName
  );
  res.status(201).json(product);
}

module.exports = { getAll, getById, create, update, remove, search, createWithCategory };
