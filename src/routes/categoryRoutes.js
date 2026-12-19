const express = require('express');
const router = express.Router();
const controller = require('../controllers/categoryController');
const asyncHandler = require('../middlewares/asyncHandler');
const {
  categoryRules,
  categoryUpdateRules,
  idParamRule,
  validate
} = require('../middlewares/validation');

router.get('/', asyncHandler(controller.getAll));
router.get('/:id', idParamRule, validate, asyncHandler(controller.getById));
router.post('/', categoryRules, validate, asyncHandler(controller.create));
router.put('/:id', categoryUpdateRules, validate, asyncHandler(controller.update));
router.delete('/:id', idParamRule, validate, asyncHandler(controller.remove));

module.exports = router;
