const Item = require('../models/Item');

/**
 * Search items by name
 * GET /api/search/items?name=searchTerm
 */
const searchItemsByName = async (req, res, next) => {
  try {
    const { name } = req.query;
    
    if (!name || name.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Search term is required'
      });
    }
    
    // Create case-insensitive regex pattern
    const searchRegex = new RegExp(name.trim(), 'i');
    
    // Search items by name using regex
    const items = await Item.find({
      name: { $regex: searchRegex }
    })
      .populate('categoryId', 'name')
      .populate('subcategoryId', 'name')
      .sort({ name: 1 }); // Sort by name alphabetically
    
    res.status(200).json({
      success: true,
      count: items.length,
      searchTerm: name.trim(),
      data: items
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  searchItemsByName
};