const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  
  // User Role & Status
  userType: {
    type: String,
    enum: ['RENTER', 'OWNER', 'ADMIN', 'SHIPPER'],
    required: true
  },
  status: {
    type: String,
    enum: ['PENDING', 'ACTIVE', 'SUSPENDED', 'BANNED'],
    default: 'PENDING'
  },
  
  // Basic Info
  profile: {
    firstName: {
      type: String,
      required: true,
      trim: true
    },
    lastName: {
      type: String,
      required: true,
      trim: true
    },
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['MALE', 'FEMALE', 'OTHER']
    },
    avatar: String,
    bio: String,
    languages: [String], // ['vi', 'en']
    occupation: String
  },
  
  // Identity Verification
  identity: {
    cccdNumber: {
      type: String,
      unique: true,
      sparse: true
    },
    cccdFrontImage: String,
    cccdBackImage: String,
    selfieWithCccd: String,
    fullNameOnCccd: String,
    dateOfBirthOnCccd: Date,
    addressOnCccd: String,
    isVerified: {
      type: Boolean,
      default: false
    },
    verifiedAt: Date,
    verificationScore: {
      type: Number,
      min: 0,
      max: 100
    }
  },
  
  // Contact & Address
  addresses: [{
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      default: () => new mongoose.Types.ObjectId()
    },
    type: {
      type: String,
      enum: ['HOME', 'BUSINESS', 'OTHER'],
      required: true
    },
    isDefault: {
      type: Boolean,
      default: false
    },
    recipientName: {
      type: String,
      required: true
    },
    recipientPhone: {
      type: String,
      required: true
    },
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
    },
    location: {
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
    deliveryNotes: String
  }],
  
  // Emergency Contact
  emergencyContact: {
    name: String,
    phone: String,
    relationship: String
  },
  
  // Financial Info
  bankAccounts: [{
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      default: () => new mongoose.Types.ObjectId()
    },
    accountHolderName: {
      type: String,
      required: true
    },
    bankName: {
      type: String,
      required: true
    },
    bankCode: {
      type: String,
      required: true
    },
    accountNumber: {
      type: String,
      required: true
    },
    swiftCode: String,
    isDefault: {
      type: Boolean,
      default: false
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    verifiedAt: Date
  }],
  
  wallet: {
    balance: {
      type: Number,
      default: 0,
      min: 0
    },
    frozenBalance: {
      type: Number,
      default: 0,
      min: 0
    },
    totalEarned: {
      type: Number,
      default: 0
    },
    totalSpent: {
      type: Number,
      default: 0
    },
    currency: {
      type: String,
      default: 'VND'
    }
  },
  
  // Verification Status
  verification: {
    emailVerified: {
      type: Boolean,
      default: false
    },
    phoneVerified: {
      type: Boolean,
      default: false
    },
    identityVerified: {
      type: Boolean,
      default: false
    },
    bankVerified: {
      type: Boolean,
      default: false
    }
  },
  
  // User Metrics
  metrics: {
    creditScore: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },
    totalOrders: {
      type: Number,
      default: 0
    },
    completedOrders: {
      type: Number,
      default: 0
    },
    cancelledOrders: {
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
    }
  },
  
  // Shipper Specific (only for shipper users)
  shipperProfile: {
    employeeCode: {
      type: String,
      unique: true,
      sparse: true
    },
    licenseNumber: String,
    vehicleType: {
      type: String,
      enum: ['MOTORBIKE', 'CAR', 'TRUCK']
    },
    vehiclePlate: String,
    serviceAreas: [String],
    isAvailable: {
      type: Boolean,
      default: true
    },
    currentLocation: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        index: '2dsphere'
      },
      lastUpdate: Date
    },
    deliveryMetrics: {
      totalDeliveries: {
        type: Number,
        default: 0
      },
      successfulDeliveries: {
        type: Number,
        default: 0
      },
      rating: {
        type: Number,
        default: 5,
        min: 0,
        max: 5
      },
      onTimeRate: {
        type: Number,
        default: 100,
        min: 0,
        max: 100
      }
    }
  },
  
  // Preferences & Settings
  settings: {
    language: {
      type: String,
      default: 'vi'
    },
    timezone: {
      type: String,
      default: 'Asia/Ho_Chi_Minh'
    },
    currency: {
      type: String,
      default: 'VND'
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      sms: {
        type: Boolean,
        default: true
      },
      push: {
        type: Boolean,
        default: true
      },
      marketing: {
        type: Boolean,
        default: false
      },
      quietHours: {
        start: {
          type: String,
          default: '22:00'
        },
        end: {
          type: String,
          default: '07:00'
        }
      }
    }
  },
  
  // Timestamps & Metadata
  registrationIp: String,
  lastLoginAt: Date,
  deletedAt: Date // soft delete
}, {
  timestamps: true, // adds createdAt and updatedAt
  collection: 'users'
});

// Indexes
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ phone: 1 }, { unique: true });
userSchema.index({ 'identity.cccdNumber': 1 }, { unique: true, sparse: true });
userSchema.index({ userType: 1, status: 1 });
userSchema.index({ 'addresses.location': '2dsphere' });
userSchema.index({ 'shipperProfile.currentLocation': '2dsphere' });
userSchema.index({ createdAt: -1 });

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return `${this.profile.firstName} ${this.profile.lastName}`;
});

// Method to check if user is verified
userSchema.methods.isFullyVerified = function() {
  return this.verification.emailVerified && 
         this.verification.phoneVerified && 
         this.verification.identityVerified;
};

// Method to get default address
userSchema.methods.getDefaultAddress = function() {
  return this.addresses.find(addr => addr.isDefault) || this.addresses[0];
};

// Method to calculate success rate for shippers
userSchema.methods.getSuccessRate = function() {
  if (this.userType !== 'SHIPPER' || !this.shipperProfile.totalDeliveries) {
    return 0;
  }
  return (this.shipperProfile.successfulDeliveries / this.shipperProfile.totalDeliveries) * 100;
};

// Pre-save middleware to ensure only one default address
userSchema.pre('save', function(next) {
  if (this.isModified('addresses')) {
    const defaultAddresses = this.addresses.filter(addr => addr.isDefault);
    if (defaultAddresses.length > 1) {
      // Keep only the first default address
      this.addresses.forEach((addr, index) => {
        if (index > 0 && addr.isDefault) {
          addr.isDefault = false;
        }
      });
    }
  }
  next();
});

module.exports = mongoose.model('User', userSchema);
