const mongoose = require('mongoose');

/**
 * SubCategory Schema
 * Sub-categories belong to a category and can contain items
 */
const subCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'SubCategory name is required'],
    trim: true,
    minlength: [2, 'SubCategory name must be at least 2 characters long'],
    maxlength: [100, 'SubCategory name cannot exceed 100 characters']
  },
  image: {
    type: String,
    required: [true, 'SubCategory image URL is required'],
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Please provide a valid image URL'
    }
  },
  description: {
    type: String,
    required: [true, 'SubCategory description is required'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters long'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category ID is required']
  },
  taxApplicability: {
    type: Boolean,
    default: function() {
      // Will be set from parent category if not provided
      return false;
    }
  },
  tax: {
    type: Number,
    validate: {
      validator: function(v) {
        // Tax is required only if taxApplicability is true
        if (this.taxApplicability && (v === null || v === undefined)) {
          return false;
        }
        // Tax should be between 0 and 100 if provided
        if (v !== null && v !== undefined) {
          return v >= 0 && v <= 100;
        }
        return true;
      },
      message: 'Tax must be between 0 and 100, and is required when tax is applicable'
    }
  },
  taxType: {
    type: String,
    enum: ['percentage', 'fixed'],
    validate: {
      validator: function(v) {
        // Tax type is required only if taxApplicability is true
        return !this.taxApplicability || (v && ['percentage', 'fixed'].includes(v));
      },
      message: 'Tax type is required when tax is applicable and must be either "percentage" or "fixed"'
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual to get items for this subcategory
subCategorySchema.virtual('items', {
  ref: 'Item',
  localField: '_id',
  foreignField: 'subcategoryId'
});

// Compound index for better query performance
subCategorySchema.index({ categoryId: 1, name: 1 });

// Ensure subcategory name is unique within a category
subCategorySchema.index({ categoryId: 1, name: 1 }, { unique: true });

module.exports = mongoose.model('SubCategory', subCategorySchema);