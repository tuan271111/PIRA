const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: 200
  },
  
  // Product Category & Brand
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  brand: {
    name: {
      type: String,
      trim: true
    },
    model: {
      type: String,
      trim: true
    }
  },
  
  // Owner Information
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Product Images & Media
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: String,
    isMain: {
      type: Boolean,
      default: false
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  videos: [{
    url: {
      type: String,
      required: true
    },
    title: String,
    duration: Number, // in seconds
    thumbnail: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Pricing & Availability
  pricing: {
    hourlyRate: {
      type: Number,
      required: true,
      min: 0
    },
    dailyRate: {
      type: Number,
      required: true,
      min: 0
    },
    weeklyRate: {
      type: Number,
      min: 0
    },
    monthlyRate: {
      type: Number,
      min: 0
    },
    currency: {
      type: String,
      default: 'VND'
    },
    deposit: {
      amount: {
        type: Number,
        required: true,
        min: 0
      },
      percentage: {
        type: Number,
        min: 0,
        max: 100
      },
      description: String
    }
  },
  
  // Product Specifications
  specifications: {
    dimensions: {
      length: Number, // cm
      width: Number,  // cm
      height: Number, // cm
      weight: Number  // kg
    },
    material: String,
    color: String,
    manufacturingYear: Number,
    condition: {
      type: String,
      enum: ['NEW', 'LIKE_NEW', 'GOOD', 'FAIR', 'POOR'],
      required: true
    },
    serialNumber: String,
    warrantyInfo: {
      hasWarranty: {
        type: Boolean,
        default: false
      },
      warrantyPeriod: String,
      warrantyProvider: String,
      warrantyDocument: String
    }
  },
  
  // Rental Terms & Conditions
  rentalTerms: {
    minimumRentalPeriod: {
      value: {
        type: Number,
        required: true,
        min: 1
      },
      unit: {
        type: String,
        enum: ['HOUR', 'DAY', 'WEEK', 'MONTH'],
        required: true
      }
    },
    maximumRentalPeriod: {
      value: Number,
      unit: {
        type: String,
        enum: ['HOUR', 'DAY', 'WEEK', 'MONTH']
      }
    },
    advanceBooking: {
      required: {
        type: Boolean,
        default: true
      },
      minimumHours: {
        type: Number,
        default: 2
      }
    },
    cancellationPolicy: {
      type: String,
      enum: ['FLEXIBLE', 'MODERATE', 'STRICT'],
      default: 'MODERATE'
    },
    specialInstructions: String,
    restrictedUse: [String], // Activities not allowed
    requiredSkills: String
  },
  
  // Availability & Location
  availability: {
    isAvailable: {
      type: Boolean,
      default: true
    },
    availableDates: [{
      startDate: {
        type: Date,
        required: true
      },
      endDate: {
        type: Date,
        required: true
      }
    }],
    blackoutDates: [{
      startDate: {
        type: Date,
        required: true
      },
      endDate: {
        type: Date,
        required: true
      },
      reason: String
    }],
    instantBooking: {
      type: Boolean,
      default: false
    }
  },
  
  location: {
    pickup: {
      type: String,
      enum: ['OWNER_LOCATION', 'RENTER_LOCATION', 'BOTH'],
      default: 'OWNER_LOCATION'
    },
    address: {
      streetAddress: {
        type: String,
        required: true
      },
      ward: {
        type: String,
        required: true
      },
      district: {
        type: String,
        required: true
      },
      city: {
        type: String,
        required: true
      },
      province: {
        type: String,
        required: true
      },
      country: {
        type: String,
        default: 'VN'
      }
    },
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        index: '2dsphere'
      }
    },
    deliveryRadius: {
      type: Number,
      default: 10 // km
    },
    deliveryFee: {
      type: Number,
      default: 0
    }
  },
  
  // Product Status
  status: {
    type: String,
    enum: ['DRAFT', 'PENDING', 'ACTIVE', 'RENTED', 'MAINTENANCE', 'SUSPENDED', 'DELETED'],
    default: 'DRAFT'
  },
  
  // Moderation & Verification
  moderation: {
    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED', 'FLAGGED'],
      default: 'PENDING'
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reviewedAt: Date,
    rejectionReason: String,
    flaggedReasons: [String],
    moderationScore: {
      type: Number,
      min: 0,
      max: 100
    }
  },
  
  // Product Metrics
  metrics: {
    viewCount: {
      type: Number,
      default: 0
    },
    favoriteCount: {
      type: Number,
      default: 0
    },
    rentalCount: {
      type: Number,
      default: 0
    },
    revenue: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    reviewCount: {
      type: Number,
      default: 0
    },
    responseRate: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    }
  },
  
  // SEO & Marketing
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String],
    slug: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true
    }
  },
  
  // Insurance & Safety
  insurance: {
    hasInsurance: {
      type: Boolean,
      default: false
    },
    provider: String,
    policyNumber: String,
    coverage: {
      amount: Number,
      currency: {
        type: String,
        default: 'VND'
      }
    },
    expiryDate: Date,
    document: String
  },
  
  // Digital Features
  digitalFeatures: {
    hasQRCode: {
      type: Boolean,
      default: true
    },
    qrCodeUrl: String,
    hasSmartLock: {
      type: Boolean,
      default: false
    },
    smartLockId: String,
    hasGPS: {
      type: Boolean,
      default: false
    },
    gpsDeviceId: String
  },
  
  // Related Products & Recommendations
  relatedProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  
  accessories: [{
    name: {
      type: String,
      required: true
    },
    description: String,
    included: {
      type: Boolean,
      default: true
    },
    additionalCost: {
      type: Number,
      default: 0
    },
    image: String
  }],
  
  // Timestamps & Metadata
  publishedAt: Date,
  lastRentedAt: Date,
  featuredUntil: Date,
  deletedAt: Date // soft delete
}, {
  timestamps: true, // adds createdAt and updatedAt
  collection: 'products'
});

// Indexes
productSchema.index({ owner: 1 });
productSchema.index({ category: 1, subCategory: 1 });
productSchema.index({ status: 1, 'moderation.status': 1 });
productSchema.index({ 'location.coordinates': '2dsphere' });
productSchema.index({ title: 'text', description: 'text', 'seo.keywords': 'text' });
productSchema.index({ 'pricing.dailyRate': 1 });
productSchema.index({ 'metrics.averageRating': -1, 'metrics.reviewCount': -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ publishedAt: -1 });
productSchema.index({ 'seo.slug': 1 }, { unique: true, sparse: true });

// Virtual for main image
productSchema.virtual('mainImage').get(function() {
  const mainImg = this.images.find(img => img.isMain);
  return mainImg ? mainImg.url : (this.images.length > 0 ? this.images[0].url : null);
});

// Virtual for formatted price
productSchema.virtual('formattedDailyRate').get(function() {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: this.pricing.currency
  }).format(this.pricing.dailyRate);
});

// Method to check if product is available for rental
productSchema.methods.isAvailableForRental = function() {
  return this.status === 'ACTIVE' && 
         this.availability.isAvailable && 
         this.moderation.status === 'APPROVED';
};

// Method to calculate total rental cost
productSchema.methods.calculateRentalCost = function(startDate, endDate, ratePeriod = 'DAILY') {
  const duration = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
  let rate;
  
  switch (ratePeriod) {
    case 'HOURLY':
      rate = this.pricing.hourlyRate * duration * 24;
      break;
    case 'WEEKLY':
      rate = this.pricing.weeklyRate * Math.ceil(duration / 7);
      break;
    case 'MONTHLY':
      rate = this.pricing.monthlyRate * Math.ceil(duration / 30);
      break;
    default:
      rate = this.pricing.dailyRate * duration;
  }
  
  return {
    subtotal: rate,
    deposit: this.pricing.deposit.amount,
    deliveryFee: this.location.deliveryFee,
    total: rate + this.pricing.deposit.amount + this.location.deliveryFee
  };
};

// Pre-save middleware to generate slug and ensure only one main image
productSchema.pre('save', function(next) {
  // Generate slug from title
  if (this.isModified('title') && !this.seo.slug) {
    this.seo.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }
  
  // Ensure only one main image
  if (this.isModified('images')) {
    const mainImages = this.images.filter(img => img.isMain);
    if (mainImages.length > 1) {
      this.images.forEach((img, index) => {
        if (index > 0 && img.isMain) {
          img.isMain = false;
        }
      });
    } else if (mainImages.length === 0 && this.images.length > 0) {
      this.images[0].isMain = true;
    }
  }
  
  next();
});

module.exports = mongoose.model('Product', productSchema);
