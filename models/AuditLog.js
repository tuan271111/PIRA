const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  // Log Identification
  logId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  // Action Details
  action: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  
  actionType: {
    type: String,
    enum: [
      'CREATE',
      'READ',
      'UPDATE',
      'DELETE',
      'LOGIN',
      'LOGOUT',
      'PERMISSION_CHANGE',
      'STATUS_CHANGE',
      'PAYMENT',
      'REFUND',
      'SYSTEM_CHANGE',
      'DATA_EXPORT',
      'DATA_IMPORT',
      'SECURITY_EVENT',
      'API_CALL',
      'FILE_UPLOAD',
      'FILE_DOWNLOAD',
      'EMAIL_SENT',
      'SMS_SENT',
      'NOTIFICATION_SENT',
      'OTHER'
    ],
    required: true
  },
  
  // Entity Information
  entityType: {
    type: String,
    enum: [
      'USER',
      'PRODUCT',
      'ORDER',
      'PAYMENT',
      'REVIEW',
      'CATEGORY',
      'NOTIFICATION',
      'DELIVERY',
      'DISPUTE',
      'SYSTEM_CONFIG',
      'FILE_UPLOAD',
      'WALLET_TRANSACTION',
      'SESSION',
      'API_KEY',
      'ROLE',
      'PERMISSION'
    ],
    required: true
  },
  
  entityId: {
    type: String,
    required: true
  },
  
  // User Information
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  userRole: {
    type: String,
    enum: ['ADMIN', 'MODERATOR', 'OWNER', 'RENTER', 'SHIPPER', 'SYSTEM']
  },
  
  userEmail: String,
  
  // Session & Request Information
  sessionId: String,
  
  requestId: String,
  
  // Network & Device Information
  ipAddress: {
    type: String,
    required: true
  },
  
  userAgent: String,
  
  deviceInfo: {
    type: String,
    enum: ['WEB', 'MOBILE_APP', 'ADMIN_PANEL', 'API', 'SYSTEM']
  },
  
  location: {
    country: String,
    region: String,
    city: String,
    coordinates: {
      type: {
        type: String,
        enum: ['Point']
      },
      coordinates: [Number] // [longitude, latitude]
    }
  },
  
  // Change Details
  changes: [{
    field: {
      type: String,
      required: true
    },
    oldValue: mongoose.Schema.Types.Mixed,
    newValue: mongoose.Schema.Types.Mixed,
    dataType: {
      type: String,
      enum: ['STRING', 'NUMBER', 'BOOLEAN', 'OBJECT', 'ARRAY', 'DATE']
    }
  }],
  
  // Request/Response Data
  requestData: {
    method: String,
    url: String,
    headers: mongoose.Schema.Types.Mixed,
    body: mongoose.Schema.Types.Mixed,
    queryParams: mongoose.Schema.Types.Mixed
  },
  
  responseData: {
    statusCode: Number,
    responseTime: Number, // milliseconds
    responseSize: Number, // bytes
    errorMessage: String
  },
  
  // Security & Risk Assessment
  security: {
    riskLevel: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
      default: 'LOW'
    },
    isAuthenticated: {
      type: Boolean,
      default: true
    },
    authMethod: {
      type: String,
      enum: ['PASSWORD', 'TOKEN', 'API_KEY', 'OAUTH', 'SSO', 'BIOMETRIC']
    },
    isSuspicious: {
      type: Boolean,
      default: false
    },
    suspiciousReasons: [String],
    threatScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    }
  },
  
  // Business Context
  businessContext: {
    module: {
      type: String,
      enum: [
        'USER_MANAGEMENT',
        'PRODUCT_CATALOG',
        'ORDER_PROCESSING',
        'PAYMENT_SYSTEM',
        'DELIVERY_MANAGEMENT',
        'REVIEW_SYSTEM',
        'NOTIFICATION_SYSTEM',
        'ADMIN_PANEL',
        'API_GATEWAY',
        'AUTHENTICATION',
        'REPORTING',
        'SYSTEM_MAINTENANCE'
      ]
    },
    feature: String,
    workflow: String,
    businessImpact: {
      type: String,
      enum: ['NONE', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
    }
  },
  
  // Error & Exception Information
  error: {
    hasError: {
      type: Boolean,
      default: false
    },
    errorType: String,
    errorMessage: String,
    errorCode: String,
    stackTrace: String,
    isHandled: {
      type: Boolean,
      default: true
    }
  },
  
  // Performance Metrics
  performance: {
    executionTime: Number, // milliseconds
    memoryUsage: Number,   // bytes
    cpuUsage: Number,      // percentage
    dbQueryCount: Number,
    dbQueryTime: Number,   // milliseconds
    cacheHit: Boolean
  },
  
  // Compliance & Retention
  compliance: {
    dataClassification: {
      type: String,
      enum: ['PUBLIC', 'INTERNAL', 'CONFIDENTIAL', 'RESTRICTED'],
      default: 'INTERNAL'
    },
    retentionPeriod: {
      type: Number,
      default: 2555 // days (7 years)
    },
    isPersonalData: {
      type: Boolean,
      default: false
    },
    gdprRelevant: {
      type: Boolean,
      default: false
    },
    regulatoryRequirement: [String]
  },
  
  // Additional Metadata
  metadata: mongoose.Schema.Types.Mixed,
  
  // Tags for categorization and searching
  tags: [String],
  
  // Status and Processing
  status: {
    type: String,
    enum: ['LOGGED', 'PROCESSED', 'ANALYZED', 'ARCHIVED', 'ERROR'],
    default: 'LOGGED'
  },
  
  // Related Logs (for tracking related events)
  relatedLogs: [{
    logId: String,
    relationship: String // e.g., 'CAUSED_BY', 'TRIGGERED', 'PART_OF'
  }],
  
  // Alert Information
  alert: {
    shouldAlert: {
      type: Boolean,
      default: false
    },
    alertLevel: {
      type: String,
      enum: ['INFO', 'WARNING', 'ERROR', 'CRITICAL']
    },
    alertSent: {
      type: Boolean,
      default: false
    },
    alertSentAt: Date,
    alertRecipients: [String]
  },
  
  // Processing Information
  processing: {
    isProcessed: {
      type: Boolean,
      default: false
    },
    processedAt: Date,
    processedBy: String, // System component that processed
    processingNotes: String
  },
  
  // Archive Information
  archive: {
    isArchived: {
      type: Boolean,
      default: false
    },
    archivedAt: Date,
    archiveLocation: String,
    compressionUsed: Boolean
  }
}, {
  timestamps: true,
  collection: 'audit_logs'
});

// Indexes for performance and querying
auditLogSchema.index({ logId: 1 }, { unique: true });
auditLogSchema.index({ userId: 1, createdAt: -1 });
auditLogSchema.index({ entityType: 1, entityId: 1, createdAt: -1 });
auditLogSchema.index({ actionType: 1, createdAt: -1 });
auditLogSchema.index({ ipAddress: 1, createdAt: -1 });
auditLogSchema.index({ 'security.riskLevel': 1, 'security.isSuspicious': 1 });
auditLogSchema.index({ 'businessContext.module': 1, createdAt: -1 });
auditLogSchema.index({ 'error.hasError': 1, createdAt: -1 });
auditLogSchema.index({ tags: 1 });
auditLogSchema.index({ createdAt: -1 });
auditLogSchema.index({ status: 1, createdAt: -1 });

// TTL index for automatic cleanup (7 years retention by default)
auditLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 220752000 }); // 7 years in seconds

// Virtual for log age
auditLogSchema.virtual('logAge').get(function() {
  return Math.floor((new Date() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for formatted duration
auditLogSchema.virtual('formattedDuration').get(function() {
  if (!this.performance.executionTime) return null;
  
  const ms = this.performance.executionTime;
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
  return `${(ms / 60000).toFixed(2)}m`;
});

// Method to check if log is high risk
auditLogSchema.methods.isHighRisk = function() {
  return ['HIGH', 'CRITICAL'].includes(this.security.riskLevel) || 
         this.security.isSuspicious || 
         this.security.threatScore > 70;
};

// Method to add related log
auditLogSchema.methods.addRelatedLog = function(relatedLogId, relationship) {
  this.relatedLogs.push({
    logId: relatedLogId,
    relationship: relationship
  });
  return this.save();
};

// Method to mark as processed
auditLogSchema.methods.markAsProcessed = function(processedBy, notes = '') {
  this.processing.isProcessed = true;
  this.processing.processedAt = new Date();
  this.processing.processedBy = processedBy;
  this.processing.processingNotes = notes;
  this.status = 'PROCESSED';
  
  return this.save();
};

// Static method to generate log ID
auditLogSchema.statics.generateLogId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const hour = now.getHours().toString().padStart(2, '0');
  const minute = now.getMinutes().toString().padStart(2, '0');
  const second = now.getSeconds().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  
  return `LOG${year}${month}${day}${hour}${minute}${second}${random}`;
};

// Static method to create audit log
auditLogSchema.statics.createLog = function(logData) {
  const log = new this({
    logId: this.generateLogId(),
    ...logData,
    createdAt: new Date()
  });
  
  return log.save();
};

// Static method to find logs by user
auditLogSchema.statics.findByUser = function(userId, limit = 100, skip = 0) {
  return this.find({ userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip);
};

// Static method to find logs by entity
auditLogSchema.statics.findByEntity = function(entityType, entityId, limit = 50) {
  return this.find({ entityType, entityId })
    .sort({ createdAt: -1 })
    .limit(limit);
};

// Static method to find suspicious activities
auditLogSchema.statics.findSuspiciousActivities = function(timeframe = 24) {
  const since = new Date(Date.now() - (timeframe * 60 * 60 * 1000));
  
  return this.find({
    $or: [
      { 'security.isSuspicious': true },
      { 'security.riskLevel': { $in: ['HIGH', 'CRITICAL'] } },
      { 'security.threatScore': { $gte: 70 } }
    ],
    createdAt: { $gte: since }
  }).sort({ createdAt: -1 });
};

// Static method to get activity summary
auditLogSchema.statics.getActivitySummary = function(timeframe = 24) {
  const since = new Date(Date.now() - (timeframe * 60 * 60 * 1000));
  
  return this.aggregate([
    { $match: { createdAt: { $gte: since } } },
    {
      $group: {
        _id: {
          actionType: '$actionType',
          entityType: '$entityType'
        },
        count: { $sum: 1 },
        lastActivity: { $max: '$createdAt' },
        uniqueUsers: { $addToSet: '$userId' },
        errorCount: {
          $sum: { $cond: ['$error.hasError', 1, 0] }
        }
      }
    },
    {
      $project: {
        actionType: '$_id.actionType',
        entityType: '$_id.entityType',
        count: 1,
        lastActivity: 1,
        uniqueUserCount: { $size: '$uniqueUsers' },
        errorCount: 1,
        errorRate: {
          $multiply: [
            { $divide: ['$errorCount', '$count'] },
            100
          ]
        }
      }
    },
    { $sort: { count: -1 } }
  ]);
};

// Pre-save middleware
auditLogSchema.pre('save', function(next) {
  // Generate log ID for new logs
  if (this.isNew && !this.logId) {
    this.logId = this.constructor.generateLogId();
  }
  
  // Set risk level based on action type and context
  if (this.isNew) {
    const highRiskActions = ['DELETE', 'PERMISSION_CHANGE', 'SYSTEM_CHANGE', 'DATA_EXPORT'];
    const criticalEntities = ['PAYMENT', 'USER', 'SYSTEM_CONFIG'];
    
    if (highRiskActions.includes(this.actionType) || criticalEntities.includes(this.entityType)) {
      this.security.riskLevel = 'HIGH';
    }
    
    if (this.error.hasError) {
      this.security.riskLevel = 'MEDIUM';
    }
  }
  
  // Determine if alert should be sent
  if (['HIGH', 'CRITICAL'].includes(this.security.riskLevel) || this.security.isSuspicious) {
    this.alert.shouldAlert = true;
    this.alert.alertLevel = this.security.riskLevel === 'CRITICAL' ? 'CRITICAL' : 'WARNING';
  }
  
  next();
});

// Post-save middleware for alerting
auditLogSchema.post('save', function() {
  if (this.alert.shouldAlert && !this.alert.alertSent) {
    // Trigger alert (implement your alerting logic here)
    // This could send emails, Slack notifications, etc.
    this.alert.alertSent = true;
    this.alert.alertSentAt = new Date();
    this.save();
  }
});

module.exports = mongoose.model('AuditLog', auditLogSchema);
