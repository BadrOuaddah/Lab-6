const productRepository = require('../repositories/productRepository');
const categoryRepository = require('../repositories/categoryRepository');

function notFound(message) {
  const error = new Error(message);
  error.status = 404;
  return error;
}

async function getAll() {
  return productRepository.getAll();
}

async function getById(id) {
  const product = await productRepository.getById(id);
  if (!product) throw notFound('Product not found');
  return product;
}

async function create(product) {
  if (product.category_id !== undefined && product.category_id !== null) {
    const category = await categoryRepository.getById(product.category_id);
    if (!category) {
      const error = new Error('Category not found');
      error.status = 400;
      throw error;
    }
  }
  return productRepository.create(product);
}

async function update(id, product) {
  await getById(id);
  if (product.category_id !== undefined && product.category_id !== null) {
    const category = await categoryRepository.getById(product.category_id);
    if (!category) {
      const error = new Error('Category not found');
      error.status = 400;
      throw error;
    }
  }
  return productRepository.update(id, product);
}

async function remove(id) {
  await getById(id);
  await productRepository.remove(id);
  return { message: 'Product deleted successfully' };
}

async function search(filters) {
  return productRepository.search(filters);
}

async function createWithCategory(product, categoryName) {
  return productRepository.createWithCategory(product, categoryName);
}

module.exports = { getAll, getById, create, update, remove, search, createWithCategory };
