const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  // Notification Identification
  notificationId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  // Target User
  recipient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Notification Content
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  
  // Multilingual Support
  titleVi: String,
  messageVi: String,
  
  // Notification Type & Category
  type: {
    type: String,
    enum: [
      // Order related
      'ORDER_CREATED',
      'ORDER_CONFIRMED',
      'ORDER_CANCELLED',
      'ORDER_PICKED_UP',
      'ORDER_RETURNED',
      'ORDER_COMPLETED',
      'ORDER_EXTENDED',
      'ORDER_REMINDER',
      
      // Payment related
      'PAYMENT_RECEIVED',
      'PAYMENT_FAILED',
      'PAYMENT_REFUND',
      'DEPOSIT_RETURNED',
      'WALLET_CREDITED',
      'WALLET_DEBITED',
      
      // Product related
      'PRODUCT_APPROVED',
      'PRODUCT_REJECTED',
      'PRODUCT_RENTED',
      'PRODUCT_FEATURED',
      'PRODUCT_EXPIRED',
      
      // Review & Rating
      'REVIEW_RECEIVED',
      'REVIEW_REMINDER',
      'REVIEW_RESPONDED',
      
      // User Account
      'ACCOUNT_VERIFIED',
      'PROFILE_UPDATED',
      'PASSWORD_CHANGED',
      'SECURITY_ALERT',
      
      // System & Promotional
      'SYSTEM_MAINTENANCE',
      'NEW_FEATURE',
      'PROMOTIONAL_OFFER',
      'NEWSLETTER',
      
      // Dispute & Support
      'DISPUTE_CREATED',
      'DISPUTE_RESOLVED',
      'SUPPORT_TICKET_UPDATED'
    ],
    required: true
  },
  
  category: {
    type: String,
    enum: ['ORDER', 'PAYMENT', 'PRODUCT', 'REVIEW', 'ACCOUNT', 'SYSTEM', 'PROMOTION', 'SUPPORT'],
    required: true
  },
  
  // Priority Level
  priority: {
    type: String,
    enum: ['LOW', 'NORMAL', 'HIGH', 'URGENT'],
    default: 'NORMAL'
  },
  
  // Related Entities
  relatedOrder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  relatedProduct: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  relatedUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  relatedPayment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment'
  },
  relatedReview: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Review'
  },
  
  // Notification Status
  status: {
    type: String,
    enum: ['PENDING', 'SENT', 'DELIVERED', 'READ', 'FAILED', 'CANCELLED'],
    default: 'PENDING'
  },
  
  // Delivery Channels
  channels: {
    inApp: {
      enabled: {
        type: Boolean,
        default: true
      },
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      read: {
        type: Boolean,
        default: false
      },
      readAt: Date
    },
    email: {
      enabled: {
        type: Boolean,
        default: false
      },
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      emailAddress: String,
      delivered: {
        type: Boolean,
        default: false
      },
      deliveredAt: Date,
      opened: {
        type: Boolean,
        default: false
      },
      openedAt: Date,
      clicked: {
        type: Boolean,
        default: false
      },
      clickedAt: Date
    },
    sms: {
      enabled: {
        type: Boolean,
        default: false
      },
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      phoneNumber: String,
      delivered: {
        type: Boolean,
        default: false
      },
      deliveredAt: Date,
      messageId: String
    },
    push: {
      enabled: {
        type: Boolean,
        default: false
      },
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      delivered: {
        type: Boolean,
        default: false
      },
      deliveredAt: Date,
      clicked: {
        type: Boolean,
        default: false
      },
      clickedAt: Date,
      deviceTokens: [String]
    }
  },
  
  // Action & Navigation
  action: {
    type: {
      type: String,
      enum: ['NONE', 'NAVIGATE', 'EXTERNAL_LINK', 'CALL_TO_ACTION']
    },
    url: String,
    deepLink: String,
    buttonText: String,
    buttonTextVi: String,
    parameters: mongoose.Schema.Types.Mixed
  },
  
  // Visual & Media
  icon: String,
  image: String,
  color: String, // Hex color for notification styling
  
  // Scheduling & Timing
  scheduledFor: Date,
  expiresAt: Date,
  timezone: {
    type: String,
    default: 'Asia/Ho_Chi_Minh'
  },
  
  // Batch & Campaign Information
  batchId: String,
  campaignId: String,
  templateId: String,
  
  // Template Variables (for dynamic content)
  variables: {
    userName: String,
    orderNumber: String,
    productTitle: String,
    amount: Number,
    currency: String,
    date: Date,
    customData: mongoose.Schema.Types.Mixed
  },
  
  // Personalization
  personalization: {
    userSegment: String,
    preferences: mongoose.Schema.Types.Mixed,
    abTestGroup: String
  },
  
  // Delivery Attempts
  deliveryAttempts: [{
    channel: {
      type: String,
      enum: ['IN_APP', 'EMAIL', 'SMS', 'PUSH'],
      required: true
    },
    attemptedAt: {
      type: Date,
      default: Date.now
    },
    success: {
      type: Boolean,
      default: false
    },
    errorMessage: String,
    provider: String,
    cost: Number // Cost in VND
  }],
  
  // Analytics & Metrics
  metrics: {
    deliveryLatency: Number, // milliseconds from creation to delivery
    readLatency: Number,     // milliseconds from delivery to read
    interactionCount: {
      type: Number,
      default: 0
    },
    lastInteractionAt: Date
  },
  
  // Quiet Hours & User Preferences
  respectQuietHours: {
    type: Boolean,
    default: true
  },
  
  // Grouping & Threading
  groupKey: String, // For grouping similar notifications
  threadId: String, // For threading related notifications
  
  // Content Moderation
  moderation: {
    isApproved: {
      type: Boolean,
      default: true
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reviewedAt: Date,
    moderationScore: Number
  },
  
  // Feedback & User Actions
  userActions: [{
    action: {
      type: String,
      enum: ['CLICKED', 'DISMISSED', 'SNOOZED', 'ARCHIVED', 'REPORTED'],
      required: true
    },
    performedAt: {
      type: Date,
      default: Date.now
    },
    metadata: mongoose.Schema.Types.Mixed
  }],
  
  // Error Handling
  errors: [{
    channel: String,
    errorCode: String,
    errorMessage: String,
    occurredAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Metadata & Custom Data
  metadata: mongoose.Schema.Types.Mixed,
  
  // Soft Delete
  deletedAt: Date,
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  collection: 'notifications'
});

// Indexes
notificationSchema.index({ notificationId: 1 }, { unique: true });
notificationSchema.index({ recipient: 1, status: 1, createdAt: -1 });
notificationSchema.index({ recipient: 1, 'channels.inApp.read': 1, priority: -1 });
notificationSchema.index({ type: 1, category: 1 });
notificationSchema.index({ scheduledFor: 1, status: 1 });
notificationSchema.index({ expiresAt: 1 });
notificationSchema.index({ batchId: 1 });
notificationSchema.index({ campaignId: 1 });
notificationSchema.index({ relatedOrder: 1 });
notificationSchema.index({ relatedProduct: 1 });
notificationSchema.index({ createdAt: -1 });

// Virtual for localized content
notificationSchema.virtual('localizedTitle').get(function() {
  // Return Vietnamese title if available and user prefers Vietnamese
  return this.titleVi && this.recipient?.settings?.language === 'vi' ? this.titleVi : this.title;
});

notificationSchema.virtual('localizedMessage').get(function() {
  // Return Vietnamese message if available and user prefers Vietnamese
  return this.messageVi && this.recipient?.settings?.language === 'vi' ? this.messageVi : this.message;
});

// Virtual for total delivery attempts
notificationSchema.virtual('totalAttempts').get(function() {
  return this.deliveryAttempts.length;
});

// Virtual for successful delivery channels
notificationSchema.virtual('successfulChannels').get(function() {
  const channels = [];
  if (this.channels.inApp.sent) channels.push('IN_APP');
  if (this.channels.email.sent) channels.push('EMAIL');
  if (this.channels.sms.sent) channels.push('SMS');
  if (this.channels.push.sent) channels.push('PUSH');
  return channels;
});

// Method to check if notification is read
notificationSchema.methods.isRead = function() {
  return this.channels.inApp.read || this.status === 'READ';
};

// Method to mark as read
notificationSchema.methods.markAsRead = function() {
  this.channels.inApp.read = true;
  this.channels.inApp.readAt = new Date();
  this.status = 'READ';
  
  if (!this.metrics.readLatency && this.channels.inApp.sentAt) {
    this.metrics.readLatency = Date.now() - this.channels.inApp.sentAt.getTime();
  }
  
  return this.save();
};

// Method to check if notification is expired
notificationSchema.methods.isExpired = function() {
  return this.expiresAt && new Date() > this.expiresAt;
};

// Method to check if notification should be sent (respecting quiet hours)
notificationSchema.methods.shouldSend = function(userTimezone = 'Asia/Ho_Chi_Minh') {
  if (!this.respectQuietHours) return true;
  
  const now = new Date();
  const userTime = new Date(now.toLocaleString("en-US", { timeZone: userTimezone }));
  const hour = userTime.getHours();
  
  // Quiet hours: 22:00 to 07:00
  return hour >= 7 && hour < 22;
};

// Method to add user action
notificationSchema.methods.addUserAction = function(action, metadata = {}) {
  this.userActions.push({
    action,
    metadata,
    performedAt: new Date()
  });
  
  this.metrics.lastInteractionAt = new Date();
  this.metrics.interactionCount++;
  
  return this.save();
};

// Static method to generate notification ID
notificationSchema.statics.generateNotificationId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `NOT${year}${month}${day}${random}`;
};

// Static method to find unread notifications for user
notificationSchema.statics.findUnreadForUser = function(userId) {
  return this.find({
    recipient: userId,
    status: { $in: ['SENT', 'DELIVERED'] },
    'channels.inApp.read': false,
    $or: [
      { expiresAt: { $exists: false } },
      { expiresAt: { $gt: new Date() } }
    ]
  }).sort({ priority: -1, createdAt: -1 });
};

// Static method to bulk mark as read
notificationSchema.statics.markAllAsReadForUser = function(userId) {
  return this.updateMany(
    {
      recipient: userId,
      'channels.inApp.read': false
    },
    {
      $set: {
        'channels.inApp.read': true,
        'channels.inApp.readAt': new Date(),
        status: 'READ'
      }
    }
  );
};

// Pre-save middleware
notificationSchema.pre('save', function(next) {
  // Generate notification ID for new notifications
  if (this.isNew && !this.notificationId) {
    this.notificationId = this.constructor.generateNotificationId();
  }
  
  // Set delivery latency when first channel is sent
  if (this.isModified('channels') && !this.metrics.deliveryLatency) {
    const firstSentChannel = ['inApp', 'email', 'sms', 'push'].find(
      channel => this.channels[channel].sent && this.channels[channel].sentAt
    );
    
    if (firstSentChannel) {
      this.metrics.deliveryLatency = this.channels[firstSentChannel].sentAt.getTime() - this.createdAt.getTime();
    }
  }
  
  next();
});

// Pre-remove middleware to prevent deletion of important notifications
notificationSchema.pre('deleteOne', { document: true, query: false }, function(next) {
  if (['URGENT', 'HIGH'].includes(this.priority)) {
    const error = new Error('Cannot delete high priority notifications');
    return next(error);
  }
  next();
});

module.exports = mongoose.model('Notification', notificationSchema);
