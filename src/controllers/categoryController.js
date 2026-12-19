const categoryService = require('../services/categoryService');

async function getAll(req, res) {
  res.json(await categoryService.getAll());
}

async function getById(req, res) {
  res.json(await categoryService.getById(Number(req.params.id)));
}

async function create(req, res) {
  res.status(201).json(await categoryService.create(req.body));
}

async function update(req, res) {
  res.json(await categoryService.update(Number(req.params.id), req.body));
}

async function remove(req, res) {
  res.json(await categoryService.remove(Number(req.params.id)));
}

module.exports = { getAll, getById, create, update, remove };
