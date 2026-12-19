const categoryRepository = require('../repositories/categoryRepository');

function notFound() {
  const error = new Error('Category not found');
  error.status = 404;
  return error;
}

async function getAll() {
  return categoryRepository.getAll();
}

async function getById(id) {
  const category = await categoryRepository.getById(id);
  if (!category) throw notFound();
  return category;
}

async function create(category) {
  return categoryRepository.create(category);
}

async function update(id, category) {
  await getById(id);
  return categoryRepository.update(id, category);
}

async function remove(id) {
  await getById(id);
  await categoryRepository.remove(id);
  return { message: 'Category deleted successfully' };
}

module.exports = { getAll, getById, create, update, remove };
