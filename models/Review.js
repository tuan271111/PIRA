const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  // Review Identification
  reviewId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  // Related Order & Product
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  
  // Review Parties
  reviewer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reviewee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Review Type
  reviewType: {
    type: String,
    enum: ['RENTER_TO_OWNER', 'OWNER_TO_RENTER', 'RENTER_TO_PRODUCT', 'RENTER_TO_SHIPPER'],
    required: true
  },
  
  // Rating & Content
  rating: {
    overall: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    // Detailed ratings (optional, depends on review type)
    productQuality: {
      type: Number,
      min: 1,
      max: 5
    },
    ownerCommunication: {
      type: Number,
      min: 1,
      max: 5
    },
    deliveryExperience: {
      type: Number,
      min: 1,
      max: 5
    },
    valueForMoney: {
      type: Number,
      min: 1,
      max: 5
    },
    // For owner reviewing renter
    renterBehavior: {
      type: Number,
      min: 1,
      max: 5
    },
    renterCommunication: {
      type: Number,
      min: 1,
      max: 5
    },
    itemConditionReturn: {
      type: Number,
      min: 1,
      max: 5
    },
    // For reviewing shipper
    punctuality: {
      type: Number,
      min: 1,
      max: 5
    },
    professionalism: {
      type: Number,
      min: 1,
      max: 5
    },
    itemHandling: {
      type: Number,
      min: 1,
      max: 5
    }
  },
  
  // Review Content
  title: {
    type: String,
    trim: true,
    maxlength: 100
  },
  content: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  
  // Media Attachments
  photos: [{
    url: {
      type: String,
      required: true
    },
    caption: String,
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
  
  // Review Tags (predefined categories)
  tags: [{
    type: String,
    enum: [
      // Positive tags
      'EXCELLENT_CONDITION',
      'FAST_DELIVERY',
      'GREAT_COMMUNICATION',
      'GOOD_VALUE',
      'PROFESSIONAL',
      'RELIABLE',
      'CLEAN',
      'AS_DESCRIBED',
      'HELPFUL',
      'PUNCTUAL',
      // Negative tags
      'DAMAGED_ITEM',
      'LATE_DELIVERY',
      'POOR_COMMUNICATION',
      'OVERPRICED',
      'UNPROFESSIONAL',
      'UNRELIABLE',
      'DIRTY',
      'NOT_AS_DESCRIBED',
      'UNHELPFUL',
      'DELAYED'
    ]
  }],
  
  // Review Status & Moderation
  status: {
    type: String,
    enum: ['DRAFT', 'SUBMITTED', 'PUBLISHED', 'HIDDEN', 'FLAGGED', 'DELETED'],
    default: 'SUBMITTED'
  },
  
  moderation: {
    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED', 'REQUIRES_EDIT'],
      default: 'PENDING'
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reviewedAt: Date,
    rejectionReason: String,
    moderationNotes: String,
    autoModerationScore: {
      type: Number,
      min: 0,
      max: 100
    },
    flaggedReasons: [String]
  },
  
  // Review Visibility & Settings
  visibility: {
    isPublic: {
      type: Boolean,
      default: true
    },
    showReviewerName: {
      type: Boolean,
      default: true
    },
    allowResponses: {
      type: Boolean,
      default: true
    }
  },
  
  // Response from Reviewee
  response: {
    content: {
      type: String,
      trim: true,
      maxlength: 1000
    },
    respondedAt: Date,
    isEdited: {
      type: Boolean,
      default: false
    },
    editHistory: [{
      content: String,
      editedAt: {
        type: Date,
        default: Date.now
      }
    }]
  },
  
  // Review Metrics & Engagement
  metrics: {
    helpfulCount: {
      type: Number,
      default: 0,
      min: 0
    },
    unhelpfulCount: {
      type: Number,
      default: 0,
      min: 0
    },
    reportCount: {
      type: Number,
      default: 0,
      min: 0
    },
    viewCount: {
      type: Number,
      default: 0,
      min: 0
    },
    shareCount: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  
  // User Interactions
  helpfulVotes: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    isHelpful: {
      type: Boolean,
      required: true
    },
    votedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  reports: [{
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    reason: {
      type: String,
      enum: [
        'INAPPROPRIATE_CONTENT',
        'SPAM',
        'FAKE_REVIEW',
        'PERSONAL_ATTACK',
        'OFF_TOPIC',
        'COPYRIGHT_VIOLATION',
        'MISLEADING_INFORMATION',
        'OTHER'
      ],
      required: true
    },
    description: String,
    reportedAt: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['PENDING', 'REVIEWED', 'RESOLVED', 'DISMISSED'],
      default: 'PENDING'
    }
  }],
  
  // Verification & Authenticity
  verification: {
    isVerified: {
      type: Boolean,
      default: false
    },
    verificationMethod: {
      type: String,
      enum: ['ORDER_CONFIRMATION', 'PHOTO_VERIFICATION', 'MANUAL_REVIEW']
    },
    verifiedAt: Date,
    verificationScore: {
      type: Number,
      min: 0,
      max: 100
    }
  },
  
  // Language & Translation
  language: {
    type: String,
    default: 'vi'
  },
  translations: [{
    language: {
      type: String,
      required: true
    },
    title: String,
    content: String,
    translatedAt: Date,
    translationMethod: {
      type: String,
      enum: ['AUTO', 'PROFESSIONAL', 'COMMUNITY']
    }
  }],
  
  // Edit History
  editHistory: [{
    editedAt: {
      type: Date,
      default: Date.now
    },
    changes: [{
      field: String,
      oldValue: mongoose.Schema.Types.Mixed,
      newValue: mongoose.Schema.Types.Mixed
    }],
    reason: String
  }],
  
  // Timestamps & Metadata
  submittedAt: Date,
  publishedAt: Date,
  lastEditedAt: Date,
  featuredUntil: Date,
  
  // Soft Delete
  deletedAt: Date,
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  deletionReason: String
}, {
  timestamps: true,
  collection: 'reviews'
});

// Indexes
reviewSchema.index({ reviewId: 1 }, { unique: true });
reviewSchema.index({ order: 1, reviewer: 1, reviewType: 1 }, { unique: true });
reviewSchema.index({ product: 1, status: 1, publishedAt: -1 });
reviewSchema.index({ reviewer: 1, createdAt: -1 });
reviewSchema.index({ reviewee: 1, createdAt: -1 });
reviewSchema.index({ 'rating.overall': -1, publishedAt: -1 });
reviewSchema.index({ status: 1, 'moderation.status': 1 });
reviewSchema.index({ content: 'text', title: 'text' });
reviewSchema.index({ createdAt: -1 });

// Virtual for average detailed rating
reviewSchema.virtual('averageDetailedRating').get(function() {
  const detailedRatings = [
    this.rating.productQuality,
    this.rating.ownerCommunication,
    this.rating.deliveryExperience,
    this.rating.valueForMoney,
    this.rating.renterBehavior,
    this.rating.renterCommunication,
    this.rating.itemConditionReturn,
    this.rating.punctuality,
    this.rating.professionalism,
    this.rating.itemHandling
  ].filter(rating => rating !== undefined);
  
  if (detailedRatings.length === 0) return this.rating.overall;
  
  const sum = detailedRatings.reduce((total, rating) => total + rating, 0);
  return Math.round((sum / detailedRatings.length) * 10) / 10;
});

// Virtual for helpfulness ratio
reviewSchema.virtual('helpfulnessRatio').get(function() {
  const totalVotes = this.metrics.helpfulCount + this.metrics.unhelpfulCount;
  if (totalVotes === 0) return 0;
  return Math.round((this.metrics.helpfulCount / totalVotes) * 100);
});

// Method to check if review is published
reviewSchema.methods.isPublished = function() {
  return this.status === 'PUBLISHED' && this.moderation.status === 'APPROVED';
};

// Method to check if user can edit review
reviewSchema.methods.canEdit = function(userId) {
  return this.reviewer.toString() === userId.toString() && 
         ['DRAFT', 'SUBMITTED'].includes(this.status);
};

// Method to check if review can be deleted
reviewSchema.methods.canDelete = function(userId, userRole) {
  return this.reviewer.toString() === userId.toString() || 
         ['ADMIN', 'MODERATOR'].includes(userRole);
};

// Method to add helpful vote
reviewSchema.methods.addHelpfulVote = function(userId, isHelpful) {
  // Remove existing vote from same user
  this.helpfulVotes = this.helpfulVotes.filter(
    vote => vote.user.toString() !== userId.toString()
  );
  
  // Add new vote
  this.helpfulVotes.push({
    user: userId,
    isHelpful: isHelpful,
    votedAt: new Date()
  });
  
  // Update metrics
  this.metrics.helpfulCount = this.helpfulVotes.filter(vote => vote.isHelpful).length;
  this.metrics.unhelpfulCount = this.helpfulVotes.filter(vote => !vote.isHelpful).length;
  
  return this.save();
};

// Static method to generate review ID
reviewSchema.statics.generateReviewId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `REV${year}${month}${day}${random}`;
};

// Static method to calculate average rating for a product
reviewSchema.statics.calculateProductRating = function(productId) {
  return this.aggregate([
    {
      $match: {
        product: productId,
        status: 'PUBLISHED',
        'moderation.status': 'APPROVED'
      }
    },
    {
      $group: {
        _id: null,
        averageRating: { $avg: '$rating.overall' },
        totalReviews: { $sum: 1 },
        ratingBreakdown: {
          $push: '$rating.overall'
        }
      }
    }
  ]);
};

// Pre-save middleware
reviewSchema.pre('save', function(next) {
  // Generate review ID for new reviews
  if (this.isNew && !this.reviewId) {
    this.reviewId = this.constructor.generateReviewId();
  }
  
  // Set submission timestamp
  if (this.status === 'SUBMITTED' && !this.submittedAt) {
    this.submittedAt = new Date();
  }
  
  // Set publication timestamp
  if (this.status === 'PUBLISHED' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  
  // Track edits
  if (this.isModified('content') || this.isModified('title') || this.isModified('rating')) {
    this.lastEditedAt = new Date();
  }
  
  next();
});

// Post-save middleware to update product rating
reviewSchema.post('save', async function() {
  if (this.status === 'PUBLISHED' && this.moderation.status === 'APPROVED') {
    const Product = mongoose.model('Product');
    
    // Calculate new average rating for the product
    const ratingData = await this.constructor.calculateProductRating(this.product);
    
    if (ratingData.length > 0) {
      const { averageRating, totalReviews } = ratingData[0];
      
      await Product.findByIdAndUpdate(this.product, {
        'metrics.averageRating': Math.round(averageRating * 10) / 10,
        'metrics.reviewCount': totalReviews
      });
    }
  }
});

module.exports = mongoose.model('Review', reviewSchema);
