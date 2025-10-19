const Item = require('../models/Item');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');

/**
 * Create a new item
 * POST /api/items
 */
const createItem = async (req, res, next) => {
  try {
    const { categoryId, subcategoryId, ...itemData } = req.body;
    
    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }
    
    // If subcategoryId is provided, verify it exists and belongs to the category
    if (subcategoryId) {
      const subcategory = await SubCategory.findOne({ 
        _id: subcategoryId, 
        categoryId: categoryId 
      });
      if (!subcategory) {
        return res.status(404).json({
          success: false,
          message: 'SubCategory not found or does not belong to the specified category'
        });
      }
    }
    
    const item = new Item({
      ...itemData,
      categoryId,
      subcategoryId: subcategoryId || null
    });
    
    await item.save();
    
    // Populate category and subcategory information
    await item.populate([
      { path: 'categoryId', select: 'name' },
      { path: 'subcategoryId', select: 'name' }
    ]);
    
    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      data: item
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all items
 * GET /api/items
 */
const getAllItems = async (req, res, next) => {
  try {
    const items = await Item.find()
      .populate('categoryId', 'name')
      .populate('subcategoryId', 'name')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all items under a category
 * GET /api/items/category/:categoryId
 */
const getItemsByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    
    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }
    
    const items = await Item.find({ categoryId })
      .populate('categoryId', 'name')
      .populate('subcategoryId', 'name')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all items under a subcategory
 * GET /api/items/subcategory/:subcategoryId
 */
const getItemsBySubCategory = async (req, res, next) => {
  try {
    const { subcategoryId } = req.params;
    
    // Verify subcategory exists
    const subcategory = await SubCategory.findById(subcategoryId);
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'SubCategory not found'
      });
    }
    
    const items = await Item.find({ subcategoryId })
      .populate('categoryId', 'name')
      .populate('subcategoryId', 'name')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get item by ID
 * GET /api/items/:id
 */
const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const item = await Item.findById(id)
      .populate('categoryId', 'name')
      .populate('subcategoryId', 'name');
    
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update item by ID
 * PUT /api/items/:id
 */
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { categoryId, subcategoryId, ...updateData } = req.body;
    
    // If categoryId is being updated, verify the new category exists
    if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
    }
    
    // If subcategoryId is being updated, verify it exists and belongs to the category
    if (subcategoryId) {
      const subcategory = await SubCategory.findOne({ 
        _id: subcategoryId, 
        categoryId: categoryId || undefined 
      });
      if (!subcategory) {
        return res.status(404).json({
          success: false,
          message: 'SubCategory not found or does not belong to the specified category'
        });
      }
    }
    
    const item = await Item.findByIdAndUpdate(
      id,
      {
        ...updateData,
        ...(categoryId && { categoryId }),
        ...(subcategoryId !== undefined && { subcategoryId: subcategoryId || null })
      },
      { 
        new: true, 
        runValidators: true 
      }
    )
      .populate('categoryId', 'name')
      .populate('subcategoryId', 'name');
    
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Item updated successfully',
      data: item
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete item by ID
 * DELETE /api/items/:id
 */
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const item = await Item.findByIdAndDelete(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Item deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get items directly under a category (no subcategory)
 * GET /api/items/category/:categoryId/direct
 */
const getDirectItemsByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    
    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }
    
    const items = await Item.find({ 
      categoryId, 
      subcategoryId: null 
    })
      .populate('categoryId', 'name')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemsByCategory,
  getItemsBySubCategory,
  getItemById,
  updateItem,
  deleteItem,
  getDirectItemsByCategory
};