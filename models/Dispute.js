const mongoose = require('mongoose');

const disputeSchema = new mongoose.Schema({
  // Dispute Identification
  disputeId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  // Related Order
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  
  // Dispute Parties
  complainant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  respondent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Dispute Details
  type: {
    type: String,
    enum: [
      'PRODUCT_QUALITY',
      'DELIVERY_ISSUE',
      'PAYMENT_DISPUTE',
      'DAMAGE_CLAIM',
      'CANCELLATION_DISPUTE',
      'SERVICE_COMPLAINT',
      'REFUND_REQUEST',
      'CONTRACT_VIOLATION',
      'FRAUD_ALLEGATION',
      'COMMUNICATION_ISSUE',
      'OTHER'
    ],
    required: true
  },
  
  category: {
    type: String,
    enum: ['PRODUCT', 'SERVICE', 'PAYMENT', 'DELIVERY', 'BEHAVIOR', 'SYSTEM'],
    required: true
  },
  
  priority: {
    type: String,
    enum: ['LOW', 'NORMAL', 'HIGH', 'URGENT'],
    default: 'NORMAL'
  },
  
  // Complaint Details
  complaint: {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },
    requestedAction: {
      type: String,
      enum: [
        'FULL_REFUND',
        'PARTIAL_REFUND', 
        'REPLACEMENT',
        'REPAIR',
        'COMPENSATION',
        'ACCOUNT_ACTION',
        'POLICY_CHANGE',
        'APOLOGY',
        'OTHER'
      ],
      required: true
    },
    requestedAmount: {
      type: Number,
      min: 0
    },
    currency: {
      type: String,
      default: 'VND'
    }
  },
  
  // Evidence & Documentation
  evidence: {
    photos: [{
      url: {
        type: String,
        required: true
      },
      caption: String,
      uploadedAt: {
        type: Date,
        default: Date.now
      },
      uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    }],
    videos: [{
      url: {
        type: String,
        required: true
      },
      title: String,
      duration: Number,
      uploadedAt: {
        type: Date,
        default: Date.now
      },
      uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    }],
    documents: [{
      url: {
        type: String,
        required: true
      },
      filename: String,
      fileType: String,
      fileSize: Number,
      uploadedAt: {
        type: Date,
        default: Date.now
      },
      uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    }],
    screenshots: [{
      url: String,
      description: String,
      takenAt: Date
    }]
  },
  
  // Dispute Status & Timeline
  status: {
    type: String,
    enum: [
      'SUBMITTED',      // Initial submission
      'ACKNOWLEDGED',   // Platform acknowledged
      'INVESTIGATING',  // Under investigation
      'AWAITING_RESPONSE', // Waiting for respondent
      'MEDIATION',      // In mediation process
      'ESCALATED',      // Escalated to higher level
      'RESOLVED',       // Successfully resolved
      'CLOSED',         // Closed without resolution
      'CANCELLED'       // Cancelled by complainant
    ],
    default: 'SUBMITTED'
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
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: String,
    notes: String,
    isPublic: {
      type: Boolean,
      default: false
    }
  }],
  
  // Assigned Staff
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  assignedAt: Date,
  
  // Response from Respondent
  response: {
    content: String,
    submittedAt: Date,
    attachments: [{
      type: {
        type: String,
        enum: ['PHOTO', 'VIDEO', 'DOCUMENT']
      },
      url: String,
      description: String
    }],
    counterClaim: {
      hasCounterClaim: {
        type: Boolean,
        default: false
      },
      description: String,
      requestedAction: String,
      requestedAmount: Number
    }
  },
  
  // Communication Thread
  communications: [{
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    message: {
      type: String,
      required: true,
      maxlength: 1000
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    isInternal: {
      type: Boolean,
      default: false
    },
    isRead: {
      type: Boolean,
      default: false
    },
    attachments: [String] // URLs to attachments
  }],
  
  // Investigation & Analysis
  investigation: {
    investigator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    startedAt: Date,
    findings: String,
    recommendation: String,
    severity: {
      type: String,
      enum: ['MINOR', 'MODERATE', 'MAJOR', 'CRITICAL']
    },
    riskAssessment: {
      riskLevel: {
        type: String,
        enum: ['LOW', 'MEDIUM', 'HIGH']
      },
      potentialImpact: String,
      preventiveMeasures: [String]
    }
  },
  
  // Mediation Process
  mediation: {
    mediator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    scheduledAt: Date,
    conductedAt: Date,
    outcome: {
      type: String,
      enum: ['AGREEMENT_REACHED', 'NO_AGREEMENT', 'CANCELLED', 'POSTPONED']
    },
    agreementTerms: String,
    nextSteps: String
  },
  
  // Resolution Details
  resolution: {
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    resolvedAt: Date,
    resolutionType: {
      type: String,
      enum: [
        'FULL_REFUND_GRANTED',
        'PARTIAL_REFUND_GRANTED',
        'REPLACEMENT_PROVIDED',
        'COMPENSATION_PAID',
        'NO_ACTION_REQUIRED',
        'MUTUAL_AGREEMENT',
        'ADMINISTRATIVE_CLOSURE',
        'REJECTED'
      ]
    },
    resolutionDetails: String,
    refundAmount: Number,
    compensationAmount: Number,
    actionsTaken: [String],
    followUpRequired: {
      type: Boolean,
      default: false
    },
    followUpDate: Date
  },
  
  // Satisfaction & Feedback
  satisfaction: {
    complainantRating: {
      type: Number,
      min: 1,
      max: 5
    },
    complainantFeedback: String,
    respondentRating: {
      type: Number,
      min: 1,
      max: 5
    },
    respondentFeedback: String,
    processRating: {
      type: Number,
      min: 1,
      max: 5
    },
    suggestions: String
  },
  
  // SLA & Metrics
  sla: {
    acknowledgeBy: Date,
    respondBy: Date,
    resolveBy: Date,
    isAcknowledgeBreached: {
      type: Boolean,
      default: false
    },
    isResponseBreached: {
      type: Boolean,
      default: false
    },
    isResolutionBreached: {
      type: Boolean,
      default: false
    }
  },
  
  metrics: {
    responseTime: Number,    // Hours to first response
    resolutionTime: Number,  // Hours to resolution
    escalationCount: {
      type: Number,
      default: 0
    },
    communicationCount: {
      type: Number,
      default: 0
    }
  },
  
  // Escalation Information
  escalation: {
    isEscalated: {
      type: Boolean,
      default: false
    },
    escalatedAt: Date,
    escalatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    escalationReason: String,
    escalationLevel: {
      type: Number,
      default: 1,
      min: 1,
      max: 5
    }
  },
  
  // Legal & Compliance
  legal: {
    requiresLegalReview: {
      type: Boolean,
      default: false
    },
    legalReviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    legalOpinion: String,
    complianceFlags: [String],
    regulatoryReporting: {
      required: {
        type: Boolean,
        default: false
      },
      reportedAt: Date,
      reportingBody: String
    }
  },
  
  // Prevention & Learning
  prevention: {
    rootCause: String,
    preventiveMeasures: [String],
    policyChanges: [String],
    trainingRequired: {
      type: Boolean,
      default: false
    },
    systemImprovements: [String]
  },
  
  // Tags & Categorization
  tags: [String],
  
  // Internal Notes (Admin only)
  internalNotes: [{
    note: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    addedAt: {
      type: Date,
      default: Date.now
    },
    isConfidential: {
      type: Boolean,
      default: true
    }
  }],
  
  // Closure Information
  closure: {
    closedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    closedAt: Date,
    closureReason: String,
    finalNotes: String,
    appealAllowed: {
      type: Boolean,
      default: true
    },
    appealDeadline: Date
  },
  
  // Related Disputes
  relatedDisputes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Dispute'
  }],
  
  // Soft Delete
  deletedAt: Date,
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  collection: 'disputes'
});

// Indexes
disputeSchema.index({ disputeId: 1 }, { unique: true });
disputeSchema.index({ order: 1 });
disputeSchema.index({ complainant: 1, status: 1 });
disputeSchema.index({ respondent: 1, status: 1 });
disputeSchema.index({ assignedTo: 1, status: 1 });
disputeSchema.index({ status: 1, priority: -1, createdAt: -1 });
disputeSchema.index({ type: 1, category: 1 });
disputeSchema.index({ 'sla.resolveBy': 1, status: 1 });
disputeSchema.index({ createdAt: -1 });

// Virtual for dispute age
disputeSchema.virtual('disputeAge').get(function() {
  return Math.floor((new Date() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for is overdue
disputeSchema.virtual('isOverdue').get(function() {
  return this.sla.resolveBy && new Date() > this.sla.resolveBy && !['RESOLVED', 'CLOSED', 'CANCELLED'].includes(this.status);
});

// Method to check if dispute is active
disputeSchema.methods.isActive = function() {
  return !['RESOLVED', 'CLOSED', 'CANCELLED'].includes(this.status);
};

// Method to escalate dispute
disputeSchema.methods.escalate = function(reason, escalatedBy) {
  this.escalation.isEscalated = true;
  this.escalation.escalatedAt = new Date();
  this.escalation.escalatedBy = escalatedBy;
  this.escalation.escalationReason = reason;
  this.escalation.escalationLevel += 1;
  
  this.statusHistory.push({
    status: 'ESCALATED',
    timestamp: new Date(),
    updatedBy: escalatedBy,
    reason: reason
  });
  
  return this.save();
};

// Method to add communication
disputeSchema.methods.addCommunication = function(fromUser, toUser, message, isInternal = false) {
  this.communications.push({
    from: fromUser,
    to: toUser,
    message: message,
    isInternal: isInternal,
    timestamp: new Date()
  });
  
  this.metrics.communicationCount++;
  return this.save();
};

// Static method to generate dispute ID
disputeSchema.statics.generateDisputeId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `DIS${year}${month}${day}${random}`;
};

// Pre-save middleware
disputeSchema.pre('save', function(next) {
  // Generate dispute ID for new disputes
  if (this.isNew && !this.disputeId) {
    this.disputeId = this.constructor.generateDisputeId();
  }
  
  // Set SLA dates for new disputes
  if (this.isNew) {
    const now = new Date();
    this.sla.acknowledgeBy = new Date(now.getTime() + (2 * 60 * 60 * 1000)); // 2 hours
    this.sla.respondBy = new Date(now.getTime() + (24 * 60 * 60 * 1000)); // 24 hours
    this.sla.resolveBy = new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days
  }
  
  // Track status changes
  if (this.isModified('status') && !this.isNew) {
    this.statusHistory.push({
      status: this.status,
      timestamp: new Date(),
      reason: 'Status updated'
    });
  }
  
  // Calculate metrics
  if (this.status === 'RESOLVED' && !this.metrics.resolutionTime) {
    this.metrics.resolutionTime = Math.floor((new Date() - this.createdAt) / (1000 * 60 * 60));
  }
  
  next();
});

module.exports = mongoose.model('Dispute', disputeSchema);
