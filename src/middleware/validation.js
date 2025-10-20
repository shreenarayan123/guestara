/**
 * Validation middleware using Zod for request data
 */
const { z } = require('zod');

// MongoDB ObjectId validation
const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ObjectId format");

// URL validation
const urlSchema = z.string().url("Must be a valid URL");

// Tax type enum
const taxTypeSchema = z.enum(['percentage', 'fixed']);

// Base schemas
const categorySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long").max(100, "Name must be at most 100 characters long"),
  image: urlSchema,
  description: z.string().min(10, "Description must be at least 10 characters long").max(500, "Description must be at most 500 characters long"),
  taxApplicability: z.boolean(),
  tax: z.number().min(0, "Tax must be non-negative").max(100, "Tax must be at most 100").optional(),
  taxType: taxTypeSchema.optional()
}).refine((data) => {
  if (data.taxApplicability) {
    return data.tax !== undefined && data.taxType !== undefined;
  }
  return true;
}, {
  message: "Tax and taxType are required when taxApplicability is true"
});

const subcategorySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long").max(100, "Name must be at most 100 characters long"),
  image: urlSchema,
  description: z.string().min(10, "Description must be at least 10 characters long").max(500, "Description must be at most 500 characters long"),
  categoryId: objectIdSchema,
  taxApplicability: z.boolean().optional(),
  tax: z.number().min(0, "Tax must be non-negative").max(100, "Tax must be at most 100").optional(),
  taxType: taxTypeSchema.optional()
}).refine((data) => {
  if (data.taxApplicability === true) {
    return data.tax !== undefined && data.taxType !== undefined;
  }
  return true;
}, {
  message: "Tax and taxType are required when taxApplicability is true"
});

const itemSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long").max(100, "Name must be at most 100 characters long"),
  image: urlSchema,
  description: z.string().min(10, "Description must be at least 10 characters long").max(500, "Description must be at most 500 characters long"),
  categoryId: objectIdSchema,
  subcategoryId: objectIdSchema.optional().nullable(),
  taxApplicability: z.boolean(),
  tax: z.number().min(0, "Tax must be non-negative").max(100, "Tax must be at most 100").optional(),
  taxType: taxTypeSchema.optional(),
  baseAmount: z.number().min(0, "Base amount must be non-negative"),
  discount: z.number().min(0, "Discount must be non-negative").optional()
}).refine((data) => {
  if (data.taxApplicability) {
    return data.tax !== undefined && data.taxType !== undefined;
  }
  return true;
}, {
  message: "Tax and taxType are required when taxApplicability is true"
}).refine((data) => {
  if (data.discount !== undefined && data.baseAmount !== undefined) {
    return data.discount <= data.baseAmount;
  }
  return true;
}, {
  message: "Discount cannot be greater than base amount"
});

// Partial schemas for PATCH operations
const categoryPartialSchema = categorySchema.partial();
const subcategoryPartialSchema = subcategorySchema.partial();
const itemPartialSchema = itemSchema.partial();

/**
 * Generic validation middleware factory
 */
const createValidationMiddleware = (schema) => {
  return (req, res, next) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map(err => 
          `${err.path.join('.')}: ${err.message}`
        );
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors
        });
      }
      return res.status(500).json({
        success: false,
        message: 'Internal validation error',
        errors: [error.message]
      });
    }
  };
};

/**
 * Validate Category data
 */
const validateCategory = createValidationMiddleware(categorySchema);


/**
 * Validate SubCategory data
 */
const validateSubCategory = createValidationMiddleware(subcategorySchema);

/**
 * Validate Item data
 */
const validateItem = createValidationMiddleware(itemSchema);

/**
 * Validation middleware for partial updates (PATCH requests)
 */

/**
 * Validate Category data for partial updates
 */
const validateCategoryPartial = createValidationMiddleware(categoryPartialSchema);

/**
 * Validate SubCategory data for partial updates
 */
const validateSubCategoryPartial = createValidationMiddleware(subcategoryPartialSchema);

/**
 * Validate Item data for partial updates
 */
const validateItemPartial = createValidationMiddleware(itemPartialSchema);

module.exports = {
  validateCategory,
  validateSubCategory,
  validateItem,
  validateCategoryPartial,
  validateSubCategoryPartial,
  validateItemPartial
};