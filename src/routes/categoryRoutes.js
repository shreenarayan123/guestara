const express = require('express');
const router = express.Router();
const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  getCategoryWithDetails
} = require('../controllers/categoryController');

const { validateCategory, validateCategoryPartial } = require('../middleware/validation');

// POST /api/categories - Create a new category
router.post('/', validateCategory, createCategory);

// GET /api/categories - Get all categories
router.get('/', getAllCategories);

// GET /api/categories/:id - Get category by ID
router.get('/:id', getCategoryById);

// GET /api/categories/:id/full - Get category with all subcategories and items
router.get('/:id/full', getCategoryWithDetails);

// PATCH /api/categories/:id - Update category (handles both partial and full updates)
router.patch('/:id', validateCategoryPartial, updateCategory);

// DELETE /api/categories/:id - Delete category
router.delete('/:id', deleteCategory);

module.exports = router;