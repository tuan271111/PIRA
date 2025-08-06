const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema({
  // Contract Identification
  contractId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  
  contractNumber: {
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
  
  // Contract Parties
  lessor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true // Bên cho thuê (Owner)
  },
  
  lessee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true // Bên thuê (Renter)
  },
  
  // Product Information
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  
  // Contract Type & Template
  contractType: {
    type: String,
    enum: [
      'STANDARD_RENTAL',     // Hợp đồng thuê tiêu chuẩn
      'SHORT_TERM_RENTAL',   // Thuê ngắn hạn (dưới 1 ngày)
      'LONG_TERM_RENTAL',    // Thuê dài hạn (trên 1 tháng)
      'HIGH_VALUE_RENTAL',   // Thuê đồ giá trị cao
      'COMMERCIAL_RENTAL',   // Thuê cho mục đích thương mại
      'EVENT_RENTAL',        // Thuê cho sự kiện
      'CUSTOM'               // Hợp đồng tùy chỉnh
    ],
    default: 'STANDARD_RENTAL'
  },
  
  templateId: String, // ID của template được sử dụng
  templateVersion: String,
  
  // Contract Content & Terms
  content: {
    title: {
      type: String,
      required: true,
      default: 'HỢP ĐỒNG CHO THUÊ TÀI SẢN'
    },
    
    // Thông tin sản phẩm trong hợp đồng
    productDetails: {
      name: {
        type: String,
        required: true
      },
      description: String,
      brand: String,
      model: String,
      serialNumber: String,
      condition: String,
      estimatedValue: Number,
      images: [String] // URLs ảnh sản phẩm
    },
    
    // Điều khoản thuê
    rentalTerms: {
      startDate: {
        type: Date,
        required: true
      },
      endDate: {
        type: Date,
        required: true
      },
      duration: {
        value: Number,
        unit: {
          type: String,
          enum: ['HOUR', 'DAY', 'WEEK', 'MONTH']
        }
      },
      rentalRate: {
        amount: {
          type: Number,
          required: true
        },
        period: {
          type: String,
          enum: ['HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY']
        },
        currency: {
          type: String,
          default: 'VND'
        }
      },
      totalAmount: {
        type: Number,
        required: true
      }
    },
    
    // Tiền cọc và bảo đảm
    deposit: {
      amount: {
        type: Number,
        required: true
      },
      percentage: Number,
      description: String,
      refundConditions: String,
      holdPeriod: Number // Số ngày giữ cọc sau khi trả đồ
    },
    
    // Điều khoản giao nhận
    deliveryTerms: {
      method: {
        type: String,
        enum: ['PICKUP', 'DELIVERY', 'MEETING_POINT']
      },
      pickupLocation: String,
      deliveryLocation: String,
      deliveryFee: Number,
      responsibilityTransfer: String, // Thời điểm chuyển giao trách nhiệm
      packagingRequirements: String
    },
    
    // Trách nhiệm và nghĩa vụ của các bên
    obligations: {
      lessorObligations: [String], // Nghĩa vụ bên cho thuê
      lesseeObligations: [String], // Nghĩa vụ bên thuê
      maintenanceResponsibility: String,
      insuranceRequirements: String
    },
    
    // Điều khoản sử dụng
    usageTerms: {
      allowedUse: [String],        // Các mục đích sử dụng được phép
      prohibitedUse: [String],     // Các hành vi bị cấm
      locationRestrictions: String, // Hạn chế về địa điểm sử dụng
      userRestrictions: String,    // Hạn chế về người sử dụng
      specialInstructions: String  // Hướng dẫn đặc biệt
    },
    
    // Điều khoản bảo hiểm
    insurance: {
      required: {
        type: Boolean,
        default: false
      },
      provider: String,
      policyNumber: String,
      coverage: {
        amount: Number,
        description: String
      },
      beneficiary: String,
      premiumResponsibility: {
        type: String,
        enum: ['LESSOR', 'LESSEE', 'SHARED']
      }
    },
    
    // Điều khoản hư hỏng và bồi thường
    damageTerms: {
      inspectionProcedure: String,
      damageAssessment: String,
      compensationMethod: String,
      normalWearDefinition: String,
      damageReporting: String,
      repairProcedure: String
    },
    
    // Điều khoản hủy hợp đồng
    cancellationTerms: {
      policy: {
        type: String,
        enum: ['FLEXIBLE', 'MODERATE', 'STRICT']
      },
      cancellationPeriod: String,
      refundPolicy: String,
      penaltyStructure: String,
      emergencyCancellation: String
    },
    
    // Điều khoản gia hạn
    extensionTerms: {
      allowed: {
        type: Boolean,
        default: true
      },
      procedure: String,
      rateAdjustment: String,
      maxExtensionPeriod: String,
      notificationRequired: String
    },
    
    // Điều khoản thanh toán
    paymentTerms: {
      method: [String],
      schedule: String,
      lateFee: {
        rate: Number,
        gracePeriod: Number
      },
      currency: {
        type: String,
        default: 'VND'
      },
      refundProcess: String
    },
    
    // Điều khoản giải quyết tranh chấp
    disputeResolution: {
      method: {
        type: String,
        enum: ['NEGOTIATION', 'MEDIATION', 'ARBITRATION', 'COURT'],
        default: 'MEDIATION'
      },
      jurisdiction: String,
      applicableLaw: String,
      mediationService: String,
      escalationProcess: String
    },
    
    // Điều khoản bất khả kháng
    forcemajeure: {
      definition: String,
      procedure: String,
      responsibilities: String,
      compensation: String
    },
    
    // Điều khoản khác
    miscellaneous: {
      entireAgreement: String,
      amendments: String,
      severability: String,
      notices: String,
      governingLaw: String
    }
  },
  
  // Digital Signatures
  signatures: {
    lessor: {
      signed: {
        type: Boolean,
        default: false
      },
      signedAt: Date,
      signatureData: String, // Base64 encoded signature
      ipAddress: String,
      userAgent: String,
      method: {
        type: String,
        enum: ['ELECTRONIC', 'DIGITAL_CERTIFICATE', 'BIOMETRIC', 'OTP']
      },
      certificateInfo: mongoose.Schema.Types.Mixed
    },
    lessee: {
      signed: {
        type: Boolean,
        default: false
      },
      signedAt: Date,
      signatureData: String,
      ipAddress: String,
      userAgent: String,
      method: {
        type: String,
        enum: ['ELECTRONIC', 'DIGITAL_CERTIFICATE', 'BIOMETRIC', 'OTP']
      },
      certificateInfo: mongoose.Schema.Types.Mixed
    },
    witness: {
      required: {
        type: Boolean,
        default: false
      },
      witnessInfo: {
        name: String,
        idNumber: String,
        signature: String,
        signedAt: Date
      }
    }
  },
  
  // Contract Status
  status: {
    type: String,
    enum: [
      'DRAFT',           // Bản nháp
      'PENDING_REVIEW',  // Chờ xem xét
      'PENDING_SIGNATURE', // Chờ ký
      'PARTIALLY_SIGNED', // Đã ký một phần
      'FULLY_SIGNED',    // Đã ký đầy đủ
      'ACTIVE',          // Đang có hiệu lực
      'EXPIRED',         // Hết hạn
      'TERMINATED',      // Chấm dứt
      'BREACHED',        // Vi phạm
      'CANCELLED'        // Hủy bỏ
    ],
    default: 'DRAFT'
  },
  
  // Contract Validity
  validity: {
    isValid: {
      type: Boolean,
      default: false
    },
    validFrom: Date,
    validUntil: Date,
    validationErrors: [String],
    legalReview: {
      required: {
        type: Boolean,
        default: false
      },
      reviewedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      reviewedAt: Date,
      approved: Boolean,
      comments: String
    }
  },
  
  // Contract Execution & Monitoring
  execution: {
    startedAt: Date,
    completedAt: Date,
    milestones: [{
      name: String,
      description: String,
      dueDate: Date,
      completedAt: Date,
      status: {
        type: String,
        enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'OVERDUE']
      },
      responsibleParty: {
        type: String,
        enum: ['LESSOR', 'LESSEE', 'BOTH']
      }
    }],
    compliance: {
      isCompliant: {
        type: Boolean,
        default: true
      },
      violations: [{
        type: String,
        description: String,
        detectedAt: Date,
        severity: {
          type: String,
          enum: ['MINOR', 'MODERATE', 'MAJOR', 'CRITICAL']
        },
        resolved: {
          type: Boolean,
          default: false
        },
        resolution: String
      }]
    }
  },
  
  // Contract Amendments & Modifications
  amendments: [{
    amendmentId: String,
    version: Number,
    description: String,
    changes: [{
      section: String,
      oldValue: mongoose.Schema.Types.Mixed,
      newValue: mongoose.Schema.Types.Mixed,
      reason: String
    }],
    initiatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    agreedBy: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      agreedAt: Date,
      signature: String
    }],
    effectiveDate: Date,
    status: {
      type: String,
      enum: ['PROPOSED', 'AGREED', 'REJECTED', 'ACTIVE']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // File Attachments
  attachments: [{
    type: {
      type: String,
      enum: ['ORIGINAL_CONTRACT', 'SIGNED_CONTRACT', 'AMENDMENT', 'SUPPORTING_DOCUMENT', 'EVIDENCE']
    },
    fileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'FileUpload'
    },
    description: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Financial Summary
  financialSummary: {
    totalContractValue: Number,
    depositAmount: Number,
    paidAmount: Number,
    outstandingAmount: Number,
    refundAmount: Number,
    penaltyAmount: Number,
    currency: {
      type: String,
      default: 'VND'
    },
    paymentSchedule: [{
      description: String,
      amount: Number,
      dueDate: Date,
      paidAt: Date,
      status: {
        type: String,
        enum: ['PENDING', 'PAID', 'OVERDUE', 'WAIVED']
      }
    }]
  },
  
  // Performance Tracking
  performance: {
    lessorRating: {
      type: Number,
      min: 1,
      max: 5
    },
    lesseeRating: {
      type: Number,
      min: 1,
      max: 5
    },
    overallSatisfaction: {
      type: Number,
      min: 1,
      max: 5
    },
    issues: [{
      type: String,
      description: String,
      reportedAt: Date,
      resolvedAt: Date,
      severity: {
        type: String,
        enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
      }
    }]
  },
  
  // Legal & Compliance
  legal: {
    jurisdiction: {
      type: String,
      default: 'Vietnam'
    },
    applicableLaw: String,
    regulatoryCompliance: [{
      regulation: String,
      status: {
        type: String,
        enum: ['COMPLIANT', 'NON_COMPLIANT', 'UNDER_REVIEW']
      },
      lastChecked: Date
    }],
    legalHold: {
      isOnHold: {
        type: Boolean,
        default: false
      },
      reason: String,
      heldSince: Date,
      holdDuration: Number
    }
  },
  
  // Notifications & Communications
  communications: [{
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    subject: String,
    message: String,
    type: {
      type: String,
      enum: ['CONTRACT_UPDATE', 'SIGNATURE_REQUEST', 'VIOLATION_NOTICE', 'REMINDER', 'TERMINATION_NOTICE']
    },
    sentAt: {
      type: Date,
      default: Date.now
    },
    readAt: Date,
    responded: {
      type: Boolean,
      default: false
    }
  }],
  
  // Metadata & Versioning
  version: {
    type: Number,
    default: 1
  },
  
  previousVersions: [{
    version: Number,
    contractData: mongoose.Schema.Types.Mixed,
    changedAt: Date,
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    changeReason: String
  }],
  
  // Auto-renewal
  autoRenewal: {
    enabled: {
      type: Boolean,
      default: false
    },
    renewalPeriod: {
      value: Number,
      unit: {
        type: String,
        enum: ['DAY', 'WEEK', 'MONTH', 'YEAR']
      }
    },
    renewalRate: Number,
    maxRenewals: Number,
    currentRenewals: {
      type: Number,
      default: 0
    },
    nextRenewalDate: Date,
    renewalNotificationDays: {
      type: Number,
      default: 7
    }
  },
  
  // Termination Information
  termination: {
    terminatedAt: Date,
    terminatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      enum: [
        'NATURAL_EXPIRY',
        'MUTUAL_AGREEMENT',
        'BREACH_OF_CONTRACT',
        'NON_PAYMENT',
        'FORCE_MAJEURE',
        'EARLY_TERMINATION',
        'CANCELLATION'
      ]
    },
    terminationNotice: String,
    noticePeriod: Number, // days
    penaltyApplied: {
      type: Boolean,
      default: false
    },
    penaltyAmount: Number,
    refundProcessed: {
      type: Boolean,
      default: false
    },
    finalSettlement: {
      amount: Number,
      settledAt: Date,
      notes: String
    }
  },
  
  // Tags & Categories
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
    category: {
      type: String,
      enum: ['GENERAL', 'LEGAL', 'FINANCIAL', 'PERFORMANCE', 'RISK']
    }
  }],
  
  // Soft Delete
  deletedAt: Date,
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  deletionReason: String
}, {
  timestamps: true,
  collection: 'contracts'
});

// Indexes
contractSchema.index({ contractId: 1 }, { unique: true });
contractSchema.index({ contractNumber: 1 }, { unique: true });
contractSchema.index({ order: 1 });
contractSchema.index({ lessor: 1, status: 1 });
contractSchema.index({ lessee: 1, status: 1 });
contractSchema.index({ status: 1, 'validity.validUntil': 1 });
contractSchema.index({ contractType: 1, createdAt: -1 });
contractSchema.index({ 'content.rentalTerms.startDate': 1, 'content.rentalTerms.endDate': 1 });
contractSchema.index({ 'signatures.lessor.signed': 1, 'signatures.lessee.signed': 1 });
contractSchema.index({ 'autoRenewal.nextRenewalDate': 1, 'autoRenewal.enabled': 1 });
contractSchema.index({ createdAt: -1 });

// Virtual for contract duration
contractSchema.virtual('contractDuration').get(function() {
  if (this.content.rentalTerms.startDate && this.content.rentalTerms.endDate) {
    return Math.ceil((this.content.rentalTerms.endDate - this.content.rentalTerms.startDate) / (1000 * 60 * 60 * 24));
  }
  return 0;
});

// Virtual for is fully signed
contractSchema.virtual('isFullySigned').get(function() {
  return this.signatures.lessor.signed && this.signatures.lessee.signed;
});

// Virtual for days until expiry
contractSchema.virtual('daysUntilExpiry').get(function() {
  if (this.validity.validUntil) {
    return Math.ceil((this.validity.validUntil - new Date()) / (1000 * 60 * 60 * 24));
  }
  return null;
});

// Virtual for is active
contractSchema.virtual('isActive').get(function() {
  return this.status === 'ACTIVE' && 
         this.validity.isValid && 
         this.validity.validUntil > new Date();
});

// Method to check if contract can be signed by user
contractSchema.methods.canSignBy = function(userId) {
  if (this.lessor.toString() === userId.toString()) {
    return !this.signatures.lessor.signed;
  }
  if (this.lessee.toString() === userId.toString()) {
    return !this.signatures.lessee.signed;
  }
  return false;
};

// Method to sign contract
contractSchema.methods.signContract = function(userId, signatureData, ipAddress, userAgent) {
  const signatureInfo = {
    signed: true,
    signedAt: new Date(),
    signatureData: signatureData,
    ipAddress: ipAddress,
    userAgent: userAgent,
    method: 'ELECTRONIC'
  };
  
  if (this.lessor.toString() === userId.toString()) {
    this.signatures.lessor = { ...this.signatures.lessor, ...signatureInfo };
  } else if (this.lessee.toString() === userId.toString()) {
    this.signatures.lessee = { ...this.signatures.lessee, ...signatureInfo };
  } else {
    throw new Error('User not authorized to sign this contract');
  }
  
  // Update status if both parties have signed
  if (this.signatures.lessor.signed && this.signatures.lessee.signed) {
    this.status = 'FULLY_SIGNED';
    this.validity.isValid = true;
    this.validity.validFrom = new Date();
  } else {
    this.status = 'PARTIALLY_SIGNED';
  }
  
  return this.save();
};

// Method to activate contract
contractSchema.methods.activate = function() {
  if (!this.isFullySigned) {
    throw new Error('Contract must be fully signed before activation');
  }
  
  this.status = 'ACTIVE';
  this.execution.startedAt = new Date();
  
  return this.save();
};

// Method to terminate contract
contractSchema.methods.terminate = function(terminatedBy, reason, penaltyAmount = 0) {
  this.status = 'TERMINATED';
  this.termination = {
    terminatedAt: new Date(),
    terminatedBy: terminatedBy,
    reason: reason,
    penaltyAmount: penaltyAmount,
    penaltyApplied: penaltyAmount > 0
  };
  
  return this.save();
};

// Method to add amendment
contractSchema.methods.addAmendment = function(description, changes, initiatedBy) {
  const amendment = {
    amendmentId: this.constructor.generateAmendmentId(),
    version: this.amendments.length + 1,
    description: description,
    changes: changes,
    initiatedBy: initiatedBy,
    status: 'PROPOSED'
  };
  
  this.amendments.push(amendment);
  return this.save();
};

// Static method to generate contract ID
contractSchema.statics.generateContractId = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `CON${year}${month}${day}${random}`;
};

// Static method to generate contract number
contractSchema.statics.generateContractNumber = function() {
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const time = now.getTime().toString().slice(-6);
  
  return `PIRA-${year}${month}${day}-${time}`;
};

// Static method to generate amendment ID
contractSchema.statics.generateAmendmentId = function() {
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `AMD${Date.now()}${random}`;
};

// Static method to find expiring contracts
contractSchema.statics.findExpiringContracts = function(days = 7) {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + days);
  
  return this.find({
    status: 'ACTIVE',
    'validity.validUntil': { 
      $gte: new Date(), 
      $lte: futureDate 
    }
  });
};

// Pre-save middleware
contractSchema.pre('save', function(next) {
  // Generate contract ID and number for new contracts
  if (this.isNew) {
    if (!this.contractId) {
      this.contractId = this.constructor.generateContractId();
    }
    if (!this.contractNumber) {
      this.contractNumber = this.constructor.generateContractNumber();
    }
  }
  
  // Set validity dates when contract becomes active
  if (this.isModified('status') && this.status === 'ACTIVE') {
    if (!this.validity.validFrom) {
      this.validity.validFrom = this.content.rentalTerms.startDate || new Date();
    }
    if (!this.validity.validUntil) {
      this.validity.validUntil = this.content.rentalTerms.endDate;
    }
  }
  
  // Calculate total contract value
  if (this.isModified('content.rentalTerms') || this.isNew) {
    this.financialSummary.totalContractValue = this.content.rentalTerms.totalAmount;
    this.financialSummary.depositAmount = this.content.deposit.amount;
  }
  
  next();
});

module.exports = mongoose.model('Contract', contractSchema);
