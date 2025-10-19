const express = require('express');
const router = express.Router();
const {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategoryById,
  updateSubCategory,
  deleteSubCategory,
  getSubCategoryWithItems
} = require('../controllers/subcategoryController');

const { validateSubCategory, validateSubCategoryPartial } = require('../middleware/validation');

// POST /api/subcategories - Create a new subcategory
router.post('/', validateSubCategory, createSubCategory);

// GET /api/subcategories - Get all subcategories
router.get('/', getAllSubCategories);

// GET /api/subcategories/category/:categoryId - Get subcategories by category
router.get('/category/:categoryId', getSubCategoriesByCategory);

// GET /api/subcategories/:id - Get subcategory by ID
router.get('/:id', getSubCategoryById);

// GET /api/subcategories/:id/items - Get subcategory with all its items
router.get('/:id/items', getSubCategoryWithItems);

// PATCH /api/subcategories/:id - Update subcategory (handles both partial and full updates)
router.patch('/:id', validateSubCategoryPartial, updateSubCategory);

// DELETE /api/subcategories/:id - Delete subcategory
router.delete('/:id', deleteSubCategory);

module.exports = router;