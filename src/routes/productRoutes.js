const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');
const asyncHandler = require('../middlewares/asyncHandler');
const {
  productRules,
  productUpdateRules,
  idParamRule,
  productSearchRules,
  validate
} = require('../middlewares/validation');

// Keep /search before /:id so Express does not interpret "search" as an ID.
router.get('/search', productSearchRules, validate, asyncHandler(controller.search));
router.get('/', asyncHandler(controller.getAll));
router.get('/:id', idParamRule, validate, asyncHandler(controller.getById));
router.post('/', productRules, validate, asyncHandler(controller.create));
router.post('/with-category', productRules, validate, asyncHandler(controller.createWithCategory));
router.put('/:id', productUpdateRules, validate, asyncHandler(controller.update));
router.delete('/:id', idParamRule, validate, asyncHandler(controller.remove));

module.exports = router;
