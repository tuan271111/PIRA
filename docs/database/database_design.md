# DATABASE DESIGN - PERSONAL ITEM RENTAL APPLICATION
*Technology Stack: MongoDB, Node.js, React*

## 1. DATABASE OVERVIEW

### Database Type: MongoDB (NoSQL)
- **Database Name**: `pira_db`
- **Architecture**: Document-based with embedded and referenced relationships
- **Indexing**: Compound indexes for optimal query performance
- **Replication**: Primary-secondary replica set for high availability

### Core Collections
- **users** - User accounts (Renter, Owner, Admin, Shipper)
- **products** - Items available for rent
- **categories** - Product categorization
- **orders** - Rental transactions and status
- **payments** - Financial transactions
- **reviews** - Ratings and feedback
- **notifications** - System communications
- **deliveries** - Shipping and logistics
- **disputes** - Conflict resolution
- **system_configs** - Application settings

## 2. MONGODB COLLECTION SCHEMAS

### 2.1 Users Collection

```javascript
// Collection: users
{
  _id: ObjectId,
  email: String, // unique, required
  phone: String, // unique, required
  passwordHash: String, // bcrypt hashed
  
  // User Role & Status
  userType: String, // enum: ['RENTER', 'OWNER', 'ADMIN', 'SHIPPER']
  status: String, // enum: ['PENDING', 'ACTIVE', 'SUSPENDED', 'BANNED']
  
  // Basic Info
  profile: {
    firstName: String,
    lastName: String,
    dateOfBirth: Date,
    gender: String, // enum: ['MALE', 'FEMALE', 'OTHER']
    avatar: String, // URL
    bio: String,
    languages: [String], // ['vi', 'en']
    occupation: String
  },
  
  // Identity Verification
  identity: {
    cccdNumber: String, // unique
    cccdFrontImage: String, // URL
    cccdBackImage: String, // URL
    selfieWithCccd: String, // URL
    fullNameOnCccd: String,
    dateOfBirthOnCccd: Date,
    addressOnCccd: String,
    isVerified: Boolean,
    verifiedAt: Date,
    verificationScore: Number // 0-100
  },
  
  // Contact & Address
  addresses: [{
    _id: ObjectId,
    type: String, // enum: ['HOME', 'BUSINESS', 'OTHER']
    isDefault: Boolean,
    recipientName: String,
    recipientPhone: String,
    streetAddress: String,
    ward: String,
    district: String,
    city: String,
    province: String,
    country: String, // default: 'VN'
    location: {
      type: "Point",
      coordinates: [Number, Number] // [longitude, latitude]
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
    _id: ObjectId,
    accountHolderName: String,
    bankName: String,
    bankCode: String,
    accountNumber: String,
    swiftCode: String,
    isDefault: Boolean,
    isVerified: Boolean,
    verifiedAt: Date
  }],
  
  wallet: {
    balance: Number, // default: 0
    frozenBalance: Number, // default: 0
    totalEarned: Number, // default: 0
    totalSpent: Number, // default: 0
    currency: String // default: 'VND'
  },
  
  // Verification Status
  verification: {
    emailVerified: Boolean,
    phoneVerified: Boolean,
    identityVerified: Boolean,
    bankVerified: Boolean
  },
  
  // User Metrics
  metrics: {
    creditScore: Number, // default: 100
    totalOrders: Number,
    completedOrders: Number,
    cancelledOrders: Number,
    averageRating: Number,
    reviewCount: Number
  },
  
  // Shipper Specific (only for shipper users)
  shipperProfile: {
    employeeCode: String,
    licenseNumber: String,
    vehicleType: String, // enum: ['MOTORBIKE', 'CAR', 'TRUCK']
    vehiclePlate: String,
    serviceAreas: [String], // districts/areas they serve
    isAvailable: Boolean,
    currentLocation: {
      type: "Point",
      coordinates: [Number, Number],
      lastUpdate: Date
    },
    deliveryMetrics: {
      totalDeliveries: Number,
      successfulDeliveries: Number,
      rating: Number,
      onTimeRate: Number
    }
  },
  
  // Preferences & Settings
  settings: {
    language: String, // default: 'vi'
    timezone: String, // default: 'Asia/Ho_Chi_Minh'
    currency: String, // default: 'VND'
    notifications: {
      email: Boolean,
      sms: Boolean,
      push: Boolean,
      marketing: Boolean,
      quietHours: {
        start: String, // "22:00"
        end: String    // "07:00"
      }
    }
  },
  
  // Timestamps & Metadata
  registrationIp: String,
  lastLoginAt: Date,
  createdAt: Date,
  updatedAt: Date,
  deletedAt: Date // soft delete
}

// Indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ phone: 1 }, { unique: true })
db.users.createIndex({ "identity.cccdNumber": 1 }, { unique: true, sparse: true })
db.users.createIndex({ userType: 1, status: 1 })
db.users.createIndex({ "addresses.location": "2dsphere" })
db.users.createIndex({ "shipperProfile.currentLocation": "2dsphere" })
db.users.createIndex({ createdAt: -1 })
```

### 2.2 Categories Collection

```javascript
// Collection: categories
{
  _id: ObjectId,
  name: String, // required
  slug: String, // unique, URL-friendly
  description: String,
  
  // Hierarchy
  parentId: ObjectId, // reference to parent category
  level: Number, // 0 for root, 1 for sub, etc.
  path: [ObjectId], // array of ancestor IDs
  
  // Display
  icon: String, // icon class or URL
  image: String, // category image URL
  color: String, // hex color code
  sortOrder: Number,
  
  // SEO
  seo: {
    title: String,
    description: String,
    keywords: [String]
  },
  
  // Status
  isActive: Boolean,
  
  // Metrics
  productCount: Number, // denormalized count
  
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.categories.createIndex({ slug: 1 }, { unique: true })
db.categories.createIndex({ parentId: 1 })
db.categories.createIndex({ isActive: 1, sortOrder: 1 })
db.categories.createIndex({ path: 1 })
```

### 2.3 Products Collection

```javascript
// Collection: products
{
  _id: ObjectId,
  ownerId: ObjectId, // reference to users collection
  
  // Basic Info
  title: String, // required
  slug: String, // unique, URL-friendly
  description: String, // detailed description
  shortDescription: String, // summary
  
  // Product Details
  brand: String,
  model: String,
  yearManufactured: Number,
  condition: {
    rating: Number, // 1-10 scale
    description: String,
    notes: String
  },
  estimatedValue: Number, // in VND
  
  // Inventory
  quantity: {
    total: Number, // total items available
    available: Number, // currently available
    reserved: Number // temporarily reserved
  },
  
  // Categorization
  categories: [ObjectId], // array of category IDs
  tags: [String], // searchable tags
  
  // Pricing
  pricing: {
    hourlyRate: Number,
    dailyRate: Number,
    weeklyRate: Number,
    monthlyRate: Number,
    depositAmount: Number, // required security deposit
    currency: String // default: 'VND'
  },
  
  // Rental Rules
  rules: {
    minimumRentalHours: Number, // default: 24
    maximumRentalDays: Number, // default: 30
    advanceBookingDays: Number, // how far in advance
    preparationTimeHours: Number, // time needed to prepare item
    ageRestriction: Number, // minimum age
    requiresInsurance: Boolean,
    termsAndConditions: String,
    cancellationPolicy: String
  },
  
  // Location & Delivery
  location: {
    pickupAddressId: ObjectId, // reference to user address
    deliveryAvailable: Boolean,
    deliveryRadius: Number, // in km
    deliveryFee: Number,
    pickupOnly: Boolean
  },
  
  // Media
  images: [{
    _id: ObjectId,
    url: String,
    altText: String,
    type: String, // enum: ['MAIN', 'GALLERY', 'DETAIL', 'DAMAGE']
    sortOrder: Number,
    isPrimary: Boolean
  }],
  
  videos: [{
    _id: ObjectId,
    url: String,
    title: String,
    description: String,
    thumbnail: String,
    duration: Number // in seconds
  }],
  
  // Attributes (flexible key-value pairs)
  attributes: [{
    name: String,
    value: String,
    type: String, // enum: ['TEXT', 'NUMBER', 'BOOLEAN', 'DATE']
    isFilterable: Boolean
  }],
  
  // Availability Calendar
  availability: {
    defaultAvailable: Boolean,
    blockedDates: [{
      startDate: Date,
      endDate: Date,
      reason: String,
      isRecurring: Boolean
    }],
    customRates: [{
      startDate: Date,
      endDate: Date,
      hourlyRate: Number,
      dailyRate: Number,
      reason: String // e.g., "peak season"
    }]
  },
  
  // Status & Moderation
  status: String, // enum: ['DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'INACTIVE', 'SUSPENDED', 'DELETED']
  moderationStatus: String, // enum: ['PENDING', 'APPROVED', 'REJECTED']
  rejectionReason: String,
  adminNotes: String,
  
  // Features
  isFeatured: Boolean,
  featuredUntil: Date,
  isVerified: Boolean, // verified by admin/AI
  
  // SEO
  seo: {
    title: String,
    description: String,
    keywords: [String]
  },
  
  // Metrics
  metrics: {
    viewCount: Number,
    wishlistCount: Number,
    rentalCount: Number,
    averageRating: Number,
    reviewCount: Number,
    revenueGenerated: Number
  },
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date,
  publishedAt: Date,
  deletedAt: Date // soft delete
}

// Indexes
db.products.createIndex({ ownerId: 1, status: 1 })
db.products.createIndex({ slug: 1 }, { unique: true })
db.products.createIndex({ status: 1, isFeatured: -1, createdAt: -1 })
db.products.createIndex({ categories: 1, status: 1 })
db.products.createIndex({ "location.pickupAddressId": "2dsphere" })
db.products.createIndex({ title: "text", description: "text", tags: "text" })
db.products.createIndex({ "pricing.dailyRate": 1 })
db.products.createIndex({ "metrics.averageRating": -1 })
```
### 2.4 Orders Collection

```javascript
// Collection: orders
{
  _id: ObjectId,
  orderNumber: String, // unique, e.g., "ORD-2025-001234"
  
  // Parties
  renterId: ObjectId, // reference to users
  ownerId: ObjectId, // reference to users
  
  // Order Items
  items: [{
    _id: ObjectId,
    productId: ObjectId,
    productSnapshot: { // snapshot at time of order
      title: String,
      images: [String],
      condition: String,
      estimatedValue: Number
    },
    quantity: Number,
    unitPricing: {
      hourlyRate: Number,
      dailyRate: Number,
      depositAmount: Number
    },
    lineTotal: Number,
    lineDeposit: Number
  }],
  
  // Rental Period
  rental: {
    startDate: Date,
    endDate: Date,
    actualReturnDate: Date,
    durationHours: Number,
    isExtended: Boolean,
    extensionRequests: [{
      requestedEndDate: Date,
      additionalFee: Number,
      status: String, // enum: ['PENDING', 'APPROVED', 'REJECTED']
      requestedAt: Date,
      respondedAt: Date
    }]
  },
  
  // Addresses
  addresses: {
    pickup: {
      addressId: ObjectId,
      fullAddress: String,
      coordinates: [Number, Number], // [lng, lat]
      contactName: String,
      contactPhone: String,
      notes: String
    },
    delivery: {
      addressId: ObjectId,
      fullAddress: String,
      coordinates: [Number, Number],
      contactName: String,
      contactPhone: String,
      notes: String
    }
  },
  
  // Financial Summary
  financial: {
    subtotal: Number, // rental fees
    depositTotal: Number,
    deliveryFee: Number,
    serviceFee: Number,
    lateFee: Number,
    damageFee: Number,
    extensionFee: Number,
    totalAmount: Number,
    currency: String,
    
    // Breakdown
    breakdown: {
      rentalFees: Number,
      deposits: Number,
      fees: Number,
      taxes: Number
    }
  },
  
  // Payment Information
  payment: {
    method: String, // enum: ['COD', 'VNPAY', 'MOMO', 'BANKING', 'WALLET']
    status: String, // enum: ['PENDING', 'PAID', 'PARTIALLY_PAID', 'REFUNDED', 'FAILED']
    depositStatus: String, // enum: ['PENDING', 'HELD', 'RELEASED', 'FORFEITED']
    paymentSchedule: String, // enum: ['PAY_NOW', 'PAY_ON_DELIVERY']
    transactions: [ObjectId] // references to payments collection
  },
  
  // Order Status & Workflow
  status: String, // enum: ['DRAFT', 'PENDING_OWNER_APPROVAL', 'APPROVED', 'PAYMENT_PENDING', 'PAYMENT_COMPLETED', 'PICKUP_SCHEDULED', 'PICKED_UP', 'DELIVERED', 'ACTIVE', 'RETURN_SCHEDULED', 'RETURN_PICKED_UP', 'RETURNED', 'COMPLETED', 'CANCELLED', 'DISPUTE', 'REFUNDED']
  
  statusHistory: [{
    status: String,
    changedBy: ObjectId,
    reason: String,
    notes: String,
    timestamp: Date
  }],
  
  // Special Conditions
  specialRequirements: {
    insuranceRequired: Boolean,
    insuranceFee: Number,
    ageVerificationRequired: Boolean,
    specialInstructions: String,
    handlingInstructions: String
  },
  
  // Cancellation
  cancellation: {
    canCancel: Boolean,
    cancelDeadline: Date,
    cancellationFee: Number,
    cancelledBy: ObjectId,
    cancelledAt: Date,
    reason: String,
    refundAmount: Number
  },
  
  // Contract & Legal
  contract: {
    agreementUrl: String,
    version: String,
    signedByRenter: Boolean,
    signedByOwner: Boolean,
    signedAt: Date,
    digitalSignatures: [{
      signedBy: ObjectId,
      signatureData: String, // base64 signature image
      ipAddress: String,
      timestamp: Date
    }]
  },
  
  // Delivery Information
  delivery: {
    shipperId: ObjectId,
    trackingNumber: String,
    pickupScheduled: Date,
    deliveryScheduled: Date,
    deliveryInstructions: String,
    proofOfDelivery: {
      photos: [String],
      signature: String,
      notes: String,
      timestamp: Date
    }
  },
  
  // Quality Control
  qualityCheck: {
    pickupPhotos: [String], // photos when picked up from owner
    deliveryPhotos: [String], // photos when delivered to renter
    returnPhotos: [String], // photos when returned
    conditionReports: [{
      stage: String, // enum: ['PICKUP', 'DELIVERY', 'RETURN']
      reportedBy: ObjectId,
      condition: String,
      damages: [String],
      photos: [String],
      notes: String,
      timestamp: Date
    }]
  },
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date,
  submittedAt: Date,
  approvedAt: Date,
  completedAt: Date,
  cancelledAt: Date
}

// Indexes
db.orders.createIndex({ orderNumber: 1 }, { unique: true })
db.orders.createIndex({ renterId: 1, status: 1, createdAt: -1 })
db.orders.createIndex({ ownerId: 1, status: 1, createdAt: -1 })
db.orders.createIndex({ status: 1, createdAt: -1 })
db.orders.createIndex({ "rental.startDate": 1, "rental.endDate": 1 })
db.orders.createIndex({ "delivery.shipperId": 1, status: 1 })
```

### 2.5 Deliveries Collection

```javascript
// Collection: deliveries
{
  _id: ObjectId,
  orderId: ObjectId, // reference to orders
  shipperId: ObjectId, // reference to users (shipper)
  
  type: String, // enum: ['PICKUP', 'DELIVERY', 'RETURN_PICKUP', 'RETURN_DELIVERY']
  
  // Route Information
  route: {
    from: {
      addressId: ObjectId,
      fullAddress: String,
      coordinates: [Number, Number], // [lng, lat]
      contactName: String,
      contactPhone: String
    },
    to: {
      addressId: ObjectId,
      fullAddress: String,
      coordinates: [Number, Number],
      contactName: String,
      contactPhone: String
    },
    distance: Number, // in km
    estimatedDuration: Number, // in minutes
    actualDuration: Number
  },
  
  // Scheduling
  schedule: {
    assignedAt: Date,
    scheduledDate: Date,
    timeWindow: String, // e.g., "09:00-12:00"
    confirmedTime: Date,
    actualPickupTime: Date,
    actualDeliveryTime: Date
  },
  
  // Status Tracking
  status: String, // enum: ['ASSIGNED', 'ACCEPTED', 'EN_ROUTE_PICKUP', 'ARRIVED_PICKUP', 'PICKED_UP', 'EN_ROUTE_DELIVERY', 'ARRIVED_DELIVERY', 'DELIVERED', 'FAILED', 'CANCELLED', 'RESCHEDULED']
  
  // Tracking
  tracking: {
    trackingNumber: String, // unique
    pickupOtp: String, // 6-digit OTP
    deliveryOtp: String,
    currentLocation: {
      type: "Point",
      coordinates: [Number, Number],
      lastUpdate: Date
    },
    route: [{
      coordinates: [Number, Number],
      timestamp: Date,
      accuracy: Number
    }]
  },
  
  // Items Being Delivered
  items: [{
    productId: ObjectId,
    productName: String,
    quantity: Number,
    condition: String,
    specialHandling: [String], // ['FRAGILE', 'HEAVY', 'TEMPERATURE_SENSITIVE']
    sealCode: String, // unique seal/QR code
    photos: {
      pickup: [String], // URLs to photos taken at pickup
      delivery: [String], // URLs to photos taken at delivery
      return: [String] // URLs to photos taken at return
    }
  }],
  
  // Documentation
  documents: {
    pickupReceipt: {
      signed: Boolean,
      signedBy: ObjectId,
      signature: String, // base64 image
      timestamp: Date,
      notes: String,
      photos: [String]
    },
    deliveryReceipt: {
      signed: Boolean,
      signedBy: ObjectId,
      signature: String,
      timestamp: Date,
      notes: String,
      photos: [String],
      conditionReport: String
    },
    contractDelivery: {
      contractUrl: String,
      signed: Boolean,
      signedAt: Date
    }
  },
  
  // Special Instructions
  instructions: {
    pickup: String,
    delivery: String,
    handling: String,
    contactInstructions: String
  },
  
  // Issues & Problems
  issues: [{
    type: String, // enum: ['DAMAGE', 'MISSING', 'DELAY', 'ACCESS_PROBLEM', 'OTHER']
    description: String,
    photos: [String],
    reportedBy: ObjectId,
    reportedAt: Date,
    resolution: String,
    resolvedAt: Date
  }],
  
  // Financial
  fees: {
    deliveryFee: Number,
    rushFee: Number, // for urgent deliveries
    extraDistanceFee: Number,
    waitingTimeFee: Number
  },
  
  // Performance Metrics
  metrics: {
    onTime: Boolean,
    customerSatisfaction: Number, // 1-5 rating
    efficiency: Number, // calculated score
    distance: Number,
    duration: Number
  },
  
  createdAt: Date,
  updatedAt: Date,
  completedAt: Date
}

// Indexes
db.deliveries.createIndex({ orderId: 1 })
db.deliveries.createIndex({ shipperId: 1, status: 1 })
db.deliveries.createIndex({ "tracking.trackingNumber": 1 }, { unique: true })
db.deliveries.createIndex({ "schedule.scheduledDate": 1, status: 1 })
db.deliveries.createIndex({ "tracking.currentLocation": "2dsphere" })
```

### 2.6 Payments Collection

```javascript
// Collection: payments
{
  _id: ObjectId,
  
  // Transaction Details
  transactionId: String, // unique, system-generated
  orderId: ObjectId, // reference to orders
  userId: ObjectId, // payer/payee
  
  // Payment Classification
  type: String, // enum: ['RENTAL_FEE', 'DEPOSIT', 'DELIVERY_FEE', 'SERVICE_FEE', 'LATE_FEE', 'DAMAGE_FEE', 'REFUND', 'WITHDRAWAL', 'TOP_UP', 'COMMISSION']
  direction: String, // enum: ['INCOMING', 'OUTGOING']
  
  // Amount Details
  amount: Number,
  currency: String, // default: 'VND'
  exchangeRate: Number, // if different currency
  
  // Payment Method
  method: String, // enum: ['VNPAY', 'MOMO', 'ZALOPAY', 'BANKING', 'WALLET', 'COD']
  methodDetails: {
    // For online payments
    gatewayTransactionId: String,
    gatewayName: String,
    gatewayResponse: Object, // full gateway response
    
    // For bank transfer
    bankAccount: {
      bankName: String,
      accountNumber: String,
      accountHolder: String
    },
    
    // For wallet
    walletType: String,
    walletTransactionId: String
  },
  
  // Status & Processing
  status: String, // enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED', 'REFUNDED', 'EXPIRED']
  
  processingDetails: {
    initiatedAt: Date,
    processedAt: Date,
    completedAt: Date,
    failedAt: Date,
    failureReason: String,
    retryCount: Number,
    nextRetryAt: Date
  },
  
  // Reference & Context
  reference: {
    type: String, // enum: ['ORDER', 'WITHDRAWAL', 'REFUND', 'TOP_UP', 'COMMISSION']
    id: ObjectId,
    description: String
  },
  
  // Parent-Child Relationship (for refunds)
  parentPaymentId: ObjectId,
  childPayments: [ObjectId], // for partial refunds
  
  // Metadata
  metadata: {
    description: String,
    notes: String,
    tags: [String],
    automaticPayment: Boolean,
    scheduledPayment: Boolean,
    ipAddress: String,
    userAgent: String
  },
  
  // Reconciliation
  reconciliation: {
    reconciled: Boolean,
    reconciledAt: Date,
    reconciledBy: ObjectId,
    bankStatementRef: String
  },
  
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.payments.createIndex({ transactionId: 1 }, { unique: true })
db.payments.createIndex({ orderId: 1 })
db.payments.createIndex({ userId: 1, createdAt: -1 })
db.payments.createIndex({ status: 1, createdAt: -1 })
db.payments.createIndex({ type: 1, status: 1 })
db.payments.createIndex({ "methodDetails.gatewayTransactionId": 1 })
```

### 2.7 Wallet Transactions Collection

```javascript
// Collection: wallet_transactions
{
  _id: ObjectId,
  userId: ObjectId, // wallet owner
  
  // Transaction Details
  type: String, // enum: ['CREDIT', 'DEBIT']
  amount: Number,
  
  // Balance Tracking
  balanceBefore: Number,
  balanceAfter: Number,
  frozenBalanceBefore: Number,
  frozenBalanceAfter: Number,
  
  // Transaction Context
  source: {
    type: String, // enum: ['RENTAL_PAYMENT', 'DEPOSIT_HOLD', 'DEPOSIT_RELEASE', 'REFUND', 'TOP_UP', 'WITHDRAWAL', 'FEE', 'COMMISSION', 'PENALTY']
    id: ObjectId, // reference to order, payment, etc.
    description: String
  },
  
  // References
  paymentId: ObjectId, // reference to payments collection
  orderId: ObjectId, // reference to orders collection
  
  // Status
  status: String, // enum: ['PENDING', 'COMPLETED', 'REVERSED']
  
  // Metadata
  metadata: {
    automaticTransaction: Boolean,
    scheduledTransaction: Boolean,
    notes: String
  },
  
  createdAt: Date
}

// Indexes
db.wallet_transactions.createIndex({ userId: 1, createdAt: -1 })
db.wallet_transactions.createIndex({ "source.type": 1, createdAt: -1 })
db.wallet_transactions.createIndex({ orderId: 1 })
db.wallet_transactions.createIndex({ paymentId: 1 })
```

### 2.8 Reviews Collection

```javascript
// Collection: reviews
{
  _id: ObjectId,
  orderId: ObjectId, // reference to orders
  reviewerId: ObjectId, // who wrote the review
  reviewedUserId: ObjectId, // who is being reviewed (owner or renter)
  productId: ObjectId, // product being reviewed
  
  // Ratings (1-5 scale)
  ratings: {
    overall: Number,
    productQuality: Number,
    communication: Number,
    delivery: Number,
    valueForMoney: Number,
    condition: Number
  },
  
  // Review Content
  title: String,
  comment: String,
  pros: [String],
  cons: [String],
  
  // Media Attachments
  media: {
    images: [String], // URLs
    videos: [String] // URLs
  },
  
  // Review Metadata
  isVerified: Boolean, // based on completed order
  isAnonymous: Boolean,
  language: String,
  
  // Engagement
  helpfulness: {
    helpful: Number, // count of helpful votes
    unhelpful: Number, // count of unhelpful votes
    voters: [ObjectId] // users who voted
  },
  
  // Status & Moderation
  status: String, // enum: ['PENDING', 'PUBLISHED', 'HIDDEN', 'REPORTED', 'DELETED']
  moderationNotes: String,
  flagReasons: [String],
  
  // Owner Response
  ownerResponse: {
    comment: String,
    respondedAt: Date,
    isPublic: Boolean
  },
  
  // Admin Actions
  adminActions: [{
    action: String, // enum: ['APPROVE', 'REJECT', 'HIDE', 'FLAG']
    reason: String,
    adminId: ObjectId,
    timestamp: Date
  }],
  
  createdAt: Date,
  updatedAt: Date,
  publishedAt: Date
}

// Indexes
db.reviews.createIndex({ orderId: 1 }, { unique: true })
db.reviews.createIndex({ reviewedUserId: 1, status: 1, createdAt: -1 })
db.reviews.createIndex({ productId: 1, status: 1, "ratings.overall": -1 })
db.reviews.createIndex({ reviewerId: 1, createdAt: -1 })
db.reviews.createIndex({ status: 1, createdAt: -1 })
```

### 2.9 Notifications Collection

```javascript
// Collection: notifications
{
  _id: ObjectId,
  userId: ObjectId, // recipient
  
  // Notification Content
  type: String, // enum: ['ORDER_UPDATE', 'PAYMENT_UPDATE', 'DELIVERY_UPDATE', 'REVIEW_RECEIVED', 'SYSTEM_ANNOUNCEMENT', 'PROMOTION', 'REMINDER', 'ALERT', 'MESSAGE']
  title: String,
  message: String,
  
  // Rich Content
  data: Object, // additional structured data
  actions: [{
    text: String,
    url: String,
    type: String // enum: ['LINK', 'BUTTON', 'MODAL']
  }],
  
  // Delivery Channels
  channels: {
    push: {
      enabled: Boolean,
      sent: Boolean,
      sentAt: Date,
      deviceTokens: [String]
    },
    email: {
      enabled: Boolean,
      sent: Boolean,
      sentAt: Date,
      emailAddress: String
    },
    sms: {
      enabled: Boolean,
      sent: Boolean,
      sentAt: Date,
      phoneNumber: String
    },
    inApp: {
      enabled: Boolean,
      read: Boolean,
      readAt: Date
    }
  },
  
  // Context & References
  context: {
    orderId: ObjectId,
    productId: ObjectId,
    deliveryId: ObjectId,
    paymentId: ObjectId,
    disputeId: ObjectId
  },
  
  // Priority & Scheduling
  priority: String, // enum: ['LOW', 'NORMAL', 'HIGH', 'URGENT']
  scheduledFor: Date,
  expiresAt: Date,
  
  // Status
  status: String, // enum: ['PENDING', 'SENT', 'DELIVERED', 'FAILED', 'CANCELLED']
  failureReason: String,
  
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.notifications.createIndex({ userId: 1, createdAt: -1 })
db.notifications.createIndex({ type: 1, status: 1 })
db.notifications.createIndex({ "channels.inApp.read": 1, userId: 1 })
db.notifications.createIndex({ scheduledFor: 1, status: 1 })
db.notifications.createIndex({ expiresAt: 1 })
```

### 2.10 Disputes Collection

```javascript
// Collection: disputes
{
  _id: ObjectId,
  disputeNumber: String, // unique identifier
  orderId: ObjectId,
  
  // Parties
  complainantId: ObjectId, // who filed the dispute
  respondentId: ObjectId, // who is being disputed against
  
  // Dispute Details
  type: String, // enum: ['DAMAGE', 'MISSING_ITEM', 'LATE_RETURN', 'PAYMENT_ISSUE', 'SERVICE_QUALITY', 'FRAUD', 'POLICY_VIOLATION', 'OTHER']
  category: String, // more specific categorization
  title: String,
  description: String,
  claimedAmount: Number,
  
  // Evidence
  evidence: [{
    type: String, // enum: ['PHOTO', 'VIDEO', 'DOCUMENT', 'MESSAGE', 'RECEIPT']
    url: String,
    description: String,
    uploadedBy: ObjectId,
    uploadedAt: Date
  }],
  
  // Status & Priority
  status: String, // enum: ['OPEN', 'UNDER_REVIEW', 'AWAITING_RESPONSE', 'MEDIATION', 'RESOLVED', 'ESCALATED', 'CLOSED', 'CANCELLED']
  priority: String, // enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT']
  
  // Assignment
  assignedTo: ObjectId, // admin handling the case
  assignedAt: Date,
  
  // Timeline & Deadlines
  timeline: [{
    action: String,
    description: String,
    performedBy: ObjectId,
    timestamp: Date,
    metadata: Object
  }],
  
  deadlines: {
    responseDeadline: Date,
    resolutionDeadline: Date,
    escalationDeadline: Date
  },
  
  // Messages & Communication
  messages: [{
    _id: ObjectId,
    senderId: ObjectId,
    senderType: String, // enum: ['COMPLAINANT', 'RESPONDENT', 'ADMIN', 'SYSTEM']
    content: String,
    attachments: [String],
    isInternal: Boolean, // admin-only messages
    timestamp: Date
  }],
  
  // Resolution
  resolution: {
    outcome: String, // enum: ['COMPLAINANT_FAVOR', 'RESPONDENT_FAVOR', 'COMPROMISE', 'NO_FAULT', 'INSUFFICIENT_EVIDENCE']
    description: String,
    compensationAmount: Number,
    compensationType: String, // enum: ['REFUND', 'CREDIT', 'REPLACEMENT', 'REPAIR']
    actionsTaken: [String],
    resolvedBy: ObjectId,
    resolvedAt: Date,
    satisfactionRating: {
      complainant: Number,
      respondent: Number
    }
  },
  
  // Escalation
  escalation: {
    escalated: Boolean,
    escalatedTo: String, // enum: ['SENIOR_ADMIN', 'LEGAL', 'EXTERNAL_MEDIATOR']
    escalatedBy: ObjectId,
    escalatedAt: Date,
    reason: String
  },
  
  createdAt: Date,
  updatedAt: Date,
  closedAt: Date
}

// Indexes
db.disputes.createIndex({ disputeNumber: 1 }, { unique: true })
db.disputes.createIndex({ orderId: 1 })
db.disputes.createIndex({ complainantId: 1, status: 1 })
db.disputes.createIndex({ respondentId: 1, status: 1 })
db.disputes.createIndex({ assignedTo: 1, status: 1 })
db.disputes.createIndex({ status: 1, priority: -1, createdAt: -1 })
```

### 2.11 System Collections

```javascript
// Collection: system_configs
{
  _id: ObjectId,
  key: String, // unique configuration key
  value: Object, // flexible value (string, number, object, array)
  type: String, // enum: ['STRING', 'NUMBER', 'BOOLEAN', 'OBJECT', 'ARRAY']
  category: String, // grouping (e.g., 'payment', 'delivery', 'notification')
  description: String,
  isPublic: Boolean, // whether accessible via public API
  isEditable: Boolean, // whether admin can edit
  validation: Object, // validation rules
  createdAt: Date,
  updatedAt: Date,
  updatedBy: ObjectId
}

// Collection: audit_logs
{
  _id: ObjectId,
  userId: ObjectId, // who performed the action
  action: String, // what was done
  resource: {
    type: String, // collection name
    id: ObjectId, // document id
    name: String // human-readable identifier
  },
  changes: {
    before: Object, // previous state
    after: Object // new state
  },
  metadata: {
    ipAddress: String,
    userAgent: String,
    sessionId: String,
    apiEndpoint: String,
    method: String
  },
  severity: String, // enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
  timestamp: Date
}

// Collection: file_uploads
{
  _id: ObjectId,
  uploadedBy: ObjectId,
  
  // File Information
  originalName: String,
  fileName: String, // stored filename
  path: String, // file path
  url: String, // public URL
  mimeType: String,
  size: Number, // in bytes
  
  // Context
  purpose: String, // enum: ['PROFILE_AVATAR', 'IDENTITY_DOCUMENT', 'PRODUCT_IMAGE', 'DELIVERY_PROOF', 'REVIEW_MEDIA', 'DISPUTE_EVIDENCE', 'SUPPORT_ATTACHMENT']
  entityType: String, // what collection it belongs to
  entityId: ObjectId, // which document it belongs to
  
  // Processing
  isProcessed: Boolean,
  processingStatus: String,
  thumbnails: [{
    size: String, // e.g., "small", "medium", "large"
    url: String,
    width: Number,
    height: Number
  }],
  
  // Security
  isPublic: Boolean,
  accessToken: String, // for private files
  expiresAt: Date,
  
  // Metadata
  metadata: Object, // EXIF data, etc.
  virusScan: {
    scanned: Boolean,
    clean: Boolean,
    scanDate: Date,
    scanResult: String
  },
  
  createdAt: Date,
  deletedAt: Date
}

// Indexes for system collections
db.system_configs.createIndex({ key: 1 }, { unique: true })
db.system_configs.createIndex({ category: 1, isPublic: 1 })

db.audit_logs.createIndex({ userId: 1, timestamp: -1 })
db.audit_logs.createIndex({ "resource.type": 1, "resource.id": 1, timestamp: -1 })
db.audit_logs.createIndex({ action: 1, timestamp: -1 })
db.audit_logs.createIndex({ severity: 1, timestamp: -1 })

db.file_uploads.createIndex({ uploadedBy: 1, createdAt: -1 })
db.file_uploads.createIndex({ entityType: 1, entityId: 1 })
db.file_uploads.createIndex({ purpose: 1, createdAt: -1 })
```

## 3. DATABASE RELATIONSHIPS & BUSINESS RULES

### 3.1 Key Relationships
- **Users** can have multiple roles (owner, renter, shipper)
- **Products** belong to owners and can be in multiple categories
- **Orders** connect renters with owners for specific products
- **Deliveries** are handled by shippers for orders
- **Payments** track all financial transactions
- **Reviews** are created after completed orders
- **Disputes** can arise from any order

### 3.2 Business Logic Enforced by Schema
1. **User Verification Flow**: Multi-step verification process
2. **Product Approval**: AI + manual moderation workflow
3. **Order State Machine**: Defined status transitions
4. **Payment Processing**: Secure transaction handling
5. **Delivery Tracking**: End-to-end logistics monitoring
6. **Dispute Resolution**: Structured conflict management

### 3.3 Data Consistency Patterns
- **Embedded Documents**: For tightly coupled data (addresses, ratings)
- **References**: For loosely coupled entities (users, products)
- **Denormalization**: For frequently queried data (metrics, counts)
- **Event Sourcing**: For audit trails and state changes

### 3.4 Performance Optimization
- **Compound Indexes**: For complex queries
- **Text Indexes**: For search functionality  
- **Geospatial Indexes**: For location-based queries
- **TTL Indexes**: For auto-expiring data
- **Read Replicas**: For analytics and reporting
- **Aggregation Pipeline**: For complex data processing

### 3.5 Security Measures
- **Field-level Encryption**: For sensitive data (CCCD, bank details)
- **Role-based Access**: Different permissions per user type
- **Audit Logging**: All critical operations tracked
- **Input Validation**: Schema validation for all documents
- **Rate Limiting**: Protection against abuse

## 4. SAMPLE DATA STRUCTURES

### Example User Document
```javascript
{
  _id: ObjectId("60f1b2c3d4e5f6789012345a"),
  email: "owner@example.com",
  phone: "+84901234567",
  userType: "OWNER",
  status: "ACTIVE",
  profile: {
    firstName: "Nguyen",
    lastName: "Van A",
    avatar: "https://cdn.pira.com/avatars/user123.jpg"
  },
  identity: {
    cccdNumber: "123456789012",
    isVerified: true,
    verifiedAt: ISODate("2025-01-15T10:00:00Z")
  },
  wallet: {
    balance: 1500000,
    frozenBalance: 300000,
    currency: "VND"
  },
  metrics: {
    creditScore: 95,
    averageRating: 4.8,
    reviewCount: 23
  }
}
```

### Example Product Document
```javascript
{
  _id: ObjectId("60f1b2c3d4e5f6789012345b"),
  ownerId: ObjectId("60f1b2c3d4e5f6789012345a"),
  title: "Canon EOS 5D Mark IV - Máy ảnh DSLR chuyên nghiệp",
  slug: "canon-eos-5d-mark-iv-chuyen-nghiep",
  categories: [ObjectId("60f1b2c3d4e5f6789012345c")],
  pricing: {
    dailyRate: 150000,
    depositAmount: 5000000,
    currency: "VND"
  },
  status: "ACTIVE",
  metrics: {
    viewCount: 245,
    rentalCount: 12,
    averageRating: 4.9
  }
}
```
