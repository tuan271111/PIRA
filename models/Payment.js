const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  // Payment Identification
  paymentId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true // Allows null values but ensures uniqueness when present
  },
  
  // Related Order
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  
  // Payment Parties
  payer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  payee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Payment Details
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'VND'
  },
  
  // Payment Type & Method
  type: {
    type: String,
    enum: [
      'RENTAL_PAYMENT',     // Main rental payment
      'DEPOSIT',            // Security deposit
      'DEPOSIT_RETURN',     // Deposit return
      'REFUND',            // Refund payment
      'PENALTY',           // Penalty charge
      'DELIVERY_FEE',      // Delivery/pickup fee
      'SERVICE_FEE',       // Platform service fee
      'LATE_FEE',          // Late return fee
      'DAMAGE_COMPENSATION' // Damage compensation
    ],
    required: true
  },
  
  method: {
    type: String,
    enum: ['WALLET', 'BANK_TRANSFER', 'CREDIT_CARD', 'DEBIT_CARD', 'COD', 'CASH'],
    required: true
  },
  
  // Payment Status
  status: {
    type: String,
    enum: [
      'PENDING',     // Payment initiated but not completed
      'PROCESSING',  // Payment being processed
      'COMPLETED',   // Payment successful
      'FAILED',      // Payment failed
      'CANCELLED',   // Payment cancelled
      'REFUNDED',    // Payment refunded
      'EXPIRED'      // Payment expired
    ],
    default: 'PENDING'
  },
  
  // Gateway Information
  gateway: {
    provider: {
      type: String,
      enum: ['VNPAY', 'MOMO', 'ZALOPAY', 'BANK_TRANSFER', 'INTERNAL_WALLET']
    },
    gatewayTransactionId: String,
    gatewayResponse: {
      responseCode: String,
      responseMessage: String,
      responseTime: Date,
      rawResponse: mongoose.Schema.Types.Mixed
    },
    gatewayFee: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  
  // Bank Transfer Details (if applicable)
  bankTransfer: {
    fromBank: String,
    fromAccountNumber: String,
    fromAccountName: String,
    toBank: String,
    toAccountNumber: String,
    toAccountName: String,
    transferReference: String,
    transferNote: String,
    bankTransactionId: String,
    verificationPhoto: String // Receipt photo
  },
  
  // Card Payment Details (if applicable)
  cardPayment: {
    cardType: {
      type: String,
      enum: ['VISA', 'MASTERCARD', 'JCB', 'AMERICAN_EXPRESS', 'DOMESTIC']
    },
    maskedCardNumber: String, // e.g., "****-****-****-1234"
    cardHolderName: String,
    expiryMonth: String,
    expiryYear: String,
    authorizationCode: String,
    bankIssuer: String
  },
  
  // Cash on Delivery Details
  codDetails: {
    collectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User' // Shipper who collected the payment
    },
    collectedAt: Date,
    verificationPhoto: String,
    notes: String
  },
  
  // Wallet Transaction Details
  walletTransaction: {
    fromWalletId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    toWalletId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    balanceBefore: Number,
    balanceAfter: Number
  },
  
  // Payment Breakdown
  breakdown: {
    subtotal: {
      type: Number,
      required: true,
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
      type: Number,
      default: 0,
      min: 0
    },
    gatewayFee: {
      type: Number,
      default: 0,
      min: 0
    },
    total: {
      type: Number,
      required: true,
      min: 0
    }
  },
  
  // Refund Information
  refund: {
    refundAmount: {
      type: Number,
      min: 0
    },
    refundReason: String,
    refundMethod: {
      type: String,
      enum: ['ORIGINAL_METHOD', 'WALLET', 'BANK_TRANSFER']
    },
    refundReference: String,
    refundedAt: Date,
    refundedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    refundStatus: {
      type: String,
      enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED']
    }
  },
  
  // Dispute Information
  dispute: {
    isDisputed: {
      type: Boolean,
      default: false
    },
    disputeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dispute'
    },
    disputedAt: Date,
    disputeReason: String
  },
  
  // Scheduled Payment (for future payments)
  scheduled: {
    isScheduled: {
      type: Boolean,
      default: false
    },
    scheduledDate: Date,
    attempts: {
      type: Number,
      default: 0
    },
    maxAttempts: {
      type: Number,
      default: 3
    },
    nextAttempt: Date
  },
  
  // Security & Verification
  security: {
    ipAddress: String,
    userAgent: String,
    deviceFingerprint: String,
    riskScore: {
      type: Number,
      min: 0,
      max: 100
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    verificationMethod: {
      type: String,
      enum: ['OTP', '3DS', 'BIOMETRIC', 'MANUAL']
    },
    verifiedAt: Date
  },
  
  // Timestamps
  initiatedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  expiredAt: Date,
  
  // Metadata
  description: String,
  internalNotes: String, // For admin use
  metadata: mongoose.Schema.Types.Mixed, // Additional data storage
  
  // Audit Trail
  auditLog: [{
    action: {
      type: String,
      required: true
    },
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    details: mongoose.Schema.Types.Mixed,
    ipAddress: String
  }]
}, {
  timestamps: true,
  collection: 'payments'
});

// Indexes
paymentSchema.index({ paymentId: 1 }, { unique: true });
paymentSchema.index({ transactionId: 1 }, { unique: true, sparse: true });
paymentSchema.index({ order: 1, type: 1 });
paymentSchema.index({ payer: 1, status: 1 });
paymentSchema.index({ payee: 1, status: 1 });
paymentSchema.index({ status: 1, createdAt: -1 });
paymentSchema.index({ 'gateway.provider': 1, 'gateway.gatewayTransactionId': 1 });
paymentSchema.index({ 'scheduled.scheduledDate': 1, 'scheduled.isScheduled': 1 });
paymentSchema.index({ createdAt: -1 });

// Virtual for payment age
paymentSchema.virtual('paymentAge').get(function() {
  return Math.floor((new Date() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for formatted amount
paymentSchema.virtual('formattedAmount').get(function() {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: this.currency
  }).format(this.amount);
});

// Method to check if payment is successful
paymentSchema.methods.isSuccessful = function() {
  return this.status === 'COMPLETED';
};

// Method to check if payment is refundable
paymentSchema.methods.isRefundable = function() {
  return this.status === 'COMPLETED' && 
         this.type !== 'REFUND' && 
         !this.refund.refundedAt;
};

// Method to check if payment can be retried
paymentSchema.methods.canRetry = function() {
  return ['FAILED', 'EXPIRED'].includes(this.status) && 
         this.scheduled.attempts < this.scheduled.maxAttempts;
};

// Method to add audit log entry
paymentSchema.methods.addAuditLog = function(action, performedBy, details, ipAddress) {
  this.auditLog.push({
    action,
    performedBy,
    details,
    ipAddress,
    timestamp: new Date()
  });
  return this.save();
};

// Static method to generate payment ID
paymentSchema.statics.generatePaymentId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  
  return `PAY${year}${month}${day}${random}`;
};

// Static method to find payments by order
paymentSchema.statics.findByOrder = function(orderId) {
  return this.find({ order: orderId }).sort({ createdAt: -1 });
};

// Pre-save middleware
paymentSchema.pre('save', function(next) {
  // Generate payment ID for new payments
  if (this.isNew && !this.paymentId) {
    this.paymentId = this.constructor.generatePaymentId();
  }
  
  // Set completion timestamp
  if (this.isModified('status') && this.status === 'COMPLETED' && !this.completedAt) {
    this.completedAt = new Date();
  }
  
  // Calculate total from breakdown
  if (this.isModified('breakdown')) {
    this.breakdown.total = this.breakdown.subtotal + 
                          this.breakdown.serviceFee + 
                          this.breakdown.tax + 
                          this.breakdown.gatewayFee - 
                          this.breakdown.discount;
    
    // Ensure amount matches total
    this.amount = this.breakdown.total;
  }
  
  next();
});

// Post-save middleware to update wallet balances
paymentSchema.post('save', async function() {
  if (this.method === 'WALLET' && this.status === 'COMPLETED') {
    const User = mongoose.model('User');
    
    // Deduct from payer's wallet
    if (this.walletTransaction.fromWalletId) {
      await User.findByIdAndUpdate(
        this.walletTransaction.fromWalletId,
        { $inc: { 'wallet.balance': -this.amount, 'wallet.totalSpent': this.amount } }
      );
    }
    
    // Add to payee's wallet
    if (this.walletTransaction.toWalletId) {
      await User.findByIdAndUpdate(
        this.walletTransaction.toWalletId,
        { $inc: { 'wallet.balance': this.amount, 'wallet.totalEarned': this.amount } }
      );
    }
  }
});

module.exports = mongoose.model('Payment', paymentSchema);
