const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { getAllCategories, createCategory, updateCategory, deleteCategory } = require('../controllers/categoryController');

const router = express.Router();

router.get('/', getAllCategories);

router.post('/', auth, [
  body('name').notEmpty().withMessage('Category name is required')
], createCategory);

router.put('/:id', auth, [
  body('name').notEmpty().withMessage('Category name is required')
], updateCategory);

router.delete('/:id', auth, deleteCategory);

module.exports = router;