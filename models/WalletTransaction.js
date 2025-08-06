const mongoose = require('mongoose');

const walletTransactionSchema = new mongoose.Schema({
  // Transaction Identification
  transactionId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  // Transaction Parties
  fromUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  toUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  // Transaction Details
  type: {
    type: String,
    enum: [
      'DEPOSIT',           // Money added to wallet
      'WITHDRAWAL',        // Money withdrawn from wallet
      'PAYMENT',           // Payment for rental
      'REFUND',           // Refund received
      'DEPOSIT_HOLD',     // Security deposit held
      'DEPOSIT_RELEASE',  // Security deposit released
      'COMMISSION',       // Platform commission
      'PENALTY',          // Penalty charge
      'BONUS',            // Bonus/reward
      'CASHBACK',         // Cashback received
      'TRANSFER',         // Transfer between users
      'FEE',             // Service fee
      'ADJUSTMENT',       // Balance adjustment
      'REVERSAL'         // Transaction reversal
    ],
    required: true
  },
  
  amount: {
    type: Number,
    required: true
  },
  
  currency: {
    type: String,
    default: 'VND'
  },
  
  // Transaction Status
  status: {
    type: String,
    enum: [
      'PENDING',     // Transaction initiated
      'PROCESSING',  // Being processed
      'COMPLETED',   // Successfully completed
      'FAILED',      // Failed to process
      'CANCELLED',   // Cancelled by user/system
      'REVERSED',    // Transaction reversed
      'EXPIRED'      // Transaction expired
    ],
    default: 'PENDING'
  },
  
  // Related Entities
  relatedOrder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  
  relatedPayment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment'
  },
  
  relatedDispute: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Dispute'
  },
  
  // Transaction Source/Method
  source: {
    type: String,
    enum: [
      'BANK_TRANSFER',
      'CREDIT_CARD',
      'DEBIT_CARD',
      'E_WALLET',
      'CASH',
      'CRYPTO',
      'VOUCHER',
      'SYSTEM',
      'ADMIN'
    ]
  },
  
  sourceReference: String, // External transaction reference
  
  // Gateway Information
  gateway: {
    provider: {
      type: String,
      enum: ['VNPAY', 'MOMO', 'ZALOPAY', 'BANK_TRANSFER', 'INTERNAL']
    },
    transactionId: String,
    response: mongoose.Schema.Types.Mixed,
    fee: {
      type: Number,
      default: 0
    }
  },
  
  // Balance Information
  balance: {
    previousBalance: {
      type: Number,
      required: true
    },
    newBalance: {
      type: Number,
      required: true
    },
    frozenAmount: Number, // Amount frozen/held
    availableAmount: Number // Available balance after transaction
  },
  
  // Transaction Description
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  
  descriptionVi: String,
  
  // Internal reference
  reference: String,
  
  // Transaction Metadata
  metadata: {
    orderNumber: String,
    productTitle: String,
    customerInfo: mongoose.Schema.Types.Mixed,
    adminNotes: String,
    systemGenerated: {
      type: Boolean,
      default: false
    }
  },
  
  // Processing Information
  processing: {
    processedAt: Date,
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    processingTime: Number, // milliseconds
    retryCount: {
      type: Number,
      default: 0
    },
    lastRetry: Date,
    maxRetries: {
      type: Number,
      default: 3
    }
  },
  
  // Verification & Security
  verification: {
    isVerified: {
      type: Boolean,
      default: false
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verifiedAt: Date,
    verificationMethod: {
      type: String,
      enum: ['AUTO', 'MANUAL', 'BIOMETRIC', 'OTP', '2FA']
    },
    riskScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    flagged: {
      type: Boolean,
      default: false
    },
    flagReason: String
  },
  
  // Error Information
  error: {
    hasError: {
      type: Boolean,
      default: false
    },
    errorCode: String,
    errorMessage: String,
    errorDetails: mongoose.Schema.Types.Mixed,
    isRecoverable: {
      type: Boolean,
      default: true
    }
  },
  
  // Notification & Communication
  notification: {
    sent: {
      type: Boolean,
      default: false
    },
    sentAt: Date,
    method: {
      type: String,
      enum: ['EMAIL', 'SMS', 'PUSH', 'IN_APP']
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  
  // Reversal Information
  reversal: {
    isReversed: {
      type: Boolean,
      default: false
    },
    reversedAt: Date,
    reversedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reversalReason: String,
    reversalTransaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'WalletTransaction'
    }
  },
  
  // Batch Information (for bulk operations)
  batch: {
    batchId: String,
    batchType: String,
    batchIndex: Number,
    totalInBatch: Number
  },
  
  // Compliance & Audit
  compliance: {
    amlChecked: {
      type: Boolean,
      default: false
    },
    amlScore: Number,
    kycRequired: {
      type: Boolean,
      default: false
    },
    reportToAuthorities: {
      type: Boolean,
      default: false
    },
    reportedAt: Date
  },
  
  // Tax Information
  tax: {
    isTaxable: {
      type: Boolean,
      default: false
    },
    taxAmount: Number,
    taxRate: Number,
    taxType: String,
    taxPeriod: String
  },
  
  // Timestamp & Scheduling
  scheduledFor: Date,
  completedAt: Date,
  expiredAt: Date,
  
  // IP and User Agent for security tracking
  ipAddress: String,
  userAgent: String,
  
  // Tags for categorization
  tags: [String],
  
  // Soft Delete
  deletedAt: Date,
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  collection: 'wallet_transactions'
});

// Indexes
walletTransactionSchema.index({ transactionId: 1 }, { unique: true });
walletTransactionSchema.index({ fromUser: 1, createdAt: -1 });
walletTransactionSchema.index({ toUser: 1, createdAt: -1 });
walletTransactionSchema.index({ type: 1, status: 1 });
walletTransactionSchema.index({ status: 1, createdAt: -1 });
walletTransactionSchema.index({ relatedOrder: 1 });
walletTransactionSchema.index({ relatedPayment: 1 });
walletTransactionSchema.index({ 'gateway.provider': 1, 'gateway.transactionId': 1 });
walletTransactionSchema.index({ scheduledFor: 1, status: 1 });
walletTransactionSchema.index({ 'verification.flagged': 1, 'verification.riskScore': -1 });
walletTransactionSchema.index({ 'batch.batchId': 1 });
walletTransactionSchema.index({ createdAt: -1 });

// Virtual for formatted amount
walletTransactionSchema.virtual('formattedAmount').get(function() {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: this.currency
  }).format(this.amount);
});

// Virtual for transaction age
walletTransactionSchema.virtual('transactionAge').get(function() {
  return Math.floor((new Date() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for is credit/debit
walletTransactionSchema.virtual('isCredit').get(function() {
  const creditTypes = ['DEPOSIT', 'REFUND', 'DEPOSIT_RELEASE', 'BONUS', 'CASHBACK'];
  return creditTypes.includes(this.type);
});

walletTransactionSchema.virtual('isDebit').get(function() {
  const debitTypes = ['WITHDRAWAL', 'PAYMENT', 'DEPOSIT_HOLD', 'COMMISSION', 'PENALTY', 'FEE'];
  return debitTypes.includes(this.type);
});

// Method to check if transaction is completed
walletTransactionSchema.methods.isCompleted = function() {
  return this.status === 'COMPLETED';
};

// Method to check if transaction can be reversed
walletTransactionSchema.methods.canReverse = function() {
  return this.status === 'COMPLETED' && 
         !this.reversal.isReversed && 
         ['PAYMENT', 'TRANSFER', 'COMMISSION'].includes(this.type);
};

// Method to reverse transaction
walletTransactionSchema.methods.reverse = function(reversedBy, reason) {
  if (!this.canReverse()) {
    throw new Error('Transaction cannot be reversed');
  }
  
  // Create reversal transaction
  const reversalData = {
    transactionId: this.constructor.generateTransactionId(),
    fromUser: this.toUser,
    toUser: this.fromUser,
    type: 'REVERSAL',
    amount: this.amount,
    currency: this.currency,
    status: 'COMPLETED',
    description: `Reversal of transaction ${this.transactionId}`,
    reference: this.transactionId,
    balance: {
      previousBalance: 0, // Will be set by pre-save middleware
      newBalance: 0      // Will be set by pre-save middleware
    },
    processing: {
      processedBy: reversedBy,
      processedAt: new Date()
    },
    metadata: {
      originalTransaction: this.transactionId,
      reversalReason: reason,
      systemGenerated: true
    }
  };
  
  // Mark this transaction as reversed
  this.reversal.isReversed = true;
  this.reversal.reversedAt = new Date();
  this.reversal.reversedBy = reversedBy;
  this.reversal.reversalReason = reason;
  
  return Promise.all([
    this.save(),
    new this.constructor(reversalData).save()
  ]);
};

// Method to mark as completed
walletTransactionSchema.methods.markCompleted = function(processedBy = null) {
  this.status = 'COMPLETED';
  this.completedAt = new Date();
  
  if (processedBy) {
    this.processing.processedBy = processedBy;
    this.processing.processedAt = new Date();
  }
  
  return this.save();
};

// Method to mark as failed
walletTransactionSchema.methods.markFailed = function(errorCode, errorMessage) {
  this.status = 'FAILED';
  this.error.hasError = true;
  this.error.errorCode = errorCode;
  this.error.errorMessage = errorMessage;
  
  return this.save();
};

// Static method to generate transaction ID
walletTransactionSchema.statics.generateTransactionId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const hour = now.getHours().toString().padStart(2, '0');
  const minute = now.getMinutes().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `TXN${year}${month}${day}${hour}${minute}${random}`;
};

// Static method to get user balance
walletTransactionSchema.statics.getUserBalance = function(userId) {
  return this.findOne({
    $or: [{ fromUser: userId }, { toUser: userId }],
    status: 'COMPLETED'
  })
  .sort({ createdAt: -1 })
  .then(transaction => {
    if (!transaction) return 0;
    
    // Return the balance from the user's perspective
    if (transaction.toUser && transaction.toUser.toString() === userId.toString()) {
      return transaction.balance.newBalance;
    } else if (transaction.fromUser && transaction.fromUser.toString() === userId.toString()) {
      return transaction.balance.newBalance;
    }
    return 0;
  });
};

// Static method to get transaction history
walletTransactionSchema.statics.getTransactionHistory = function(userId, limit = 50, skip = 0) {
  return this.find({
    $or: [{ fromUser: userId }, { toUser: userId }],
    status: { $in: ['COMPLETED', 'PENDING', 'PROCESSING'] }
  })
  .sort({ createdAt: -1 })
  .limit(limit)
  .skip(skip)
  .populate('fromUser', 'profile.firstName profile.lastName')
  .populate('toUser', 'profile.firstName profile.lastName')
  .populate('relatedOrder', 'orderNumber')
  .populate('relatedPayment', 'paymentId');
};

// Static method to calculate monthly summary
walletTransactionSchema.statics.getMonthlySummary = function(userId, year, month) {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59);
  
  return this.aggregate([
    {
      $match: {
        $or: [{ fromUser: userId }, { toUser: userId }],
        status: 'COMPLETED',
        createdAt: { $gte: startDate, $lte: endDate }
      }
    },
    {
      $group: {
        _id: {
          type: '$type',
          direction: {
            $cond: [
              { $eq: ['$toUser', userId] },
              'CREDIT',
              'DEBIT'
            ]
          }
        },
        totalAmount: { $sum: '$amount' },
        transactionCount: { $sum: 1 }
      }
    },
    {
      $group: {
        _id: null,
        summary: {
          $push: {
            type: '$_id.type',
            direction: '$_id.direction',
            totalAmount: '$totalAmount',
            count: '$transactionCount'
          }
        },
        totalCredit: {
          $sum: {
            $cond: [
              { $eq: ['$_id.direction', 'CREDIT'] },
              '$totalAmount',
              0
            ]
          }
        },
        totalDebit: {
          $sum: {
            $cond: [
              { $eq: ['$_id.direction', 'DEBIT'] },
              '$totalAmount',
              0
            ]
          }
        },
        totalTransactions: { $sum: '$transactionCount' }
      }
    },
    {
      $project: {
        _id: 0,
        summary: 1,
        totalCredit: 1,
        totalDebit: 1,
        netAmount: { $subtract: ['$totalCredit', '$totalDebit'] },
        totalTransactions: 1
      }
    }
  ]);
};

// Pre-save middleware
walletTransactionSchema.pre('save', async function(next) {
  // Generate transaction ID for new transactions
  if (this.isNew && !this.transactionId) {
    this.transactionId = this.constructor.generateTransactionId();
  }
  
  // Calculate balance changes for new transactions
  if (this.isNew && this.status === 'COMPLETED') {
    const User = mongoose.model('User');
    
    // Update fromUser balance (debit)
    if (this.fromUser) {
      const fromUser = await User.findById(this.fromUser);
      if (fromUser) {
        this.balance.previousBalance = fromUser.wallet.balance;
        fromUser.wallet.balance -= this.amount;
        this.balance.newBalance = fromUser.wallet.balance;
        await fromUser.save();
      }
    }
    
    // Update toUser balance (credit)
    if (this.toUser) {
      const toUser = await User.findById(this.toUser);
      if (toUser) {
        if (!this.balance.previousBalance) {
          this.balance.previousBalance = toUser.wallet.balance;
        }
        toUser.wallet.balance += this.amount;
        this.balance.newBalance = toUser.wallet.balance;
        await toUser.save();
      }
    }
  }
  
  // Set completion timestamp
  if (this.isModified('status') && this.status === 'COMPLETED' && !this.completedAt) {
    this.completedAt = new Date();
  }
  
  next();
});

module.exports = mongoose.model('WalletTransaction', walletTransactionSchema);
