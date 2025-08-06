const mongoose = require('mongoose');

const systemConfigSchema = new mongoose.Schema({
  // Configuration Identification
  configKey: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  
  displayName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  
  displayNameVi: String,
  
  // Configuration Details
  category: {
    type: String,
    enum: [
      'GENERAL',
      'PAYMENT',
      'DELIVERY',
      'NOTIFICATION',
      'SECURITY',
      'MODERATION',
      'PRICING',
      'USER_LIMITS',
      'FEATURE_FLAGS',
      'MAINTENANCE',
      'ANALYTICS',
      'THIRD_PARTY'
    ],
    required: true
  },
  
  subcategory: String,
  
  // Configuration Value
  value: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  
  defaultValue: mongoose.Schema.Types.Mixed,
  
  // Data Type & Validation
  dataType: {
    type: String,
    enum: ['STRING', 'NUMBER', 'BOOLEAN', 'OBJECT', 'ARRAY', 'DATE', 'EMAIL', 'URL', 'JSON'],
    required: true
  },
  
  validation: {
    required: {
      type: Boolean,
      default: false
    },
    minValue: Number,
    maxValue: Number,
    minLength: Number,
    maxLength: Number,
    pattern: String, // Regex pattern
    allowedValues: [mongoose.Schema.Types.Mixed],
    customValidation: String // Custom validation function name
  },
  
  // Configuration Metadata
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  
  descriptionVi: String,
  
  unit: String, // e.g., 'VND', 'minutes', 'MB', '%'
  
  // Configuration Status
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE', 'DEPRECATED', 'TESTING'],
    default: 'ACTIVE'
  },
  
  // Environment & Deployment
  environment: {
    type: String,
    enum: ['ALL', 'DEVELOPMENT', 'STAGING', 'PRODUCTION'],
    default: 'ALL'
  },
  
  isGlobal: {
    type: Boolean,
    default: true
  },
  
  // Feature Flag Properties
  featureFlag: {
    isFeatureFlag: {
      type: Boolean,
      default: false
    },
    rolloutPercentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 100
    },
    targetUsers: [String], // User segments
    enabledRegions: [String],
    startDate: Date,
    endDate: Date
  },
  
  // Security & Access Control
  security: {
    isPublic: {
      type: Boolean,
      default: false
    },
    requiredRole: {
      type: String,
      enum: ['ADMIN', 'MODERATOR', 'STAFF', 'USER'],
      default: 'ADMIN'
    },
    encryptValue: {
      type: Boolean,
      default: false
    },
    auditChanges: {
      type: Boolean,
      default: true
    }
  },
  
  // Configuration History & Versioning
  version: {
    type: Number,
    default: 1,
    min: 1
  },
  
  previousValues: [{
    value: mongoose.Schema.Types.Mixed,
    changedAt: {
      type: Date,
      required: true
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    reason: String,
    version: Number
  }],
  
  // Update Information
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  updateFrequency: {
    type: String,
    enum: ['NEVER', 'DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'ANNUALLY', 'AS_NEEDED']
  },
  
  nextReviewDate: Date,
  
  // Dependencies & Relationships
  dependsOn: [{
    configKey: String,
    condition: String,
    value: mongoose.Schema.Types.Mixed
  }],
  
  affects: [{
    component: String,
    description: String
  }],
  
  // Caching & Performance
  cache: {
    isCacheable: {
      type: Boolean,
      default: true
    },
    cacheDuration: {
      type: Number,
      default: 3600 // seconds
    },
    lastCached: Date,
    cacheKey: String
  },
  
  // Monitoring & Alerts
  monitoring: {
    isMonitored: {
      type: Boolean,
      default: false
    },
    alertOnChange: {
      type: Boolean,
      default: false
    },
    alertThreshold: mongoose.Schema.Types.Mixed,
    alertRecipients: [String] // Email addresses
  },
  
  // Usage & Analytics
  usage: {
    accessCount: {
      type: Number,
      default: 0
    },
    lastAccessed: Date,
    changeCount: {
      type: Number,
      default: 0
    },
    lastChanged: Date
  },
  
  // Documentation & Help
  documentation: {
    helpText: String,
    helpTextVi: String,
    exampleValue: mongoose.Schema.Types.Mixed,
    relatedConfigs: [String],
    troubleshooting: String,
    documentationUrl: String
  },
  
  // Tags & Categorization
  tags: [String],
  
  // Soft Delete
  deletedAt: Date,
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  collection: 'system_configs'
});

// Indexes
systemConfigSchema.index({ configKey: 1 }, { unique: true });
systemConfigSchema.index({ category: 1, subcategory: 1 });
systemConfigSchema.index({ status: 1, environment: 1 });
systemConfigSchema.index({ 'featureFlag.isFeatureFlag': 1, 'featureFlag.rolloutPercentage': 1 });
systemConfigSchema.index({ 'security.isPublic': 1 });
systemConfigSchema.index({ tags: 1 });
systemConfigSchema.index({ lastUpdatedBy: 1, updatedAt: -1 });
systemConfigSchema.index({ nextReviewDate: 1 });

// Virtual for formatted value
systemConfigSchema.virtual('formattedValue').get(function() {
  if (this.dataType === 'NUMBER' && this.unit) {
    return `${this.value} ${this.unit}`;
  }
  if (this.dataType === 'BOOLEAN') {
    return this.value ? 'Enabled' : 'Disabled';
  }
  return this.value;
});

// Virtual for is overdue review
systemConfigSchema.virtual('isOverdueReview').get(function() {
  return this.nextReviewDate && new Date() > this.nextReviewDate;
});

// Method to check if config is active
systemConfigSchema.methods.isActive = function() {
  return this.status === 'ACTIVE';
};

// Method to check if user can access config
systemConfigSchema.methods.canAccess = function(userRole) {
  if (this.security.isPublic) return true;
  
  const roleHierarchy = {
    'ADMIN': 4,
    'MODERATOR': 3,
    'STAFF': 2,
    'USER': 1
  };
  
  return roleHierarchy[userRole] >= roleHierarchy[this.security.requiredRole];
};

// Method to update configuration value
systemConfigSchema.methods.updateValue = function(newValue, changedBy, reason = '') {
  // Store previous value in history
  this.previousValues.push({
    value: this.value,
    changedAt: new Date(),
    changedBy: changedBy,
    reason: reason,
    version: this.version
  });
  
  // Update current value
  this.value = newValue;
  this.version += 1;
  this.lastUpdatedBy = changedBy;
  this.usage.changeCount += 1;
  this.usage.lastChanged = new Date();
  
  return this.save();
};

// Method to validate configuration value
systemConfigSchema.methods.validateValue = function(value) {
  const errors = [];
  
  // Check required
  if (this.validation.required && (value === null || value === undefined || value === '')) {
    errors.push('Value is required');
  }
  
  // Check data type
  switch (this.dataType) {
    case 'NUMBER':
      if (typeof value !== 'number') {
        errors.push('Value must be a number');
      } else {
        if (this.validation.minValue !== undefined && value < this.validation.minValue) {
          errors.push(`Value must be at least ${this.validation.minValue}`);
        }
        if (this.validation.maxValue !== undefined && value > this.validation.maxValue) {
          errors.push(`Value must be at most ${this.validation.maxValue}`);
        }
      }
      break;
      
    case 'STRING':
      if (typeof value !== 'string') {
        errors.push('Value must be a string');
      } else {
        if (this.validation.minLength && value.length < this.validation.minLength) {
          errors.push(`Value must be at least ${this.validation.minLength} characters`);
        }
        if (this.validation.maxLength && value.length > this.validation.maxLength) {
          errors.push(`Value must be at most ${this.validation.maxLength} characters`);
        }
        if (this.validation.pattern) {
          const regex = new RegExp(this.validation.pattern);
          if (!regex.test(value)) {
            errors.push('Value does not match required pattern');
          }
        }
      }
      break;
      
    case 'BOOLEAN':
      if (typeof value !== 'boolean') {
        errors.push('Value must be true or false');
      }
      break;
  }
  
  // Check allowed values
  if (this.validation.allowedValues && this.validation.allowedValues.length > 0) {
    if (!this.validation.allowedValues.includes(value)) {
      errors.push(`Value must be one of: ${this.validation.allowedValues.join(', ')}`);
    }
  }
  
  return errors;
};

// Method to reset to default value
systemConfigSchema.methods.resetToDefault = function(changedBy, reason = 'Reset to default') {
  if (this.defaultValue !== undefined) {
    return this.updateValue(this.defaultValue, changedBy, reason);
  }
  throw new Error('No default value defined');
};

// Method to check if feature flag is enabled for user
systemConfigSchema.methods.isFeatureEnabled = function(userId, userSegment, userRegion) {
  if (!this.featureFlag.isFeatureFlag) return true;
  if (!this.value) return false;
  
  // Check date range
  const now = new Date();
  if (this.featureFlag.startDate && now < this.featureFlag.startDate) return false;
  if (this.featureFlag.endDate && now > this.featureFlag.endDate) return false;
  
  // Check region
  if (this.featureFlag.enabledRegions.length > 0 && !this.featureFlag.enabledRegions.includes(userRegion)) {
    return false;
  }
  
  // Check user segment
  if (this.featureFlag.targetUsers.length > 0 && !this.featureFlag.targetUsers.includes(userSegment)) {
    return false;
  }
  
  // Check rollout percentage
  if (this.featureFlag.rolloutPercentage < 100) {
    const hash = require('crypto').createHash('md5').update(`${userId}${this.configKey}`).digest('hex');
    const percentage = parseInt(hash.substr(0, 2), 16) / 255 * 100;
    return percentage < this.featureFlag.rolloutPercentage;
  }
  
  return true;
};

// Static method to get configuration by key
systemConfigSchema.statics.getConfig = function(configKey, defaultValue = null) {
  return this.findOne({ 
    configKey: configKey.toUpperCase(), 
    status: 'ACTIVE' 
  }).then(config => {
    if (config) {
      // Update usage stats
      config.usage.accessCount += 1;
      config.usage.lastAccessed = new Date();
      config.save();
      return config.value;
    }
    return defaultValue;
  });
};

// Static method to bulk get configurations
systemConfigSchema.statics.getBulkConfigs = function(configKeys) {
  return this.find({
    configKey: { $in: configKeys.map(key => key.toUpperCase()) },
    status: 'ACTIVE'
  }).then(configs => {
    const result = {};
    configs.forEach(config => {
      result[config.configKey] = config.value;
      // Update usage stats
      config.usage.accessCount += 1;
      config.usage.lastAccessed = new Date();
      config.save();
    });
    return result;
  });
};

// Static method to get configurations by category
systemConfigSchema.statics.getConfigsByCategory = function(category) {
  return this.find({
    category: category,
    status: 'ACTIVE'
  }).sort({ configKey: 1 });
};

// Pre-save middleware
systemConfigSchema.pre('save', function(next) {
  // Uppercase config key
  if (this.configKey) {
    this.configKey = this.configKey.toUpperCase();
  }
  
  // Validate value against schema
  if (this.isModified('value')) {
    const errors = this.validateValue(this.value);
    if (errors.length > 0) {
      return next(new Error(`Validation failed: ${errors.join(', ')}`));
    }
  }
  
  // Set next review date if not set
  if (this.isNew && !this.nextReviewDate && this.updateFrequency !== 'NEVER') {
    const now = new Date();
    switch (this.updateFrequency) {
      case 'DAILY':
        this.nextReviewDate = new Date(now.getTime() + (24 * 60 * 60 * 1000));
        break;
      case 'WEEKLY':
        this.nextReviewDate = new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000));
        break;
      case 'MONTHLY':
        this.nextReviewDate = new Date(now.setMonth(now.getMonth() + 1));
        break;
      case 'QUARTERLY':
        this.nextReviewDate = new Date(now.setMonth(now.getMonth() + 3));
        break;
      case 'ANNUALLY':
        this.nextReviewDate = new Date(now.setFullYear(now.getFullYear() + 1));
        break;
    }
  }
  
  next();
});

module.exports = mongoose.model('SystemConfig', systemConfigSchema);
