const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  // Order Parties
  renter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Product Information
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  
  // Rental Period
  rental: {
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    duration: {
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
    actualStartDate: Date,
    actualEndDate: Date,
    isExtended: {
      type: Boolean,
      default: false
    },
    extensions: [{
      requestedAt: {
        type: Date,
        required: true
      },
      newEndDate: {
        type: Date,
        required: true
      },
      additionalCost: {
        type: Number,
        required: true,
        min: 0
      },
      status: {
        type: String,
        enum: ['PENDING', 'APPROVED', 'REJECTED'],
        default: 'PENDING'
      },
      approvedAt: Date,
      rejectedAt: Date,
      reason: String
    }]
  },
  
  // Pricing Breakdown
  pricing: {
    rentalRate: {
      type: Number,
      required: true,
      min: 0
    },
    ratePeriod: {
      type: String,
      enum: ['HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY'],
      required: true
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0
    },
    deposit: {
      type: Number,
      required: true,
      min: 0
    },
    deliveryFee: {
      type: Number,
      default: 0,
      min: 0
    },
    serviceFee: {
      type: Number,
      default: 0,
      min: 0
    },
    tax: {
      type: Number,
      default: 0,
      min: 0
    },
    discount: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      type: {
        type: String,
        enum: ['PERCENTAGE', 'FIXED', 'VOUCHER']
      },
      code: String,
      description: String
    },
    total: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'VND'
    }
  },
  
  // Delivery Information
  delivery: {
    method: {
      type: String,
      enum: ['PICKUP', 'DELIVERY', 'MEETING_POINT'],
      required: true
    },
    pickupAddress: {
      streetAddress: String,
      ward: String,
      district: String,
      city: String,
      province: String,
      country: {
        type: String,
        default: 'VN'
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
      contactPerson: String,
      contactPhone: String,
      notes: String
    },
    returnAddress: {
      streetAddress: String,
      ward: String,
      district: String,
      city: String,
      province: String,
      country: {
        type: String,
        default: 'VN'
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
      contactPerson: String,
      contactPhone: String,
      notes: String
    },
    scheduledPickupTime: Date,
    scheduledReturnTime: Date,
    actualPickupTime: Date,
    actualReturnTime: Date,
    shipper: {
      pickup: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      return: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    },
    specialInstructions: String
  },
  
  // Order Status & Workflow
  status: {
    type: String,
    enum: [
      'PENDING',        // Awaiting owner approval
      'CONFIRMED',      // Owner approved, awaiting payment
      'PAID',          // Payment completed, ready for delivery
      'PICKED_UP',     // Item picked up by renter
      'ACTIVE',        // Currently being rented
      'RETURNED',      // Item returned by renter
      'COMPLETED',     // Order completed successfully
      'CANCELLED',     // Order cancelled
      'DISPUTED',      // Order in dispute
      'REFUNDED'       // Order refunded
    ],
    default: 'PENDING'
  },
  
  statusHistory: [{
    status: {
      type: String,
      required: true
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: String,
    notes: String
  }],
  
  // Payment Information
  payment: {
    method: {
      type: String,
      enum: ['WALLET', 'BANK_TRANSFER', 'CREDIT_CARD', 'COD'],
      required: true
    },
    status: {
      type: String,
      enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED', 'PARTIAL_REFUND'],
      default: 'PENDING'
    },
    paidAt: Date,
    paymentReference: String,
    transactionId: String,
    depositStatus: {
      type: String,
      enum: ['HELD', 'RETURNED', 'FORFEITED', 'PARTIAL_RETURN'],
      default: 'HELD'
    },
    depositReturnedAt: Date,
    depositReturnAmount: Number,
    refunds: [{
      amount: {
        type: Number,
        required: true,
        min: 0
      },
      reason: String,
      processedAt: {
        type: Date,
        default: Date.now
      },
      refundReference: String
    }]
  },
  
  // Quality Assurance & Condition Reports
  qualityAssurance: {
    preRentalCheck: {
      completed: {
        type: Boolean,
        default: false
      },
      completedAt: Date,
      completedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      condition: {
        type: String,
        enum: ['EXCELLENT', 'GOOD', 'FAIR', 'POOR', 'DAMAGED']
      },
      photos: [String],
      notes: String,
      issues: [String]
    },
    postRentalCheck: {
      completed: {
        type: Boolean,
        default: false
      },
      completedAt: Date,
      completedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      condition: {
        type: String,
        enum: ['EXCELLENT', 'GOOD', 'FAIR', 'POOR', 'DAMAGED']
      },
      photos: [String],
      notes: String,
      issues: [String],
      damageAssessment: {
        hasDamage: {
          type: Boolean,
          default: false
        },
        damageDescription: String,
        estimatedRepairCost: Number,
        responsibleParty: {
          type: String,
          enum: ['RENTER', 'OWNER', 'NORMAL_WEAR', 'UNDETERMINED']
        }
      }
    }
  },
  
  // Digital Security
  security: {
    qrCodeVerification: {
      pickupQR: String,
      returnQR: String,
      verifiedAt: Date
    },
    digitalSignature: {
      renterSigned: {
        type: Boolean,
        default: false
      },
      ownerSigned: {
        type: Boolean,
        default: false
      },
      signedAt: Date,
      contractHash: String
    }
  },
  
  // Communication & Updates
  communications: [{
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    message: {
      type: String,
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    isRead: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      enum: ['MESSAGE', 'SYSTEM_UPDATE', 'STATUS_CHANGE', 'REMINDER'],
      default: 'MESSAGE'
    }
  }],
  
  // Reviews & Ratings
  reviews: {
    renterReview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Review'
    },
    ownerReview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Review'
    }
  },
  
  // Cancellation Information
  cancellation: {
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    cancelledAt: Date,
    reason: String,
    refundAmount: Number,
    penaltyAmount: Number
  },
  
  // Timestamps & Metadata
  confirmedAt: Date,
  completedAt: Date,
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  collection: 'orders'
});

// Indexes
orderSchema.index({ orderNumber: 1 }, { unique: true });
orderSchema.index({ renter: 1, status: 1 });
orderSchema.index({ owner: 1, status: 1 });
orderSchema.index({ product: 1, status: 1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ 'rental.startDate': 1, 'rental.endDate': 1 });
orderSchema.index({ 'payment.status': 1 });
orderSchema.index({ createdAt: -1 });

// Virtual for rental duration in days
orderSchema.virtual('rentalDurationDays').get(function() {
  return Math.ceil((this.rental.endDate - this.rental.startDate) / (1000 * 60 * 60 * 24));
});

// Virtual for order age
orderSchema.virtual('orderAge').get(function() {
  return Math.floor((new Date() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Method to check if order can be cancelled
orderSchema.methods.canBeCancelled = function() {
  return ['PENDING', 'CONFIRMED', 'PAID'].includes(this.status);
};

// Method to check if order is active
orderSchema.methods.isActive = function() {
  return ['PICKED_UP', 'ACTIVE'].includes(this.status);
};

// Method to calculate refund amount
orderSchema.methods.calculateRefund = function(cancellationReason) {
  let refundPercentage = 0;
  
  const hoursUntilRental = (this.rental.startDate - new Date()) / (1000 * 60 * 60);
  
  if (hoursUntilRental > 24) {
    refundPercentage = 100; // Full refund if cancelled 24+ hours before
  } else if (hoursUntilRental > 2) {
    refundPercentage = 50;  // 50% refund if cancelled 2-24 hours before
  } else {
    refundPercentage = 0;   // No refund if cancelled less than 2 hours before
  }
  
  return (this.pricing.subtotal * refundPercentage) / 100;
};

// Static method to generate order number
orderSchema.statics.generateOrderNumber = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `PIRA${year}${month}${day}${random}`;
};

// Pre-save middleware to generate order number and update status history
orderSchema.pre('save', function(next) {
  // Generate order number for new orders
  if (this.isNew && !this.orderNumber) {
    this.orderNumber = this.constructor.generateOrderNumber();
  }
  
  // Track status changes
  if (this.isModified('status') && !this.isNew) {
    this.statusHistory.push({
      status: this.status,
      timestamp: new Date(),
      changedBy: this.lastUpdatedBy,
      reason: 'Status updated'
    });
  }
  
  // Set confirmation timestamp
  if (this.status === 'CONFIRMED' && !this.confirmedAt) {
    this.confirmedAt = new Date();
  }
  
  // Set completion timestamp
  if (this.status === 'COMPLETED' && !this.completedAt) {
    this.completedAt = new Date();
  }
  
  next();
});

module.exports = mongoose.model('Order', orderSchema);
