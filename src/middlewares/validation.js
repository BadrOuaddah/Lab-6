const { body, param, query, validationResult } = require('express-validator');

const productRules = [
  body('name').isString().trim().isLength({ min: 3, max: 150 })
    .withMessage('Name must contain between 3 and 150 characters'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be positive'),
  body('category_id').optional({ nullable: true })
    .isInt({ gt: 0 }).withMessage('category_id must be a positive integer')
];

const productUpdateRules = [
  param('id').isInt({ gt: 0 }).withMessage('id must be a positive integer'),
  ...productRules
];

const categoryRules = [
  body('name').isString().trim().isLength({ min: 2, max: 100 })
    .withMessage('Category name must contain between 2 and 100 characters')
];

const categoryUpdateRules = [
  param('id').isInt({ gt: 0 }).withMessage('id must be a positive integer'),
  ...categoryRules
];

const idParamRule = [
  param('id').isInt({ gt: 0 }).withMessage('id must be a positive integer')
];

const productSearchRules = [
  query('name').optional().isString(),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('categoryId').optional().isInt({ gt: 0 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('offset').optional().isInt({ min: 0 }),
  query('sort').optional().isIn(['name', 'price', 'id']),
];

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

module.exports = {
  productRules,
  productUpdateRules,
  categoryRules,
  categoryUpdateRules,
  idParamRule,
  productSearchRules,
  validate
};
