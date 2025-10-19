const mongoose = require('mongoose');

/**
 * Item Schema
 * Items belong to either a category directly or to a subcategory
 */
const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Item name is required'],
    trim: true,
    minlength: [2, 'Item name must be at least 2 characters long'],
    maxlength: [100, 'Item name cannot exceed 100 characters']
  },
  image: {
    type: String,
    required: [true, 'Item image URL is required'],
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Please provide a valid image URL'
    }
  },
  description: {
    type: String,
    required: [true, 'Item description is required'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters long'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category ID is required']
  },
  subcategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SubCategory',
    default: null // Optional - item can be directly under category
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
  },
  baseAmount: {
    type: Number,
    required: [true, 'Base amount is required'],
    min: [0, 'Base amount must be a positive number']
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'Discount cannot be negative'],
    validate: {
      validator: function(v) {
        return v <= this.baseAmount;
      },
      message: 'Discount cannot be greater than base amount'
    }
  },
  totalAmount: {
    type: Number,
    validate: {
      validator: function(v) {
        // Total amount should equal base amount minus discount
        const expectedTotal = this.baseAmount - this.discount;
        return Math.abs(v - expectedTotal) < 0.01; // Allow for small floating point differences
      },
      message: 'Total amount must equal base amount minus discount'
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Pre-save middleware to calculate total amount
itemSchema.pre('save', function(next) {
  this.totalAmount = this.baseAmount - this.discount;
  next();
});

// Pre-update middleware to calculate total amount
itemSchema.pre('findOneAndUpdate', function(next) {
  const update = this.getUpdate();
  if (update.baseAmount !== undefined || update.discount !== undefined) {
    const baseAmount = update.baseAmount || 0;
    const discount = update.discount || 0;
    update.totalAmount = baseAmount - discount;
  }
  next();
});

// Indexes for better query performance
itemSchema.index({ name: 1 });
itemSchema.index({ categoryId: 1 });
itemSchema.index({ subcategoryId: 1 });
itemSchema.index({ categoryId: 1, subcategoryId: 1 });

module.exports = mongoose.model('Item', itemSchema);