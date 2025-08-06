const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  nameVi: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  descriptionVi: {
    type: String,
    trim: true,
    maxlength: 500
  },
  
  // Category Hierarchy
  parentCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null
  },
  level: {
    type: Number,
    required: true,
    min: 0,
    max: 3 // 0: root, 1: main category, 2: subcategory, 3: sub-subcategory
  },
  path: {
    type: String,
    required: true // e.g., "electronics/cameras/dslr"
  },
  
  // Visual & Display
  icon: {
    type: String,
    trim: true // URL or icon class name
  },
  image: {
    type: String,
    trim: true // Category banner image
  },
  color: {
    type: String,
    trim: true // Hex color code for UI
  },
  
  // SEO & Search
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  keywords: [String], // For search optimization
  metaTitle: String,
  metaDescription: String,
  
  // Category Status & Settings
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE', 'HIDDEN'],
    default: 'ACTIVE'
  },
  isPopular: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  
  // Display Order & Priority
  sortOrder: {
    type: Number,
    default: 0
  },
  priority: {
    type: Number,
    default: 1,
    min: 1,
    max: 10
  },
  
  // Category Metrics
  metrics: {
    productCount: {
      type: Number,
      default: 0,
      min: 0
    },
    activeProductCount: {
      type: Number,
      default: 0,
      min: 0
    },
    totalRentals: {
      type: Number,
      default: 0,
      min: 0
    },
    totalRevenue: {
      type: Number,
      default: 0,
      min: 0
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    popularityScore: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  
  // Category Specific Settings
  settings: {
    allowsInstantBooking: {
      type: Boolean,
      default: true
    },
    requiresIdentityVerification: {
      type: Boolean,
      default: false
    },
    minimumDeposit: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      percentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      }
    },
    maxRentalDuration: {
      value: Number,
      unit: {
        type: String,
        enum: ['HOUR', 'DAY', 'WEEK', 'MONTH']
      }
    },
    defaultRentalPeriod: {
      type: String,
      enum: ['HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY'],
      default: 'DAILY'
    }
  },
  
  // Category Attributes/Filters
  attributes: [{
    name: {
      type: String,
      required: true
    },
    nameVi: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['TEXT', 'NUMBER', 'SELECT', 'MULTI_SELECT', 'BOOLEAN', 'DATE', 'RANGE'],
      required: true
    },
    isRequired: {
      type: Boolean,
      default: false
    },
    isFilterable: {
      type: Boolean,
      default: true
    },
    isSearchable: {
      type: Boolean,
      default: false
    },
    options: [String], // For SELECT and MULTI_SELECT types
    unit: String, // For NUMBER type (e.g., "kg", "cm")
    minValue: Number,
    maxValue: Number,
    placeholder: String,
    helpText: String,
    sortOrder: {
      type: Number,
      default: 0
    }
  }],
  
  // Commission & Fees
  commission: {
    percentage: {
      type: Number,
      default: 10,
      min: 0,
      max: 50
    },
    fixedAmount: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  
  // Moderation Rules
  moderation: {
    autoApprove: {
      type: Boolean,
      default: true
    },
    requiresPhotoVerification: {
      type: Boolean,
      default: false
    },
    bannedKeywords: [String],
    moderationInstructions: String
  },
  
  // Safety & Insurance Requirements
  safety: {
    requiresInsurance: {
      type: Boolean,
      default: false
    },
    minimumInsuranceCoverage: {
      amount: Number,
      currency: {
        type: String,
        default: 'VND'
      }
    },
    safetyRequirements: [String],
    riskLevel: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH'],
      default: 'LOW'
    }
  },
  
  // Seasonal Settings
  seasonal: {
    isSeasonalCategory: {
      type: Boolean,
      default: false
    },
    peakSeason: [{
      name: String,
      startDate: Date,
      endDate: Date,
      priceMultiplier: {
        type: Number,
        default: 1.0,
        min: 0.1
      }
    }]
  },
  
  // Timestamps & Metadata
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  lastModifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  deletedAt: Date // soft delete
}, {
  timestamps: true,
  collection: 'categories'
});

// Indexes
categorySchema.index({ slug: 1 }, { unique: true });
categorySchema.index({ parentCategory: 1, level: 1 });
categorySchema.index({ status: 1, isPopular: 1, isFeatured: 1 });
categorySchema.index({ path: 1 });
categorySchema.index({ sortOrder: 1, priority: -1 });
categorySchema.index({ name: 'text', nameVi: 'text', keywords: 'text' });
categorySchema.index({ 'metrics.productCount': -1 });
categorySchema.index({ 'metrics.popularityScore': -1 });

// Virtual for child categories
categorySchema.virtual('children', {
  ref: 'Category',
  localField: '_id',
  foreignField: 'parentCategory'
});

// Virtual for products in this category
categorySchema.virtual('products', {
  ref: 'Product',
  localField: '_id',
  foreignField: 'category'
});

// Method to get full category path
categorySchema.methods.getFullPath = function() {
  return this.path.split('/').map(segment => 
    segment.charAt(0).toUpperCase() + segment.slice(1)
  ).join(' > ');
};

// Method to check if category is root
categorySchema.methods.isRoot = function() {
  return this.level === 0 && !this.parentCategory;
};

// Method to check if category has children
categorySchema.methods.hasChildren = function() {
  return this.level < 3; // Can have children if not at max level
};

// Static method to find categories by level
categorySchema.statics.findByLevel = function(level) {
  return this.find({ level, status: 'ACTIVE' })
    .sort({ sortOrder: 1, priority: -1 });
};

// Static method to find popular categories
categorySchema.statics.findPopular = function(limit = 10) {
  return this.find({ 
    isPopular: true, 
    status: 'ACTIVE' 
  })
  .sort({ 'metrics.popularityScore': -1, sortOrder: 1 })
  .limit(limit);
};

// Static method to build category tree
categorySchema.statics.buildTree = function() {
  return this.aggregate([
    { $match: { status: 'ACTIVE' } },
    {
      $graphLookup: {
        from: 'categories',
        startWith: '$_id',
        connectFromField: '_id',
        connectToField: 'parentCategory',
        as: 'descendants',
        maxDepth: 3
      }
    },
    { $match: { level: 0 } },
    { $sort: { sortOrder: 1, priority: -1 } }
  ]);
};

// Pre-save middleware to update path and slug
categorySchema.pre('save', async function(next) {
  // Generate slug from name if not provided
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }
  
  // Update path based on parent hierarchy
  if (this.isModified('parentCategory') || this.isModified('name') || this.isNew) {
    let path = this.slug;
    
    if (this.parentCategory) {
      const parent = await this.constructor.findById(this.parentCategory);
      if (parent) {
        path = `${parent.path}/${this.slug}`;
        this.level = parent.level + 1;
      }
    } else {
      this.level = 0;
    }
    
    this.path = path;
  }
  
  next();
});

// Post-save middleware to update metrics in parent categories
categorySchema.post('save', async function() {
  if (this.parentCategory) {
    const parent = await this.constructor.findById(this.parentCategory);
    if (parent) {
      const childrenCount = await this.constructor.countDocuments({
        parentCategory: parent._id,
        status: 'ACTIVE'
      });
      
      // Update parent metrics if needed
      parent.metrics.productCount = childrenCount;
      await parent.save();
    }
  }
});

module.exports = mongoose.model('Category', categorySchema);
