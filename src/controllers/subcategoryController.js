const SubCategory = require('../models/SubCategory');
const Category = require('../models/Category');
const Item = require('../models/Item');

/**
 * Create a new subcategory under a category
 * POST /api/subcategories
 */
const createSubCategory = async (req, res, next) => {
  try {
    const { categoryId, ...subcategoryData } = req.body;
    
    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }
    
    // Set default tax values from category if not provided
    if (!subcategoryData.hasOwnProperty('taxApplicability')) {
      subcategoryData.taxApplicability = category.taxApplicability;
    }
    if (!subcategoryData.hasOwnProperty('tax') && category.tax !== undefined) {
      subcategoryData.tax = category.tax;
    }
    if (!subcategoryData.hasOwnProperty('taxType') && category.taxType) {
      subcategoryData.taxType = category.taxType;
    }
    
    const subcategory = new SubCategory({
      ...subcategoryData,
      categoryId
    });
    
    await subcategory.save();
    
    // Populate category information
    await subcategory.populate('categoryId', 'name');
    
    res.status(201).json({
      success: true,
      message: 'SubCategory created successfully',
      data: subcategory
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all subcategories
 * GET /api/subcategories
 */
const getAllSubCategories = async (req, res, next) => {
  try {
    const subcategories = await SubCategory.find()
      .populate('categoryId', 'name')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: subcategories.length,
      data: subcategories
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all subcategories under a specific category
 * GET /api/subcategories/category/:categoryId
 */
const getSubCategoriesByCategory = async (req, res, next) => {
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
    
    const subcategories = await SubCategory.find({ categoryId })
      .populate('categoryId', 'name')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: subcategories.length,
      data: subcategories
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get subcategory by ID
 * GET /api/subcategories/:id
 */
const getSubCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const subcategory = await SubCategory.findById(id)
      .populate('categoryId', 'name');
    
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'SubCategory not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: subcategory
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update subcategory by ID
 * PUT /api/subcategories/:id
 */
const updateSubCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // If categoryId is being updated, verify the new category exists
    if (req.body.categoryId) {
      const category = await Category.findById(req.body.categoryId);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
    }
    
    const subcategory = await SubCategory.findByIdAndUpdate(
      id,
      req.body,
      { 
        new: true, 
        runValidators: true 
      }
    ).populate('categoryId', 'name');
    
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'SubCategory not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'SubCategory updated successfully',
      data: subcategory
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete subcategory by ID (also deletes related items)
 * DELETE /api/subcategories/:id
 */
const deleteSubCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const subcategory = await SubCategory.findById(id);
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'SubCategory not found'
      });
    }
    
    // Delete all items under this subcategory
    await Item.deleteMany({ subcategoryId: id });
    
    // Delete the subcategory
    await SubCategory.findByIdAndDelete(id);
    
    res.status(200).json({
      success: true,
      message: 'SubCategory and all related items deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get subcategory with all its items
 * GET /api/subcategories/:id/items
 */
const getSubCategoryWithItems = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const subcategory = await SubCategory.findById(id)
      .populate('categoryId', 'name');
    
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'SubCategory not found'
      });
    }
    
    const items = await Item.find({ subcategoryId: id });
    
    res.status(200).json({
      success: true,
      data: {
        subcategory,
        items
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategoryById,
  updateSubCategory,
  deleteSubCategory,
  getSubCategoryWithItems
};