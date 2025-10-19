const express = require('express');
const router = express.Router();
const {
  createItem,
  getAllItems,
  getItemsByCategory,
  getItemsBySubCategory,
  getItemById,
  updateItem,
  deleteItem,
  getDirectItemsByCategory
} = require('../controllers/itemController');

const { validateItem, validateItemPartial } = require('../middleware/validation');

// POST /api/items - Create a new item
router.post('/', validateItem, createItem);

// GET /api/items - Get all items
router.get('/', getAllItems);

// GET /api/items/category/:categoryId - Get items by category
router.get('/category/:categoryId', getItemsByCategory);

// GET /api/items/category/:categoryId/direct - Get items directly under category (no subcategory)
router.get('/category/:categoryId/direct', getDirectItemsByCategory);

// GET /api/items/subcategory/:subcategoryId - Get items by subcategory
router.get('/subcategory/:subcategoryId', getItemsBySubCategory);

// GET /api/items/:id - Get item by ID
router.get('/:id', getItemById);

// PATCH /api/items/:id - Update item (handles both partial and full updates)
router.patch('/:id', validateItemPartial, updateItem);

// DELETE /api/items/:id - Delete item
router.delete('/:id', deleteItem);

module.exports = router;