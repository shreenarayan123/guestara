/**
 * Validation middleware for request data
 */

/**
 * Validate Category data
 */
const validateCategory = (req, res, next) => {
  const { name, image, description, taxApplicability, tax, taxType } = req.body;
  const errors = [];

  // Name validation
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name is required and must be at least 2 characters long');
  }

  // Image validation
  if (!image || typeof image !== 'string' || !/^https?:\/\/.+/.test(image)) {
    errors.push('Valid image URL is required');
  }

  // Description validation
  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    errors.push('Description is required and must be at least 10 characters long');
  }

  // Tax applicability validation
  if (taxApplicability === undefined || typeof taxApplicability !== 'boolean') {
    errors.push('Tax applicability is required and must be a boolean');
  }

  // Tax validation (only if tax is applicable)
  if (taxApplicability === true) {
    if (tax === undefined || tax === null || typeof tax !== 'number' || tax < 0 || tax > 100) {
      errors.push('Tax is required when applicable and must be between 0 and 100');
    }
    if (!taxType || !['percentage', 'fixed'].includes(taxType)) {
      errors.push('Tax type is required when tax is applicable and must be either "percentage" or "fixed"');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

/**
 * Validate SubCategory data
 */
const validateSubCategory = (req, res, next) => {
  const { name, image, description, categoryId, taxApplicability, tax, taxType } = req.body;
  const errors = [];

  // Name validation
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name is required and must be at least 2 characters long');
  }

  // Image validation
  if (!image || typeof image !== 'string' || !/^https?:\/\/.+/.test(image)) {
    errors.push('Valid image URL is required');
  }

  // Description validation
  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    errors.push('Description is required and must be at least 10 characters long');
  }

  // Category ID validation
  if (!categoryId || typeof categoryId !== 'string' || !categoryId.match(/^[0-9a-fA-F]{24}$/)) {
    errors.push('Valid category ID is required');
  }

  // Tax validation (only if explicitly set to true)
  if (taxApplicability === true) {
    if (tax === undefined || tax === null || typeof tax !== 'number' || tax < 0 || tax > 100) {
      errors.push('Tax is required when applicable and must be between 0 and 100');
    }
    if (!taxType || !['percentage', 'fixed'].includes(taxType)) {
      errors.push('Tax type is required when tax is applicable and must be either "percentage" or "fixed"');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

/**
 * Validate Item data
 */
const validateItem = (req, res, next) => {
  const { 
    name, image, description, categoryId, subcategoryId, 
    taxApplicability, tax, taxType, baseAmount, discount 
  } = req.body;
  const errors = [];

  // Name validation
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name is required and must be at least 2 characters long');
  }

  // Image validation
  if (!image || typeof image !== 'string' || !/^https?:\/\/.+/.test(image)) {
    errors.push('Valid image URL is required');
  }

  // Description validation
  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    errors.push('Description is required and must be at least 10 characters long');
  }

  // Category ID validation
  if (!categoryId || typeof categoryId !== 'string' || !categoryId.match(/^[0-9a-fA-F]{24}$/)) {
    errors.push('Valid category ID is required');
  }

  // Subcategory ID validation (optional)
  if (subcategoryId && (!subcategoryId.match(/^[0-9a-fA-F]{24}$/))) {
    errors.push('Subcategory ID must be a valid ObjectId if provided');
  }

  // Tax applicability validation
  if (taxApplicability === undefined || typeof taxApplicability !== 'boolean') {
    errors.push('Tax applicability is required and must be a boolean');
  }

  // Tax validation (only if tax is applicable)
  if (taxApplicability === true) {
    if (tax === undefined || tax === null || typeof tax !== 'number' || tax < 0 || tax > 100) {
      errors.push('Tax is required when applicable and must be between 0 and 100');
    }
    if (!taxType || !['percentage', 'fixed'].includes(taxType)) {
      errors.push('Tax type is required when tax is applicable and must be either "percentage" or "fixed"');
    }
  }

  // Base amount validation
  if (baseAmount === undefined || baseAmount === null || typeof baseAmount !== 'number' || baseAmount < 0) {
    errors.push('Base amount is required and must be a positive number');
  }

  // Discount validation
  if (discount !== undefined) {
    if (typeof discount !== 'number' || discount < 0) {
      errors.push('Discount must be a positive number');
    }
    if (baseAmount && discount > baseAmount) {
      errors.push('Discount cannot be greater than base amount');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

/**
 * Validation middleware for partial updates (PATCH requests)
 */

/**
 * Validate Category data for partial updates
 */
const validateCategoryPartial = (req, res, next) => {
  const { name, image, description, taxApplicability, tax, taxType } = req.body;
  const errors = [];

  // Name validation (only if provided)
  if (name !== undefined) {
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long if provided');
    }
  }

  // Image validation (only if provided)
  if (image !== undefined) {
    if (!image || typeof image !== 'string' || !/^https?:\/\/.+/.test(image)) {
      errors.push('Image must be a valid URL if provided');
    }
  }

  // Description validation (only if provided)
  if (description !== undefined) {
    if (!description || typeof description !== 'string' || description.trim().length < 10) {
      errors.push('Description must be at least 10 characters long if provided');
    }
  }

  // Tax applicability validation (only if provided)
  if (taxApplicability !== undefined) {
    if (typeof taxApplicability !== 'boolean') {
      errors.push('Tax applicability must be a boolean if provided');
    }
  }

  // Tax validation (only if tax is applicable)
  if (taxApplicability === true || (taxApplicability === undefined && tax !== undefined)) {
    if (tax !== undefined) {
      if (typeof tax !== 'number' || tax < 0 || tax > 100) {
        errors.push('Tax must be between 0 and 100 when applicable');
      }
    }
    if (taxType !== undefined) {
      if (!['percentage', 'fixed'].includes(taxType)) {
        errors.push('Tax type must be either "percentage" or "fixed"');
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

/**
 * Validate SubCategory data for partial updates
 */
const validateSubCategoryPartial = (req, res, next) => {
  const { name, image, description, categoryId, taxApplicability, tax, taxType } = req.body;
  const errors = [];

  // Name validation (only if provided)
  if (name !== undefined) {
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long if provided');
    }
  }

  // Image validation (only if provided)
  if (image !== undefined) {
    if (!image || typeof image !== 'string' || !/^https?:\/\/.+/.test(image)) {
      errors.push('Image must be a valid URL if provided');
    }
  }

  // Description validation (only if provided)
  if (description !== undefined) {
    if (!description || typeof description !== 'string' || description.trim().length < 10) {
      errors.push('Description must be at least 10 characters long if provided');
    }
  }

  // Category ID validation (only if provided)
  if (categoryId !== undefined) {
    if (!categoryId || typeof categoryId !== 'string' || !categoryId.match(/^[0-9a-fA-F]{24}$/)) {
      errors.push('Category ID must be a valid ObjectId if provided');
    }
  }

  // Tax validation (only if explicitly set to true)
  if (taxApplicability === true || (taxApplicability === undefined && tax !== undefined)) {
    if (tax !== undefined) {
      if (typeof tax !== 'number' || tax < 0 || tax > 100) {
        errors.push('Tax must be between 0 and 100 when applicable');
      }
    }
    if (taxType !== undefined) {
      if (!['percentage', 'fixed'].includes(taxType)) {
        errors.push('Tax type must be either "percentage" or "fixed"');
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

/**
 * Validate Item data for partial updates
 */
const validateItemPartial = (req, res, next) => {
  const { 
    name, image, description, categoryId, subcategoryId, 
    taxApplicability, tax, taxType, baseAmount, discount 
  } = req.body;
  const errors = [];

  // Name validation (only if provided)
  if (name !== undefined) {
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long if provided');
    }
  }

  // Image validation (only if provided)
  if (image !== undefined) {
    if (!image || typeof image !== 'string' || !/^https?:\/\/.+/.test(image)) {
      errors.push('Image must be a valid URL if provided');
    }
  }

  // Description validation (only if provided)
  if (description !== undefined) {
    if (!description || typeof description !== 'string' || description.trim().length < 10) {
      errors.push('Description must be at least 10 characters long if provided');
    }
  }

  // Category ID validation (only if provided)
  if (categoryId !== undefined) {
    if (!categoryId || typeof categoryId !== 'string' || !categoryId.match(/^[0-9a-fA-F]{24}$/)) {
      errors.push('Category ID must be a valid ObjectId if provided');
    }
  }

  // Subcategory ID validation (only if provided)
  if (subcategoryId !== undefined && subcategoryId !== null) {
    if (!subcategoryId.match(/^[0-9a-fA-F]{24}$/)) {
      errors.push('Subcategory ID must be a valid ObjectId if provided');
    }
  }

  // Tax applicability validation (only if provided)
  if (taxApplicability !== undefined) {
    if (typeof taxApplicability !== 'boolean') {
      errors.push('Tax applicability must be a boolean if provided');
    }
  }

  // Tax validation (only if tax is applicable)
  if (taxApplicability === true || (taxApplicability === undefined && tax !== undefined)) {
    if (tax !== undefined) {
      if (typeof tax !== 'number' || tax < 0 || tax > 100) {
        errors.push('Tax must be between 0 and 100 when applicable');
      }
    }
    if (taxType !== undefined) {
      if (!['percentage', 'fixed'].includes(taxType)) {
        errors.push('Tax type must be either "percentage" or "fixed"');
      }
    }
  }

  // Base amount validation (only if provided)
  if (baseAmount !== undefined) {
    if (typeof baseAmount !== 'number' || baseAmount < 0) {
      errors.push('Base amount must be a positive number if provided');
    }
  }

  // Discount validation (only if provided)
  if (discount !== undefined) {
    if (typeof discount !== 'number' || discount < 0) {
      errors.push('Discount must be a positive number if provided');
    }
    // If both baseAmount and discount are in the update, validate their relationship
    if (baseAmount !== undefined && discount > baseAmount) {
      errors.push('Discount cannot be greater than base amount');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

module.exports = {
  validateCategory,
  validateSubCategory,
  validateItem,
  validateCategoryPartial,
  validateSubCategoryPartial,
  validateItemPartial
};