const mongoose = require('mongoose');

const fileUploadSchema = new mongoose.Schema({
  // File Identification
  fileId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  // Original File Information
  originalName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 255
  },
  
  filename: {
    type: String,
    required: true,
    trim: true
  },
  
  // File Properties
  mimeType: {
    type: String,
    required: true
  },
  
  fileExtension: {
    type: String,
    required: true,
    lowercase: true
  },
  
  fileSize: {
    type: Number,
    required: true,
    min: 0
  },
  
  encoding: String,
  
  // File Category & Type
  category: {
    type: String,
    enum: [
      'PROFILE_AVATAR',
      'PRODUCT_IMAGE',
      'PRODUCT_VIDEO',
      'IDENTITY_DOCUMENT',
      'BANK_DOCUMENT',
      'PAYMENT_RECEIPT',
      'DELIVERY_PHOTO',
      'REVIEW_MEDIA',
      'DISPUTE_EVIDENCE',
      'SYSTEM_BACKUP',
      'REPORT_EXPORT',
      'CONTRACT_DOCUMENT',
      'INSURANCE_DOCUMENT',
      'OTHER'
    ],
    required: true
  },
  
  fileType: {
    type: String,
    enum: ['IMAGE', 'VIDEO', 'DOCUMENT', 'AUDIO', 'ARCHIVE', 'OTHER'],
    required: true
  },
  
  // Storage Information
  storage: {
    provider: {
      type: String,
      enum: ['LOCAL', 'AWS_S3', 'CLOUDINARY', 'GOOGLE_CLOUD', 'AZURE_BLOB'],
      required: true
    },
    bucket: String,
    key: String, // Storage key/path
    url: {
      type: String,
      required: true
    },
    publicUrl: String,
    cdnUrl: String,
    region: String
  },
  
  // Upload Details
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  uploadSource: {
    type: String,
    enum: ['WEB', 'MOBILE_APP', 'ADMIN_PANEL', 'API', 'SYSTEM'],
    required: true
  },
  
  // Related Entities
  relatedEntityType: {
    type: String,
    enum: ['USER', 'PRODUCT', 'ORDER', 'REVIEW', 'DISPUTE', 'PAYMENT', 'DELIVERY', 'NOTIFICATION', 'OTHER']
  },
  
  relatedEntityId: String,
  
  // File Status
  status: {
    type: String,
    enum: [
      'UPLOADING',     // Upload in progress
      'UPLOADED',      // Successfully uploaded
      'PROCESSING',    // Being processed (resize, convert, etc.)
      'PROCESSED',     // Processing completed
      'APPROVED',      // Content approved
      'REJECTED',      // Content rejected
      'QUARANTINED',   // Quarantined for review
      'DELETED',       // Marked for deletion
      'ARCHIVED'       // Archived
    ],
    default: 'UPLOADING'
  },
  
  // Processing Information
  processing: {
    isProcessed: {
      type: Boolean,
      default: false
    },
    processedAt: Date,
    processingSteps: [{
      step: String,
      status: {
        type: String,
        enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED']
      },
      startedAt: Date,
      completedAt: Date,
      errorMessage: String
    }],
    thumbnailGenerated: {
      type: Boolean,
      default: false
    },
    compressionApplied: {
      type: Boolean,
      default: false
    }
  },
  
  // Image/Video Specific Properties
  media: {
    width: Number,
    height: Number,
    duration: Number, // seconds for video/audio
    frameRate: Number,
    bitRate: Number,
    aspectRatio: String,
    colorSpace: String,
    hasAudio: Boolean,
    thumbnails: [{
      size: String, // e.g., '150x150', '300x300'
      url: String,
      width: Number,
      height: Number
    }],
    variants: [{
      quality: String, // e.g., 'low', 'medium', 'high'
      size: String,    // e.g., '1920x1080'
      url: String,
      fileSize: Number,
      format: String
    }]
  },
  
  // Security & Moderation
  security: {
    isPublic: {
      type: Boolean,
      default: false
    },
    accessLevel: {
      type: String,
      enum: ['PUBLIC', 'AUTHENTICATED', 'OWNER_ONLY', 'ADMIN_ONLY'],
      default: 'OWNER_ONLY'
    },
    isEncrypted: {
      type: Boolean,
      default: false
    },
    encryptionKey: String,
    virus: {
      isScanned: {
        type: Boolean,
        default: false
      },
      scannedAt: Date,
      scanResult: {
        type: String,
        enum: ['CLEAN', 'INFECTED', 'SUSPICIOUS', 'ERROR']
      },
      virusName: String,
      scanEngine: String
    },
    contentModeration: {
      isModerated: {
        type: Boolean,
        default: false
      },
      moderatedAt: Date,
      moderatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      moderationScore: Number,
      flags: [String],
      rejectionReason: String,
      isAppropriate: {
        type: Boolean,
        default: true
      }
    }
  },
  
  // Metadata & EXIF
  metadata: {
    exif: mongoose.Schema.Types.Mixed,
    iptc: mongoose.Schema.Types.Mixed,
    custom: mongoose.Schema.Types.Mixed,
    gps: {
      latitude: Number,
      longitude: Number,
      altitude: Number
    },
    camera: {
      make: String,
      model: String,
      lens: String,
      settings: mongoose.Schema.Types.Mixed
    }
  },
  
  // Access & Usage Tracking
  access: {
    viewCount: {
      type: Number,
      default: 0
    },
    downloadCount: {
      type: Number,
      default: 0
    },
    lastAccessed: Date,
    accessLog: [{
      accessedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      accessedAt: {
        type: Date,
        default: Date.now
      },
      ipAddress: String,
      userAgent: String,
      accessType: {
        type: String,
        enum: ['VIEW', 'DOWNLOAD', 'THUMBNAIL']
      }
    }]
  },
  
  // File Hash & Integrity
  integrity: {
    md5Hash: String,
    sha256Hash: String,
    checksum: String,
    isIntegrityVerified: {
      type: Boolean,
      default: false
    },
    verifiedAt: Date
  },
  
  // Backup & Archival
  backup: {
    isBackedUp: {
      type: Boolean,
      default: false
    },
    backupLocation: String,
    backupAt: Date,
    isArchived: {
      type: Boolean,
      default: false
    },
    archiveLocation: String,
    archivedAt: Date
  },
  
  // Tags & Classification
  tags: [String],
  
  description: {
    type: String,
    maxlength: 500
  },
  
  altText: {
    type: String,
    maxlength: 255
  },
  
  // Expiration & Cleanup
  expiresAt: Date,
  
  retention: {
    retentionPeriod: Number, // days
    deleteAfter: Date,
    canAutoDelete: {
      type: Boolean,
      default: true
    }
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
    retryCount: {
      type: Number,
      default: 0
    },
    lastRetry: Date
  },
  
  // Soft Delete
  deletedAt: Date,
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  deletionReason: String
}, {
  timestamps: true,
  collection: 'file_uploads'
});

// Indexes
fileUploadSchema.index({ fileId: 1 }, { unique: true });
fileUploadSchema.index({ uploadedBy: 1, createdAt: -1 });
fileUploadSchema.index({ category: 1, fileType: 1 });
fileUploadSchema.index({ relatedEntityType: 1, relatedEntityId: 1 });
fileUploadSchema.index({ status: 1, createdAt: -1 });
fileUploadSchema.index({ mimeType: 1 });
fileUploadSchema.index({ 'storage.provider': 1, 'storage.bucket': 1 });
fileUploadSchema.index({ 'security.virus.scanResult': 1 });
fileUploadSchema.index({ 'security.contentModeration.isAppropriate': 1 });
fileUploadSchema.index({ expiresAt: 1 });
fileUploadSchema.index({ 'retention.deleteAfter': 1 });
fileUploadSchema.index({ tags: 1 });
fileUploadSchema.index({ createdAt: -1 });

// TTL index for automatic cleanup
fileUploadSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Virtual for file size in human readable format
fileUploadSchema.virtual('formattedFileSize').get(function() {
  const bytes = this.fileSize;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  if (bytes === 0) return '0 B';
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${Math.round(bytes / Math.pow(1024, i) * 100) / 100} ${sizes[i]}`;
});

// Virtual for file age
fileUploadSchema.virtual('fileAge').get(function() {
  return Math.floor((new Date() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for public URL with fallback
fileUploadSchema.virtual('publicAccessUrl').get(function() {
  return this.storage.publicUrl || this.storage.cdnUrl || this.storage.url;
});

// Method to check if file is image
fileUploadSchema.methods.isImage = function() {
  return this.fileType === 'IMAGE';
};

// Method to check if file is video
fileUploadSchema.methods.isVideo = function() {
  return this.fileType === 'VIDEO';
};

// Method to check if file is accessible by user
fileUploadSchema.methods.canAccess = function(userId, userRole) {
  // Owner can always access
  if (this.uploadedBy.toString() === userId.toString()) {
    return true;
  }
  
  // Admin can access all files
  if (userRole === 'ADMIN') {
    return true;
  }
  
  // Check access level
  switch (this.security.accessLevel) {
    case 'PUBLIC':
      return true;
    case 'AUTHENTICATED':
      return userId != null;
    case 'OWNER_ONLY':
      return this.uploadedBy.toString() === userId.toString();
    case 'ADMIN_ONLY':
      return userRole === 'ADMIN';
    default:
      return false;
  }
};

// Method to log file access
fileUploadSchema.methods.logAccess = function(userId, ipAddress, userAgent, accessType = 'VIEW') {
  this.access.accessLog.push({
    accessedBy: userId,
    accessedAt: new Date(),
    ipAddress: ipAddress,
    userAgent: userAgent,
    accessType: accessType
  });
  
  this.access.lastAccessed = new Date();
  
  if (accessType === 'VIEW') {
    this.access.viewCount++;
  } else if (accessType === 'DOWNLOAD') {
    this.access.downloadCount++;
  }
  
  return this.save();
};

// Method to generate thumbnail
fileUploadSchema.methods.generateThumbnail = async function(size = '300x300') {
  if (!this.isImage()) {
    throw new Error('Thumbnails can only be generated for images');
  }
  
  // Implementation would depend on your image processing service
  // This is a placeholder for the actual thumbnail generation logic
  
  const thumbnailUrl = `${this.storage.url}_thumb_${size}`;
  
  this.media.thumbnails.push({
    size: size,
    url: thumbnailUrl,
    width: parseInt(size.split('x')[0]),
    height: parseInt(size.split('x')[1])
  });
  
  return this.save();
};

// Method to mark as processed
fileUploadSchema.methods.markAsProcessed = function() {
  this.status = 'PROCESSED';
  this.processing.isProcessed = true;
  this.processing.processedAt = new Date();
  
  return this.save();
};

// Static method to generate file ID
fileUploadSchema.statics.generateFileId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  
  return `FILE${year}${month}${day}${random}`;
};

// Static method to find files by user
fileUploadSchema.statics.findByUser = function(userId, category = null, limit = 50) {
  const query = { uploadedBy: userId, deletedAt: { $exists: false } };
  if (category) {
    query.category = category;
  }
  
  return this.find(query)
    .sort({ createdAt: -1 })
    .limit(limit);
};

// Static method to find files by entity
fileUploadSchema.statics.findByEntity = function(entityType, entityId) {
  return this.find({
    relatedEntityType: entityType,
    relatedEntityId: entityId,
    deletedAt: { $exists: false }
  }).sort({ createdAt: -1 });
};

// Static method to cleanup expired files
fileUploadSchema.statics.cleanupExpiredFiles = function() {
  return this.deleteMany({
    $or: [
      { expiresAt: { $lte: new Date() } },
      { 'retention.deleteAfter': { $lte: new Date() } }
    ],
    'retention.canAutoDelete': true
  });
};

// Pre-save middleware
fileUploadSchema.pre('save', function(next) {
  // Generate file ID for new files
  if (this.isNew && !this.fileId) {
    this.fileId = this.constructor.generateFileId();
  }
  
  // Determine file type from MIME type
  if (this.isNew || this.isModified('mimeType')) {
    if (this.mimeType.startsWith('image/')) {
      this.fileType = 'IMAGE';
    } else if (this.mimeType.startsWith('video/')) {
      this.fileType = 'VIDEO';
    } else if (this.mimeType.startsWith('audio/')) {
      this.fileType = 'AUDIO';
    } else if (this.mimeType.includes('pdf') || 
               this.mimeType.includes('document') || 
               this.mimeType.includes('text')) {
      this.fileType = 'DOCUMENT';
    } else if (this.mimeType.includes('zip') || 
               this.mimeType.includes('rar') || 
               this.mimeType.includes('tar')) {
      this.fileType = 'ARCHIVE';
    } else {
      this.fileType = 'OTHER';
    }
  }
  
  // Set retention date if not set
  if (this.isNew && this.retention.retentionPeriod && !this.retention.deleteAfter) {
    this.retention.deleteAfter = new Date(
      Date.now() + (this.retention.retentionPeriod * 24 * 60 * 60 * 1000)
    );
  }
  
  next();
});

module.exports = mongoose.model('FileUpload', fileUploadSchema);
