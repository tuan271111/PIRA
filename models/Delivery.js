const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
  // Delivery Identification
  deliveryId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  trackingNumber: {
    type: String,
    unique: true,
    sparse: true
  },
  
  // Related Order
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  
  // Delivery Type
  type: {
    type: String,
    enum: ['PICKUP', 'RETURN', 'ROUND_TRIP'],
    required: true
  },
  
  // Delivery Parties
  shipper: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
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
  
  // Address Information
  pickup: {
    address: {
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
      }
    },
    contactPerson: String,
    contactPhone: String,
    alternatePhone: String,
    accessInstructions: String,
    specialNotes: String,
    buildingInfo: {
      hasElevator: Boolean,
      floorNumber: Number,
      apartmentNumber: String,
      buildingCode: String
    }
  },
  
  delivery: {
    address: {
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
      }
    },
    contactPerson: String,
    contactPhone: String,
    alternatePhone: String,
    accessInstructions: String,
    specialNotes: String,
    buildingInfo: {
      hasElevator: Boolean,
      floorNumber: Number,
      apartmentNumber: String,
      buildingCode: String
    }
  },
  
  // Scheduling
  schedule: {
    preferredDate: {
      type: Date,
      required: true
    },
    preferredTimeSlot: {
      start: {
        type: String,
        required: true // Format: "HH:mm"
      },
      end: {
        type: String,
        required: true // Format: "HH:mm"
      }
    },
    actualPickupTime: Date,
    actualDeliveryTime: Date,
    estimatedDuration: Number, // minutes
    actualDuration: Number     // minutes
  },
  
  // Delivery Status & Workflow
  status: {
    type: String,
    enum: [
      'PENDING_ASSIGNMENT',  // Waiting for shipper assignment
      'ASSIGNED',           // Shipper assigned
      'ACCEPTED',           // Shipper accepted the delivery
      'EN_ROUTE_PICKUP',    // Shipper heading to pickup location
      'ARRIVED_PICKUP',     // Shipper arrived at pickup location
      'PICKED_UP',          // Item picked up from owner
      'IN_TRANSIT',         // Item in transit to renter
      'ARRIVED_DELIVERY',   // Shipper arrived at delivery location
      'DELIVERED',          // Item delivered to renter
      'COMPLETED',          // Delivery completed successfully
      'FAILED',            // Delivery failed
      'CANCELLED',         // Delivery cancelled
      'RETURNED'           // Item returned to owner
    ],
    default: 'PENDING_ASSIGNMENT'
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
    location: {
      type: {
        type: String,
        enum: ['Point']
      },
      coordinates: [Number] // [longitude, latitude]
    },
    notes: String,
    photo: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  
  // Real-time Tracking
  tracking: {
    isActive: {
      type: Boolean,
      default: false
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
      address: String,
      lastUpdated: Date
    },
    route: [{
      location: {
        type: {
          type: String,
          enum: ['Point']
        },
        coordinates: [Number]
      },
      timestamp: {
        type: Date,
        default: Date.now
      },
      speed: Number, // km/h
      heading: Number // degrees
    }],
    estimatedArrival: {
      pickup: Date,
      delivery: Date
    },
    actualDistance: Number, // km
    estimatedDistance: Number // km
  },
  
  // Vehicle & Shipper Details
  vehicle: {
    type: {
      type: String,
      enum: ['MOTORBIKE', 'CAR', 'TRUCK'],
      required: true
    },
    licensePlate: String,
    brand: String,
    model: String,
    color: String,
    capacity: {
      weight: Number, // kg
      volume: Number  // liters
    }
  },
  
  // Pricing & Payment
  pricing: {
    baseFee: {
      type: Number,
      required: true,
      min: 0
    },
    distanceFee: {
      type: Number,
      default: 0,
      min: 0
    },
    timeFee: {
      type: Number,
      default: 0,
      min: 0
    },
    surcharges: [{
      type: {
        type: String,
        enum: ['PEAK_HOUR', 'WEATHER', 'FRAGILE_ITEM', 'HEAVY_ITEM', 'URGENT', 'OTHER']
      },
      amount: {
        type: Number,
        min: 0
      },
      description: String
    }],
    discount: {
      type: Number,
      default: 0,
      min: 0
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
  
  // Package Information
  package: {
    weight: Number, // kg
    dimensions: {
      length: Number, // cm
      width: Number,  // cm
      height: Number  // cm
    },
    fragile: {
      type: Boolean,
      default: false
    },
    valuable: {
      type: Boolean,
      default: false
    },
    specialHandling: [String], // e.g., ['UPRIGHT_ONLY', 'TEMPERATURE_SENSITIVE']
    insuranceValue: {
      type: Number,
      default: 0
    },
    description: String,
    photos: [{
      url: String,
      caption: String,
      takenAt: {
        type: Date,
        default: Date.now
      },
      location: {
        type: {
          type: String,
          enum: ['Point']
        },
        coordinates: [Number]
      }
    }]
  },
  
  // Verification & Security
  verification: {
    pickupOTP: String,
    deliveryOTP: String,
    qrCode: String,
    pickupSignature: {
      signature: String, // Base64 encoded signature
      signedBy: String,
      signedAt: Date
    },
    deliverySignature: {
      signature: String, // Base64 encoded signature
      signedBy: String,
      signedAt: Date
    },
    idVerification: {
      required: {
        type: Boolean,
        default: false
      },
      pickupIdPhoto: String,
      deliveryIdPhoto: String,
      verified: {
        type: Boolean,
        default: false
      }
    }
  },
  
  // Communication & Updates
  communications: [{
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    to: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    message: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['MESSAGE', 'STATUS_UPDATE', 'DELAY_NOTIFICATION', 'ARRIVAL_NOTIFICATION'],
      default: 'MESSAGE'
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    isRead: {
      type: Boolean,
      default: false
    }
  }],
  
  // Quality Assurance
  qualityCheck: {
    pickup: {
      completed: {
        type: Boolean,
        default: false
      },
      condition: {
        type: String,
        enum: ['EXCELLENT', 'GOOD', 'FAIR', 'POOR', 'DAMAGED']
      },
      photos: [String],
      notes: String,
      checkedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      checkedAt: Date
    },
    delivery: {
      completed: {
        type: Boolean,
        default: false
      },
      condition: {
        type: String,
        enum: ['EXCELLENT', 'GOOD', 'FAIR', 'POOR', 'DAMAGED']
      },
      photos: [String],
      notes: String,
      checkedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      checkedAt: Date
    }
  },
  
  // Performance Metrics
  metrics: {
    onTimePickup: {
      type: Boolean,
      default: null
    },
    onTimeDelivery: {
      type: Boolean,
      default: null
    },
    customerSatisfaction: {
      rating: {
        type: Number,
        min: 1,
        max: 5
      },
      feedback: String,
      ratedAt: Date
    },
    shipperPerformance: {
      rating: {
        type: Number,
        min: 1,
        max: 5
      },
      feedback: String,
      ratedAt: Date
    }
  },
  
  // Issues & Problems
  issues: [{
    type: {
      type: String,
      enum: [
        'DELIVERY_DELAY',
        'WRONG_ADDRESS',
        'RECIPIENT_UNAVAILABLE',
        'PACKAGE_DAMAGED',
        'SHIPPER_NO_SHOW',
        'TRAFFIC_ISSUE',
        'WEATHER_DELAY',
        'VEHICLE_BREAKDOWN',
        'OTHER'
      ],
      required: true
    },
    description: {
      type: String,
      required: true
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    reportedAt: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['REPORTED', 'ACKNOWLEDGED', 'RESOLVED'],
      default: 'REPORTED'
    },
    resolution: String,
    resolvedAt: Date,
    photos: [String]
  }],
  
  // Cancellation Information
  cancellation: {
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    cancelledAt: Date,
    reason: String,
    compensationAmount: Number
  },
  
  // Timestamps & Metadata
  assignedAt: Date,
  acceptedAt: Date,
  completedAt: Date,
  
  // Soft Delete
  deletedAt: Date
}, {
  timestamps: true,
  collection: 'deliveries'
});

// Indexes
deliverySchema.index({ deliveryId: 1 }, { unique: true });
deliverySchema.index({ trackingNumber: 1 }, { unique: true, sparse: true });
deliverySchema.index({ order: 1 });
deliverySchema.index({ shipper: 1, status: 1 });
deliverySchema.index({ status: 1, 'schedule.preferredDate': 1 });
deliverySchema.index({ 'pickup.address.coordinates': '2dsphere' });
deliverySchema.index({ 'delivery.address.coordinates': '2dsphere' });
deliverySchema.index({ 'tracking.currentLocation': '2dsphere' });
deliverySchema.index({ createdAt: -1 });

// Virtual for total distance
deliverySchema.virtual('totalDistance').get(function() {
  if (this.pickup.address.coordinates && this.delivery.address.coordinates) {
    const R = 6371; // Earth's radius in km
    const dLat = (this.delivery.address.coordinates[1] - this.pickup.address.coordinates[1]) * Math.PI / 180;
    const dLon = (this.delivery.address.coordinates[0] - this.pickup.address.coordinates[0]) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(this.pickup.address.coordinates[1] * Math.PI / 180) * 
              Math.cos(this.delivery.address.coordinates[1] * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return Math.round(R * c * 100) / 100; // Round to 2 decimal places
  }
  return 0;
});

// Virtual for delivery duration
deliverySchema.virtual('deliveryDuration').get(function() {
  if (this.schedule.actualPickupTime && this.schedule.actualDeliveryTime) {
    return Math.floor((this.schedule.actualDeliveryTime - this.schedule.actualPickupTime) / (1000 * 60)); // minutes
  }
  return null;
});

// Method to check if delivery is in progress
deliverySchema.methods.isInProgress = function() {
  return ['ACCEPTED', 'EN_ROUTE_PICKUP', 'ARRIVED_PICKUP', 'PICKED_UP', 'IN_TRANSIT', 'ARRIVED_DELIVERY'].includes(this.status);
};

// Method to check if delivery is completed
deliverySchema.methods.isCompleted = function() {
  return ['DELIVERED', 'COMPLETED'].includes(this.status);
};

// Method to update current location
deliverySchema.methods.updateLocation = function(coordinates, address) {
  this.tracking.currentLocation = {
    type: 'Point',
    coordinates: coordinates,
    address: address,
    lastUpdated: new Date()
  };
  
  // Add to route history
  this.tracking.route.push({
    location: {
      type: 'Point',
      coordinates: coordinates
    },
    timestamp: new Date()
  });
  
  return this.save();
};

// Method to calculate estimated arrival time
deliverySchema.methods.calculateETA = function(averageSpeed = 30) {
  if (!this.tracking.currentLocation || !this.delivery.address.coordinates) {
    return null;
  }
  
  const distance = this.calculateDistanceToDestination();
  const timeInHours = distance / averageSpeed;
  const eta = new Date(Date.now() + (timeInHours * 60 * 60 * 1000));
  
  this.tracking.estimatedArrival.delivery = eta;
  return eta;
};

// Method to calculate distance to destination
deliverySchema.methods.calculateDistanceToDestination = function() {
  if (!this.tracking.currentLocation || !this.delivery.address.coordinates) {
    return 0;
  }
  
  const R = 6371; // Earth's radius in km
  const dLat = (this.delivery.address.coordinates[1] - this.tracking.currentLocation.coordinates[1]) * Math.PI / 180;
  const dLon = (this.delivery.address.coordinates[0] - this.tracking.currentLocation.coordinates[0]) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(this.tracking.currentLocation.coordinates[1] * Math.PI / 180) * 
            Math.cos(this.delivery.address.coordinates[1] * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return Math.round(R * c * 100) / 100;
};

// Static method to generate delivery ID
deliverySchema.statics.generateDeliveryId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `DEL${year}${month}${day}${random}`;
};

// Static method to find available shippers
deliverySchema.statics.findAvailableShippers = function(pickupCoordinates, radius = 10) {
  const User = mongoose.model('User');
  
  return User.find({
    userType: 'SHIPPER',
    status: 'ACTIVE',
    'shipperProfile.isAvailable': true,
    'shipperProfile.currentLocation': {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: pickupCoordinates
        },
        $maxDistance: radius * 1000 // Convert km to meters
      }
    }
  }).sort({
    'shipperProfile.deliveryMetrics.rating': -1,
    'shipperProfile.deliveryMetrics.onTimeRate': -1
  });
};

// Pre-save middleware
deliverySchema.pre('save', function(next) {
  // Generate delivery ID for new deliveries
  if (this.isNew && !this.deliveryId) {
    this.deliveryId = this.constructor.generateDeliveryId();
  }
  
  // Generate tracking number if not exists
  if (this.isNew && !this.trackingNumber) {
    this.trackingNumber = `TRK${Date.now().toString(36).toUpperCase()}`;
  }
  
  // Track status changes
  if (this.isModified('status') && !this.isNew) {
    this.statusHistory.push({
      status: this.status,
      timestamp: new Date(),
      notes: 'Status updated'
    });
  }
  
  // Set assignment timestamp
  if (this.status === 'ASSIGNED' && !this.assignedAt) {
    this.assignedAt = new Date();
  }
  
  // Set acceptance timestamp
  if (this.status === 'ACCEPTED' && !this.acceptedAt) {
    this.acceptedAt = new Date();
  }
  
  // Set completion timestamp
  if (['COMPLETED', 'DELIVERED'].includes(this.status) && !this.completedAt) {
    this.completedAt = new Date();
  }
  
  // Calculate total pricing
  if (this.isModified('pricing')) {
    let total = this.pricing.baseFee + this.pricing.distanceFee + this.pricing.timeFee;
    
    if (this.pricing.surcharges) {
      total += this.pricing.surcharges.reduce((sum, surcharge) => sum + surcharge.amount, 0);
    }
    
    total -= this.pricing.discount;
    this.pricing.total = Math.max(total, 0);
  }
  
  next();
});

module.exports = mongoose.model('Delivery', deliverySchema);
