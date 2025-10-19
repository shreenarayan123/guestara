const mongoose = require('mongoose');

/**
 * Category Schema
 * Main category for menu items
 */
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    unique: true,
    minlength: [2, 'Category name must be at least 2 characters long'],
    maxlength: [100, 'Category name cannot exceed 100 characters']
  },
  image: {
    type: String,
    required: [true, 'Category image URL is required'],
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Please provide a valid image URL'
    }
  },
  description: {
    type: String,
    required: [true, 'Category description is required'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters long'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  taxApplicability: {
    type: Boolean,
    required: [true, 'Tax applicability is required'],
    default: false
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

// Virtual to get subcategories for this category
categorySchema.virtual('subcategories', {
  ref: 'SubCategory',
  localField: '_id',
  foreignField: 'categoryId'
});

// Index for better query performance
categorySchema.index({ name: 1 });

module.exports = mongoose.model('Category', categorySchema);