# DETAILED WORKFLOWS - PERSONAL ITEM RENTAL APPLICATION
*Technology Stack: MongoDB, Node.js, React*

## 1. USER REGISTRATION & VERIFICATION WORKFLOW

### 1.1 Renter Registration Flow
```mermaid
graph TD
    A[Start Registration] --> B[Fill Basic Info]
    B --> C[Email Verification]
    C --> D[Phone Verification]
    D --> E[Upload CCCD Documents]
    E --> F[AI Document Verification]
    F --> G{AI Verification Result}
    G -->|Pass| H[Account Approved]
    G -->|Fail| I[Manual Review Required]
    I --> J{Admin Review}
    J -->|Approve| H
    J -->|Reject| K[Account Rejected]
    H --> L[Welcome Email & Setup Profile]
    L --> M[Can Start Browsing & Renting]
```

**Detailed Steps:**
1. **Basic Registration**
   - Email, phone number, password
   - Accept terms & conditions
   - Initial account creation with status "PENDING"

2. **Email Verification**
   - Send verification email with token
   - User clicks verification link
   - Mark email as verified

3. **Phone Verification**
   - Send SMS with 6-digit OTP
   - User enters OTP code
   - Mark phone as verified

4. **CCCD Upload & Verification**
   - Upload front and back of CCCD
   - Upload selfie with CCCD
   - AI OCR extraction of data
   - Face matching verification
   - Cross-check with government database (if available)

5. **Account Activation**
   - Update account status to "ACTIVE"
   - Initialize wallet with 0 balance
   - Send welcome notification
   - Credit score starts at 100

### 1.2 Owner Registration Flow
```mermaid
graph TD
    A[Start Owner Registration] --> B[Complete Renter Flow]
    B --> C[Additional Business Info]
    C --> D[Bank Account Verification]
    D --> E[Upload Additional Documents]
    E --> F[Admin Review]
    F --> G{Admin Approval}
    G -->|Approve| H[Owner Account Activated]
    G -->|Reject| I[Request More Info]
    I --> J[User Provides Info]
    J --> F
    H --> K[Can Start Listing Products]
```

**Additional Owner Requirements:**
- Business license (if applicable)
- Tax identification number
- Bank account verification
- Enhanced background check
- Initial product listing guidelines tutorial

### 1.3 Shipper Registration Flow
```mermaid
graph TD
    A[Admin Creates Shipper Account] --> B[Employee Receives Credentials]
    B --> C[Complete Profile Setup]
    C --> D[Vehicle Registration]
    D --> E[License Verification]
    E --> F[Area Assignment]
    F --> G[Training Completion]
    G --> H[Shipper Account Active]
```

## 2. PRODUCT LISTING & MANAGEMENT WORKFLOW

### 2.1 Product Creation Flow
```mermaid
graph TD
    A[Owner Starts Product Listing] --> B[Fill Product Details]
    B --> C[Upload Images & Videos]
    C --> D[Set Pricing & Availability]
    D --> E[Define Rental Rules]
    E --> F[Set Location & Delivery Options]
    F --> G[Submit for Review]
    G --> H[AI Content Moderation]
    H --> I{AI Review Result}
    I -->|Pass| J[Auto-Approve & Publish]
    I -->|Flag| K[Queue for Manual Review]
    K --> L{Admin Review}
    L -->|Approve| M[Publish Product]
    L -->|Request Changes| N[Send Feedback to Owner]
    L -->|Reject| O[Reject with Reason]
    N --> P[Owner Makes Changes]
    P --> G
    O --> Q[Product Rejected]
    J --> R[Product Live & Searchable]
    M --> R
```

**Product Information Required:**
- Basic details (title, description, category)
- Technical specifications
- Condition assessment with photos
- Estimated value for insurance
- Multiple high-quality images
- Optional video demonstration
- Pricing structure (hourly/daily/weekly/monthly)
- Security deposit amount
- Rental terms and conditions
- Availability calendar
- Pickup location
- Delivery options and fees

### 2.2 AI Content Moderation Process
```javascript
// AI Moderation Checks
const aiModerationChecks = {
  imageAnalysis: {
    inappropriateContent: 'NSFW, violence, illegal items',
    qualityCheck: 'Blur, darkness, relevance to product',
    duplicateDetection: 'Reverse image search for stolen content'
  },
  textAnalysis: {
    contentPolicy: 'Prohibited items, misleading claims',
    languageDetection: 'Vietnamese/English content preference',
    sentimentAnalysis: 'Professional vs. suspicious descriptions',
    priceAnalysis: 'Reasonable pricing vs. potential scams'
  },
  riskAssessment: {
    ownerHistory: 'Previous violations, success rate',
    productCategory: 'High-risk categories require manual review',
    valueEstimate: 'Cross-check with market prices'
  }
}
```

### 2.3 Product Status Management
```mermaid
graph TD
    A[DRAFT] --> B[PENDING_APPROVAL]
    B --> C[ACTIVE]
    B --> D[REJECTED]
    C --> E[INACTIVE]
    C --> F[SUSPENDED]
    E --> C
    F --> G{Admin Review}
    G --> C
    G --> H[DELETED]
    D --> I[Owner Revision]
    I --> B
```

## 3. ORDER WORKFLOW & RENTAL PROCESS

### 3.1 Enhanced Rental Request Flow
```mermaid
graph TD
    A[Renter Browses Products] --> B[Apply Filters & Search]
    B --> C[View Product Details]
    C --> D[Check Availability Calendar]
    D --> E[Select Dates & Quantity]
    E --> F[Calculate Total Cost]
    F --> G{Multiple Products from Different Owners}
    G -->|Yes| H[Create Separate Orders per Owner]
    G -->|No| I[Single Order Creation]
    H --> J[Generate Order Numbers]
    I --> J
    J --> K[Choose Payment Option]
    K --> L{Payment Method}
    L -->|Pay Now| M[Process Payment]
    L -->|Pay on Delivery| N[Reserve Funds]
    M --> O{Payment Success}
    O -->|Success| P[Orders Created - PENDING_APPROVAL]
    O -->|Failed| Q[Show Error & Retry Options]
    N --> P
    P --> R[Send Notifications to All Owners]
    R --> S[Start 24h Approval Timer]
```

**Enhanced Features:**
- **Multi-vendor cart**: Automatic separation of orders by owner
- **Smart pricing**: Dynamic pricing based on rental duration
- **Availability conflict detection**: Real-time inventory checking
- **Payment flexibility**: Pay now vs. pay on delivery options
- **Automatic reminders**: Owner approval timeout handling

### 3.2 Owner Decision Process
```mermaid
graph TD
    A[Owner Receives Rental Request] --> B[View Renter Profile]
    B --> C[Check Renter Credit Score]
    C --> D[Review Renter History]
    D --> E[Assess Risk Level]
    E --> F{Decision}
    F -->|Approve| G[Send Approval]
    F -->|Reject| H[Send Rejection with Reason]
    F -->|Request More Info| I[Ask for Additional Details]
    G --> J[Block Inventory Dates]
    J --> K[Order Status: APPROVED]
    H --> L[Order Status: REJECTED]
    I --> M[Wait for Renter Response]
    M --> N{Renter Responds}
    N -->|Yes| O[Review Response]
    N -->|No after 48h| P[Auto-reject Order]
    O --> F
```

**Owner Decision Factors:**
- Renter's credit score and history
- Product value vs. deposit amount
- Rental duration and dates
- Delivery distance
- Special requirements or conditions

### 3.3 Advanced Payment Processing
```mermaid
graph TD
    A[Payment Required] --> B{Payment Method}
    B -->|VNPay| C[VNPay Gateway Integration]
    B -->|MoMo E-wallet| D[MoMo API Integration]
    B -->|ZaloPay| E[ZaloPay Gateway]
    B -->|Banking Transfer| F[Manual Bank Verification]
    B -->|Internal Wallet| G[Wallet Balance Check]
    B -->|COD| H[Cash on Delivery Setup]
    
    C --> I[Gateway Processing]
    D --> I
    E --> I
    F --> J[Admin Bank Verification]
    G --> K{Sufficient Balance}
    K -->|Yes| L[Instant Deduction]
    K -->|No| M[Insufficient Funds Error]
    H --> N[Set COD Flag]
    
    I --> O{Gateway Response}
    O -->|Success| P[Payment Confirmed]
    O -->|Failed| Q[Payment Failed - Retry Options]
    
    J --> R{Bank Confirmation}
    R -->|Confirmed| P
    R -->|Pending| S[Manual Review Required]
    
    L --> P
    N --> T[Prepare for COD Collection]
    P --> U[Update Order Status]
    P --> V[Allocate Funds: Owner/Platform/Escrow]
```

### 3.4 Comprehensive Delivery Process
```mermaid
graph TD
    A[Order Payment Confirmed] --> B[Calculate Optimal Route]
    B --> C[Auto-assign Best Shipper]
    C --> D[Shipper Notification]
    D --> E{Shipper Accepts}
    E -->|Accept| F[Confirm Pickup Appointment]
    E -->|Decline| G[Reassign to Next Shipper]
    F --> H[Shipper Travels to Owner]
    H --> I[Verify Owner Identity]
    I --> J[Product Inspection Checklist]
    J --> K[Photo Documentation - Before]
    K --> L[Apply Security Seal with QR Code]
    L --> M[Digital Pickup Receipt]
    M --> N[Owner Digital Signature]
    N --> O[GPS Location Confirmation]
    O --> P[Order Status: PICKED_UP]
    P --> Q[Real-time Tracking to Renter]
    Q --> R[Arrival at Renter Location]
    R --> S[Identity Verification Process]
    S --> T[Present Digital Rental Contract]
    T --> U[Renter Product Inspection]
    U --> V{Inspection Result}
    V -->|Accept| W[Sign Contract & Take Evidence Photos/Videos]
    V -->|Reject| X[Document Issues & Return to Owner]
    W --> Y[Process COD Payment if Required]
    Y --> Z[Renter Digital Signature]
    Z --> AA[GPS Delivery Confirmation]
    AA --> BB[Order Status: DELIVERED]
    BB --> CC[Rental Period Officially Starts]
    X --> DD[Handle Return/Dispute Process]
```

**Enhanced Delivery Features:**
- **Smart shipper matching**: AI-powered assignment based on location, capacity, rating
- **Digital documentation**: All paperwork handled electronically
- **Quality assurance**: Mandatory photo/video evidence at each step
- **Real-time tracking**: GPS tracking throughout delivery process
- **Multi-language support**: Contract and interface in Vietnamese/English

### 3.5 Smart Return Process
```mermaid
graph TD
    A[Return Date - 24h] --> B[Send Return Reminders]
    B --> C[Auto-schedule Return Pickup]
    C --> D[Confirm Return Appointment]
    D --> E[Shipper Arrives at Renter]
    E --> F[Verify QR Security Seal]
    F --> G{Seal Status}
    G -->|Intact| H[Standard Return Process]
    G -->|Broken/Missing| I[Security Breach Protocol]
    H --> J[Product Condition Assessment]
    J --> K[Compare with Pickup Photos]
    K --> L{Condition Comparison}
    L -->|Same/Better| M[Accept Return]
    L -->|Damaged| N[Document Damage]
    L -->|Missing Parts| O[Document Missing Items]
    M --> P[Remove Security Seal]
    P --> Q[Renter Signs Return Receipt]
    Q --> R[Transport to Owner]
    R --> S[Owner Final Inspection]
    S --> T{Owner Assessment}
    T -->|Accept| U[Release Full Deposit]
    T -->|Dispute Damage| V[Initiate Damage Assessment]
    N --> W[Calculate Damage Costs]
    O --> X[Calculate Replacement Costs]
    W --> Y[Deduct from Deposit]
    X --> Y
    Y --> Z{Deposit Sufficient}
    Z -->|Yes| AA[Complete Transaction]
    Z -->|No| BB[Request Additional Payment]
    U --> CC[Order Status: COMPLETED]
    AA --> CC
    I --> DD[Security Investigation]
```

**Advanced Return Features:**
- **Predictive scheduling**: AI predicts optimal return pickup times
- **Condition AI analysis**: Computer vision assists damage assessment
- **Automated cost calculation**: Instant damage/replacement cost estimates
- **Dispute prevention**: Clear documentation reduces conflicts

### 3.6 Late Return & Extension Handling
```mermaid
graph TD
    A[Return Due Time Passed] --> B[Automatic Late Fee Calculation]
    B --> C[Send Immediate Late Notice]
    C --> D[2-hour Grace Period]
    D --> E{Renter Response}
    E -->|Contact & Return Soon| F[Apply Standard Late Fee]
    E -->|Request Extension| G[Extension Request Process]
    E -->|No Response| H[Escalation Protocol]
    
    G --> I[Check Owner Availability]
    I --> J{Owner Available}
    J -->|Yes| K[Negotiate Extension Terms]
    J -->|No| L[Decline Extension]
    K --> M{Agreement Reached}
    M -->|Yes| N[Update Contract & Fees]
    M -->|No| O[Standard Late Penalty]
    
    H --> P[Admin Intervention]
    P --> Q[Attempt Contact via All Channels]
    Q --> R{Contact Successful}
    R -->|Yes| S[Arrange Immediate Return]
    R -->|No after 24h| T[Report as Potential Theft]
    
    F --> U[Continue Return Process]
    N --> U
    O --> U
    S --> U
    T --> V[Legal Action Protocol]
```

## 4. PAYMENT & FINANCIAL MANAGEMENT

### 4.1 Advanced Payment Architecture
```mermaid
graph TD
    A[Payment Trigger] --> B[Payment Service Router]
    B --> C{Amount & Method}
    C -->|Small Amount + Wallet| D[Instant Wallet Payment]
    C -->|Large Amount + Gateway| E[External Gateway]
    C -->|COD| F[Cash Collection Service]
    
    D --> G[Wallet Transaction]
    E --> H[Gateway Processing]
    F --> I[Shipper Cash Collection]
    
    G --> J[Balance Update]
    H --> K[Webhook Handler]
    I --> L[Cash Verification]
    
    J --> M[Transaction Complete]
    K --> N{Webhook Status}
    N -->|Success| M
    N -->|Failed| O[Payment Failed Handler]
    L --> P{Cash Verified}
    P -->|Yes| M
    P -->|No| Q[Cash Dispute Process]
    
    M --> R[Fund Allocation]
    R --> S[Owner Account: 85%]
    R --> T[Platform Fee: 10%]
    R --> U[Shipper Fee: 5%]
```

### 4.2 Dynamic Pricing Engine
```javascript
// Dynamic Pricing Factors
const pricingFactors = {
  basePricing: {
    ownerSetPrice: 'Base price set by owner',
    categoryMultiplier: 'Category-based adjustments',
    seasonalAdjustment: 'Holiday/event surcharges'
  },
  
  demandFactors: {
    bookingVelocity: 'How quickly similar items are booked',
    inventoryLevel: 'Scarcity factor',
    competitorPricing: 'Market price comparison',
    userDemandHistory: 'Personal usage patterns'
  },
  
  riskFactors: {
    renterCreditScore: 'Credit-based pricing adjustment',
    productValue: 'High-value item surcharge',
    rentalDuration: 'Long-term discount',
    deliveryDistance: 'Distance-based delivery fees'
  },
  
  promotionalFactors: {
    firstTimeUser: 'New user discounts',
    loyaltyDiscount: 'Repeat customer benefits',
    bulkDiscount: 'Multiple item discounts',
    referralBonus: 'Referral program benefits'
  }
}
```

### 4.3 Comprehensive Wallet System
```mermaid
graph TD
    A[Wallet Operations] --> B[Balance Management]
    B --> C[Available Balance]
    B --> D[Frozen Balance - Deposits]
    B --> E[Pending Balance - Processing]
    
    A --> F[Transaction Types]
    F --> G[Incoming]
    F --> H[Outgoing]
    
    G --> I[Rental Payments Received]
    G --> J[Deposit Returns]
    G --> K[Top-up Payments]
    G --> L[Refunds]
    
    H --> M[Rental Payments Made]
    H --> N[Deposits Held]
    H --> O[Withdrawals]
    H --> P[Platform Fees]
    
    A --> Q[Security Features]
    Q --> R[Transaction Limits]
    Q --> S[Fraud Detection]
    Q --> T[Two-Factor Auth]
    Q --> U[Transaction Audit Trail]
```

### 4.4 Automated Withdrawal Processing
```mermaid
graph TD
    A[Withdrawal Request] --> B[Eligibility Check]
    B --> C{Check Criteria}
    C -->|Min Balance| D[Sufficient Funds Check]
    C -->|Verification| E[Account Verification Status]
    C -->|Limits| F[Daily/Monthly Limit Check]
    
    D --> G{Funds Available}
    G -->|No| H[Insufficient Funds Error]
    G -->|Yes| I[Continue Processing]
    
    E --> J{Verified Account}
    J -->|No| K[Request Verification]
    J -->|Yes| I
    
    F --> L{Within Limits}
    L -->|No| M[Limit Exceeded Error]
    L -->|Yes| I
    
    I --> N[Risk Assessment]
    N --> O{Risk Level}
    O -->|Low| P[Auto-approve]
    O -->|Medium| Q[Admin Review Queue]
    O -->|High| R[Enhanced Verification]
    
    P --> S[Process Bank Transfer]
    Q --> T[Manual Admin Review]
    R --> U[Additional Documentation Required]
    
    S --> V{Transfer Status}
    V -->|Success| W[Update Wallet & Notify]
    V -->|Failed| X[Retry Mechanism]
    
    T --> Y{Admin Decision}
    Y -->|Approve| S
    Y -->|Reject| Z[Rejection Notice]
```

## 5. SHIPPER OPERATIONS & LOGISTICS

### 5.1 AI-Powered Shipper Assignment
```javascript
// Shipper Assignment Algorithm
const shipperAssignment = {
  dataCollection: {
    availableShippers: 'Shippers currently active and available',
    shipperLocation: 'Real-time GPS coordinates',
    orderLocation: 'Pickup and delivery coordinates',
    shipperCapacity: 'Current workload and capacity',
    shipperRating: 'Performance metrics and customer ratings',
    vehicleType: 'Match vehicle to product requirements',
    trafficData: 'Real-time traffic and route optimization'
  },
  
  scoringFactors: {
    proximity: {
      weight: 0.35,
      calculation: 'Distance to pickup location'
    },
    availability: {
      weight: 0.25,
      calculation: 'Current workload percentage'
    },
    performance: {
      weight: 0.20,
      calculation: 'Historical success rate and rating'
    },
    efficiency: {
      weight: 0.15,
      calculation: 'Average completion time vs. estimated'
    },
    specialization: {
      weight: 0.05,
      calculation: 'Experience with product category'
    }
  },
  
  assignmentProcess: {
    1: 'Filter shippers by availability and area coverage',
    2: 'Calculate composite score for each eligible shipper',
    3: 'Rank shippers by score (highest first)',
    4: 'Send assignment to top-ranked shipper',
    5: 'If declined within 3 minutes, move to next',
    6: 'If all top 3 decline, escalate to admin',
    7: 'Admin can manually assign or adjust parameters'
  }
}
```

### 5.2 Advanced Route Optimization
```mermaid
graph TD
    A[Multiple Delivery Assignments] --> B[Collect All Addresses]
    B --> C[Get Real-time Traffic Data]
    C --> D[Calculate Distance Matrix]
    D --> E[Apply Route Optimization Algorithm]
    E --> F[Generate Optimal Route]
    F --> G[Consider Time Windows]
    G --> H[Factor in Special Requirements]
    H --> I[Create Delivery Schedule]
    I --> J[Send Route to Shipper]
    J --> K[Real-time Route Adjustment]
    K --> L{Traffic/Issues Detected}
    L -->|Yes| M[Recalculate Route]
    L -->|No| N[Continue Current Route]
    M --> O[Send Updated Directions]
    O --> N
    N --> P[Complete All Deliveries]
```

### 5.3 Quality Control & Performance Monitoring
```mermaid
graph TD
    A[Shipper Performance Tracking] --> B[Delivery Metrics]
    B --> C[On-time Rate]
    B --> D[Customer Satisfaction]
    B --> E[Issue Resolution]
    B --> F[Route Efficiency]
    
    A --> G[Quality Assurance]
    G --> H[Photo Verification]
    G --> I[GPS Tracking Accuracy]
    G --> J[Documentation Completeness]
    G --> K[Customer Feedback]
    
    A --> L[Performance Scoring]
    L --> M[Weekly Performance Review]
    M --> N{Performance Level}
    N -->|Excellent| O[Bonus Eligibility]
    N -->|Good| P[Standard Operations]
    N -->|Below Standard| Q[Training Required]
    N -->|Poor| R[Performance Improvement Plan]
    
    O --> S[Continue Operations]
    P --> S
    Q --> T[Additional Training]
    R --> U[30-day Improvement Period]
    T --> S
    U --> V{Improvement Shown}
    V -->|Yes| S
    V -->|No| W[Employment Review]
```

## 6. ADMIN OPERATIONS & SYSTEM MANAGEMENT

### 6.1 Comprehensive Admin Dashboard
```mermaid
graph TD
    A[Admin Login] --> B[Dashboard Overview]
    B --> C[Real-time Metrics]
    C --> D[Active Orders]
    C --> E[Revenue Today]
    C --> F[User Activity]
    C --> G[System Health]
    
    B --> H[Daily Tasks]
    H --> I[Pending Verifications]
    H --> J[Product Approvals]
    H --> K[Dispute Resolution]
    H --> L[Withdrawal Requests]
    
    B --> M[Alerts & Notifications]
    M --> N[System Issues]
    M --> O[High-Priority Disputes]
    M --> P[Payment Failures]
    M --> Q[Security Alerts]
    
    B --> R[Management Tools]
    R --> S[User Management]
    R --> T[Content Moderation]
    R --> U[Financial Operations]
    R --> V[System Configuration]
```

### 6.2 Automated AI Content Moderation
```javascript
// AI Content Moderation Pipeline
const contentModerationPipeline = {
  imageModeration: {
    nsfwDetection: {
      model: 'NSFW classifier',
      threshold: 0.8,
      action: 'Auto-reject if confidence > 80%'
    },
    objectDetection: {
      model: 'YOLO/RetinaNet for prohibited items',
      prohibitedItems: ['weapons', 'drugs', 'counterfeit', 'adult_content'],
      action: 'Flag for manual review'
    },
    qualityAssessment: {
      factors: ['blur', 'brightness', 'contrast', 'resolution'],
      minQuality: 0.7,
      action: 'Request better images if below threshold'
    },
    duplicateDetection: {
      method: 'Perceptual hashing + reverse image search',
      action: 'Flag potential stolen content'
    }
  },
  
  textModeration: {
    languageDetection: {
      preferredLanguages: ['vi', 'en'],
      action: 'Flag unusual languages for review'
    },
    sentimentAnalysis: {
      model: 'BERT-based Vietnamese sentiment model',
      redFlags: ['negative_sentiment', 'suspicious_claims'],
      action: 'Queue for manual review'
    },
    priceValidation: {
      marketComparison: 'Compare with similar products',
      outlierThreshold: '3 standard deviations',
      action: 'Flag unreasonable pricing'
    },
    policyCompliance: {
      prohibitedTerms: ['stolen', 'fake', 'replica', 'damaged'],
      action: 'Auto-flag policy violations'
    }
  },
  
  riskAssessment: {
    ownerProfile: {
      factors: ['account_age', 'verification_status', 'previous_violations'],
      riskScore: 'Composite score 0-100',
      action: 'Higher risk = manual review required'
    },
    productCategory: {
      highRiskCategories: ['electronics', 'vehicles', 'jewelry'],
      action: 'Always require manual approval'
    }
  }
}
```

### 6.3 Advanced Dispute Resolution System
```mermaid
graph TD
    A[Dispute Filed] --> B[Auto-categorization]
    B --> C{Dispute Type}
    C -->|Damage| D[Damage Assessment Protocol]
    C -->|Missing| E[Missing Item Protocol]
    C -->|Service| F[Service Quality Review]
    C -->|Payment| G[Payment Issue Investigation]
    
    D --> H[Request Evidence from Both Parties]
    E --> H
    F --> H
    G --> H
    
    H --> I[AI-Assisted Evidence Analysis]
    I --> J[Generate Preliminary Assessment]
    J --> K[Assign to Specialist Admin]
    K --> L[Admin Reviews All Evidence]
    L --> M[Attempt Automated Resolution]
    M --> N{Auto-resolution Possible}
    N -->|Yes| O[Execute Resolution]
    N -->|No| P[Manual Mediation Required]
    
    O --> Q[Monitor Satisfaction]
    P --> R[Contact Both Parties]
    R --> S[Facilitate Negotiation]
    S --> T{Agreement Reached}
    T -->|Yes| U[Document Agreement]
    T -->|No| V[Admin Arbitration]
    
    U --> W[Execute Resolution]
    V --> X[Final Administrative Decision]
    X --> W
    W --> Y[Case Closed]
    
    Q --> Z{Satisfaction Score}
    Z -->|High| Y
    Z -->|Low| AA[Escalate to Senior Admin]
```

### 6.4 Financial Operations Management
```mermaid
graph TD
    A[Financial Operations] --> B[Daily Reconciliation]
    B --> C[Gateway Transaction Matching]
    B --> D[Wallet Balance Verification]
    B --> E[Commission Calculation]
    
    A --> F[Withdrawal Processing]
    F --> G[Auto-approve Low Risk]
    F --> H[Manual Review Medium Risk]
    F --> I[Enhanced Verification High Risk]
    
    A --> J[Revenue Analytics]
    J --> K[Transaction Volume]
    J --> L[Revenue by Category]
    J --> M[User Acquisition Cost]
    J --> N[Lifetime Value Analysis]
    
    A --> O[Risk Management]
    O --> P[Fraud Detection]
    O --> Q[Chargeback Management]
    O --> R[Compliance Monitoring]
    
    P --> S[Machine Learning Models]
    S --> T[Transaction Pattern Analysis]
    S --> U[User Behavior Analysis]
    S --> V[Device Fingerprinting]
```

## 7. ADVANCED NOTIFICATION SYSTEM

### 7.1 Intelligent Notification Engine
```javascript
// Smart Notification System
const notificationEngine = {
  userSegmentation: {
    renterSegments: ['new_users', 'active_renters', 'dormant_users', 'high_value'],
    ownerSegments: ['new_owners', 'active_owners', 'top_performers', 'low_activity'],
    customSegments: 'Based on behavior, location, preferences'
  },
  
  messagingStrategy: {
    timing: {
      optimal_hours: 'User-specific based on activity patterns',
      timezone_adjustment: 'Automatic timezone detection',
      quiet_hours: 'Respect user-defined quiet periods',
      frequency_capping: 'Prevent notification fatigue'
    },
    
    personalization: {
      content_adaptation: 'Personalize based on user preferences',
      language_selection: 'Vietnamese/English based on profile',
      channel_optimization: 'Choose best channel per user',
      urgency_classification: 'Appropriate priority levels'
    },
    
    behavioral_triggers: {
      cart_abandonment: 'Remind about incomplete bookings',
      return_reminders: 'Proactive return scheduling',
      reactivation: 'Win back dormant users',
      upselling: 'Suggest complementary products'
    }
  },
  
  deliveryOptimization: {
    channel_selection: {
      push: 'Real-time urgent notifications',
      email: 'Detailed information and summaries',
      sms: 'Critical alerts and OTPs',
      in_app: 'User-initiated information'
    },
    
    failover_logic: {
      primary_failure: 'Automatic channel switching',
      delivery_confirmation: 'Track delivery success rates',
      retry_mechanism: 'Smart retry with backoff'
    }
  }
}
```

### 7.2 Proactive Notification Workflows
```mermaid
graph TD
    A[Event Detection] --> B[User Context Analysis]
    B --> C{Notification Type}
    C -->|Urgent| D[Immediate Multi-channel Delivery]
    C -->|Important| E[Optimal Timing Calculation]
    C -->|Informational| F[Batch with Other Updates]
    
    D --> G[Push + SMS + Email]
    E --> H[Schedule for Optimal Time]
    F --> I[Daily/Weekly Digest]
    
    G --> J[Delivery Tracking]
    H --> K[Send at Scheduled Time]
    I --> L[Periodic Batch Send]
    
    J --> M{Delivery Success}
    K --> M
    L --> M
    
    M -->|Success| N[Mark as Delivered]
    M -->|Failed| O[Retry Logic]
    O --> P[Try Alternative Channel]
    P --> Q{Max Retries Reached}
    Q -->|No| O
    Q -->|Yes| R[Mark as Failed]
    
    N --> S[Track Engagement]
    S --> T[Update User Preferences]
    T --> U[Improve Future Notifications]
```

## 8. COMPREHENSIVE QUALITY ASSURANCE

### 8.1 Multi-Layer Quality Control
```mermaid
graph TD
    A[Quality Assurance System] --> B[Automated Checks]
    B --> C[AI Content Analysis]
    B --> D[System Health Monitoring]
    B --> E[Performance Metrics]
    
    A --> F[Manual Reviews]
    F --> G[Admin Product Approval]
    F --> H[Dispute Resolution]
    F --> I[Customer Service]
    
    A --> J[User Feedback Integration]
    J --> K[Review Analysis]
    J --> L[Rating Aggregation]
    J --> M[Complaint Tracking]
    
    A --> N[Continuous Improvement]
    N --> O[A/B Testing]
    N --> P[Process Optimization]
    N --> Q[Policy Updates]
    
    C --> R[Quality Score Calculation]
    G --> R
    K --> R
    R --> S{Quality Threshold}
    S -->|Pass| T[Maintain/Promote]
    S -->|Fail| U[Investigate/Improve]
```

### 8.2 Performance Monitoring & Analytics
```javascript
// Comprehensive Metrics Dashboard
const performanceMetrics = {
  userExperience: {
    page_load_times: 'Frontend performance tracking',
    api_response_times: 'Backend service monitoring',
    error_rates: 'Application error tracking',
    user_satisfaction: 'NPS scores and feedback analysis'
  },
  
  businessMetrics: {
    conversion_rates: 'Visitor to customer conversion',
    booking_completion: 'Order completion rates',
    revenue_per_user: 'Financial performance per user',
    churn_rates: 'User retention analysis'
  },
  
  operationalMetrics: {
    delivery_success_rates: 'Logistics performance',
    dispute_resolution_time: 'Customer service efficiency',
    platform_uptime: 'System availability',
    security_incidents: 'Security event tracking'
  },
  
  predictiveAnalytics: {
    demand_forecasting: 'Predict peak usage periods',
    churn_prediction: 'Identify at-risk users',
    fraud_detection: 'Anomaly detection systems',
    inventory_optimization: 'Product availability optimization'
  }
}
```

This comprehensive workflow documentation provides detailed implementation guidelines for the Personal Item Rental Application using MongoDB, Node.js, and React. Each workflow includes modern best practices, error handling, automation, and scalability considerations.

## 1. RENTER WORKFLOW (Người thuê đồ)

### 1.1 Đăng ký và Xác thực tài khoản
```
1. Đăng ký tài khoản
   ├── Nhập thông tin cơ bản (email, password, họ tên, SĐT)
   ├── Xác thực email/OTP SMS
   ├── Upload ảnh CCCD (mặt trước + mặt sau)
   ├── Selfie với CCCD để xác thực khuôn mặt
   ├── Nhập thông tin địa chỉ chi tiết
   └── Chờ admin xét duyệt (24-48h)

2. Đăng nhập
   ├── Email/SĐT + Password
   ├── 2FA (nếu được kích hoạt)
   └── Kiểm tra trạng thái tài khoản (active/suspended/banned)
```

### 1.2 Tìm kiếm và Chọn sản phẩm
```
1. Duyệt sản phẩm
   ├── Xem danh sách categories
   ├── Filter theo: giá, khu vực, rating, thời gian thuê tối thiểu
   ├── Search theo keyword
   ├── Xem chi tiết sản phẩm (hình ảnh, mô tả, điều kiện thuê)
   ├── Xem đánh giá từ renter khác
   └── Kiểm tra availability theo ngày

2. Thêm vào giỏ hàng
   ├── Chọn số lượng (nếu có nhiều)
   ├── Chọn ngày bắt đầu thuê
   ├── Chọn ngày trả dự kiến
   ├── Tính toán tự động: phí thuê + tiền cọc + phí dịch vụ
   └── Lưu tạm thời vào cart
```

### 1.3 Đặt hàng và Thanh toán
```
1. Review đơn hàng
   ├── Kiểm tra thông tin sản phẩm
   ├── Xác nhận địa chỉ giao hàng
   ├── Chọn thời gian giao hàng mong muốn
   └── Chia đơn theo owner (nếu thuê từ nhiều owner)

2. Chọn phương thức thanh toán
   ├── Trả trước: Phí thuê + Cọc + Phí dịch vụ
   ├── Trả sau: Chỉ cọc (COD khi nhận hàng)
   └── Phương thức: VNPay, MoMo, Banking, Credit Card

3. Xác nhận đặt hàng
   ├── Gửi yêu cầu thuê tới owner
   ├── Tạo rental contract template
   ├── Thông báo cho admin để phân công shipper
   └── Cập nhật trạng thái: PENDING_OWNER_APPROVAL
```

### 1.4 Nhận hàng
```
1. Khi owner chấp nhận
   ├── Nhận thông báo xác nhận
   ├── Theo dõi trạng thái shipper
   ├── Nhận call/SMS từ shipper để confirm thời gian giao
   └── Chuẩn bị nhận hàng

2. Quy trình nhận hàng
   ├── Xác thực danh tính với shipper
   ├── Kiểm tra sản phẩm kỹ lưỡng
   ├── Chụp ảnh/video tình trạng sản phẩm
   ├── Ký biên bản bàn giao
   ├── Ký hợp đồng cho thuê
   ├── Thanh toán (nếu chọn COD)
   └── Nhận sản phẩm chính thức

3. Sau khi nhận hàng
   ├── Rating trải nghiệm giao hàng
   ├── Upload ảnh sản phẩm lên app
   └── Trạng thái: RENTING
```

### 1.5 Sử dụng và Trả hàng
```
1. Trong quá trình thuê
   ├── Theo dõi thời gian thuê còn lại
   ├── Yêu cầu gia hạn (nếu cần)
   ├── Báo cáo sự cố (nếu có)
   └── Nhận nhắc nhở trước khi hết hạn

2. Chuẩn bị trả hàng
   ├── Nhận thông báo từ hệ thống (trước 24h)
   ├── Dọn dẹp, chuẩn bị sản phẩm
   ├── Chờ shipper đến nhận
   └── Confirm lịch trả hàng

3. Quy trình trả hàng
   ├── Xác thực với shipper
   ├── Shipper kiểm tra tình trạng sản phẩm
   ├── Chụp ảnh/video tình trạng trả
   ├── Ký biên bản trả hàng
   ├── Hoàn tiền cọc (nếu không có vấn đề)
   └── Trạng thái: COMPLETED

4. Xử lý vấn đề (nếu có)
   ├── Trả muộn: Phí phạt theo thỏa thuận
   ├── Hư hỏng: Đánh giá mức độ + bồi thường
   ├── Mất mát: Bồi thường toàn bộ giá trị
   └── Trừ điểm tín dụng
```

### 1.6 Chức năng bổ sung cho Renter
```
1. Quản lý profile
   ├── Cập nhật thông tin cá nhân
   ├── Thay đổi password
   ├── Cài đặt thông báo
   └── Xem điểm tín dụng

2. Lịch sử và Tracking
   ├── Xem lịch sử thuê
   ├── Tracking đơn hàng real-time
   ├── Lịch sử thanh toán
   └── Download hóa đơn

3. Đánh giá và Review
   ├── Rating sản phẩm sau khi thuê
   ├── Review owner
   ├── Review trải nghiệm dịch vụ
   └── Xem các review đã viết

4. Hủy đơn hàng
   ├── Điều kiện: Trước khi shipper nhận hàng
   ├── Phí hủy: Theo chính sách (nếu có)
   ├── Hoàn tiền: Theo thời gian hủy
   └── Lý do hủy (bắt buộc)

5. Yêu cầu hỗ trợ
   ├── Chat với customer service
   ├── Gửi ticket hỗ trợ
   ├── FAQ tự phục vụ
   └── Hotline khẩn cấp
```

## 2. OWNER WORKFLOW (Người cho thuê)

### 2.1 Đăng ký và Xác thực
```
1. Đăng ký tài khoản
   ├── Thông tin cơ bản (giống Renter)
   ├── Thêm thông tin kinh doanh (nếu là doanh nghiệp)
   ├── CCCD + Selfie verification
   ├── Thông tin ngân hàng để nhận thanh toán
   └── Chờ admin xét duyệt

2. Xác thực bổ sung
   ├── Proof of ownership cho items
   ├── Insurance documents (nếu có)
   └── Business license (nếu là doanh nghiệp)
```

### 2.2 Quản lý Sản phẩm
```
1. Thêm sản phẩm mới
   ├── Upload hình ảnh (tối thiểu 5 ảnh, tối đa 20)
   ├── Nhập thông tin chi tiết
   │   ├── Tên sản phẩm
   │   ├── Mô tả chi tiết
   │   ├── Danh mục (có thể chọn nhiều)
   │   ├── Thương hiệu/Model
   │   ├── Tình trạng (mới/cũ/%)
   │   ├── Số lượng có sẵn
   │   └── Giá trị ước tính
   ├── Thiết lập điều kiện thuê
   │   ├── Thời gian thuê tối thiểu/tối đa
   │   ├── Giá thuê theo giờ/ngày/tuần/tháng
   │   ├── Mức tiền cọc
   │   ├── Điều kiện đặc biệt
   │   └── Khu vực giao hàng
   ├── AI validation (tự động)
   └── Chờ admin duyệt

2. Quản lý sản phẩm
   ├── CRUD operations
   ├── Tạm ẩn sản phẩm (maintenance)
   ├── Ngừng kinh doanh (permanent)
   ├── Cập nhật giá/điều kiện
   ├── Quản lý inventory
   └── Batch operations

3. Analytics sản phẩm
   ├── View count, wishlist count
   ├── Conversion rate
   ├── Revenue per item
   ├── Seasonal trends
   └── Performance comparison
```

### 2.3 Quản lý Đơn hàng
```
1. Nhận yêu cầu thuê
   ├── Notification real-time
   ├── Xem thông tin chi tiết đơn hàng
   ├── Review profile renter (rating, lịch sử)
   ├── Kiểm tra availability
   └── Accept/Reject trong 24h

2. Xử lý đơn hàng
   ├── Xác nhận accept
   ├── Chuẩn bị sản phẩm
   ├── Chờ shipper đến lấy hàng
   ├── Bàn giao cho shipper
   └── Track delivery status

3. Theo dõi đơn hàng
   ├── Real-time status update
   ├── Communication với renter (qua app)
   ├── Emergency contact
   └── Issue reporting
```

### 2.4 Quản lý Tài chính
```
1. Ví điện tử
   ├── Xem số dư hiện tại
   ├── Lịch sử thu nhập từ cho thuê
   ├── Lịch sử rút tiền
   ├── Pending transactions
   └── Tax reporting

2. Nạp/Rút tiền
   ├── Nạp tiền: Banking, E-wallet
   ├── Rút tiền: Gửi yêu cầu tới admin
   ├── Minimum withdrawal amount
   ├── Processing fee structure
   └── Auto withdrawal (option)

3. Revenue analytics
   ├── Daily/Monthly/Yearly revenue
   ├── Revenue by product category
   ├── Peak seasons analysis
   ├── Profit margin analysis
   └── Tax calculation support
```

### 2.5 Đánh giá và Review
```
1. Nhận đánh giá
   ├── Rating từ renter
   ├── Written reviews
   ├── Photo/video reviews
   └── Response notifications

2. Phản hồi đánh giá
   ├── Reply to reviews
   ├── Thank you messages
   ├── Address concerns
   └── Professional responses

3. Reputation management
   ├── Overall rating display
   ├── Response rate tracking
   ├── Quality score
   └── Badge system (Top Owner, etc.)
```

### 2.6 Báo cáo Sự cố
```
1. Báo cáo trong 24h
   ├── Product damage
   ├── Product missing/theft
   ├── Late return
   └── Misuse of product

2. Cung cấp bằng chứng
   ├── Before/after photos
   ├── Video evidence
   ├── Witness statements
   └── Expert assessment (if needed)

3. Theo dõi xử lý
   ├── Admin investigation
   ├── Insurance claim (if applicable)
   ├── Compensation process
   └── Resolution timeline
```

## 3. SHIPPER WORKFLOW (Nhân viên giao hàng)

### 3.1 Nhận Công việc
```
1. Login vào shipper app
   ├── Xác thực danh tính
   ├── Check in ca làm việc
   ├── Cập nhật location real-time
   └── Set status: AVAILABLE

2. Nhận assignment
   ├── Push notification từ admin
   ├── Xem chi tiết delivery task
   ├── Route optimization
   ├── Accept/Decline task
   └── ETA calculation
```

### 3.2 Pickup Process (Lấy hàng từ Owner)
```
1. Navigation và Arrival
   ├── GPS navigation tới owner location
   ├── Call/SMS owner trước 15-30 phút
   ├── Confirm arrival time
   └── Check for order changes/cancellations

2. Product Verification
   ├── Verify owner identity (ID check)
   ├── Cross-check product với order details
   │   ├── Product name/model
   │   ├── Quantity
   │   ├── Serial numbers (nếu có)
   │   ├── Visible condition
   │   └── Accessories/parts
   ├── Photo documentation (multiple angles)
   ├── Video recording (optional but recommended)
   └── Note any pre-existing damages

3. Quality Control & Sealing
   ├── Apply company seal/QR code
   ├── Record seal number trong system
   ├── Secure packaging nếu cần thiết
   ├── Temperature/humidity requirements
   └── Fragile item handling

4. Documentation
   ├── Owner signature on pickup receipt
   ├── Timestamp và location stamp
   ├── Upload photos to system
   ├── Update status: PICKED_UP
   └── Send confirmation tới renter
```

### 3.3 Delivery Process (Giao hàng cho Renter)
```
1. En-route Management
   ├── Safe transportation
   ├── Real-time GPS tracking
   ├── Handle với care instructions
   ├── Monitor for delivery changes
   └── ETA updates

2. Pre-delivery Contact
   ├── Call renter 15-30 phút trước
   ├── Confirm delivery address
   ├── Confirm recipient availability
   ├── Special delivery instructions
   └── Parking/access arrangements

3. Delivery Execution
   ├── Verify renter identity (ID check)
   ├── Present rental contract for review
   ├── Demonstrate product functionality
   ├── Renter inspection period
   ├── Photo/video documentation
   ├── Address any immediate concerns
   └── Collect signatures

4. Payment & Contract
   ├── Process COD payment (if applicable)
   ├── Issue official receipt
   ├── Execute rental agreement
   ├── Provide renter copy of documents
   ├── Collect any additional deposits
   └── Update system: DELIVERED

5. Post-delivery
   ├── Upload all documentation
   ├── Update GPS location
   ├── Send delivery confirmation
   ├── Rate delivery experience
   └── Move to next assignment
```

### 3.4 Return Process (Thu hồi từ Renter)
```
1. Return Preparation
   ├── System notification for due returns
   ├── Review original condition photos
   ├── Plan pickup route
   ├── Contact renter to schedule
   └── Prepare inspection checklist

2. Pre-pickup Contact
   ├── Confirm pickup time với renter
   ├── Remind về inspection process
   ├── Check for extension requests
   ├── Verify return location
   └── Special pickup instructions

3. Product Inspection
   ├── Verify renter identity
   ├── Present original rental agreement
   ├── Check seal integrity
   ├── Compare với pickup condition
   ├── Detailed damage assessment
   │   ├── Cosmetic damage
   │   ├── Functional issues  
   │   ├── Missing parts/accessories
   │   ├── Cleanliness issues
   │   └── Wear and tear evaluation
   ├── Photo documentation (same angles as pickup)
   ├── Video inspection (if issues found)
   └── Get renter acknowledgment

4. Return Documentation
   ├── Renter signature on return receipt
   ├── Note any damages/issues
   ├── Process any additional charges
   ├── Return any remaining deposit (if applicable)
   ├── Upload inspection photos
   └── Update status: RETURNED

5. Return to Owner
   ├── Transport back to owner
   ├── Present return documentation
   ├── Owner final inspection
   ├── Owner signature confirmation
   ├── Transfer any damage reports
   └── Complete delivery cycle
```

### 3.5 Shipper Additional Features
```
1. Route Optimization
   ├── Multiple pickup/delivery batching
   ├── Traffic-aware routing
   ├── Fuel efficiency optimization
   ├── Time window compliance
   └── Emergency rerouting

2. Communication Hub
   ├── In-app messaging với admin
   ├── Direct contact với renter/owner
   ├── Emergency hotline
   ├── Status broadcast
   └── Issue escalation

3. Performance Tracking
   ├── On-time delivery rate
   ├── Customer satisfaction scores
   ├── Issue resolution rate
   ├── Efficiency metrics
   └── Earnings tracking

4. Equipment & Tools
   ├── Company smartphone/tablet
   ├── Digital signature pad
   ├── Professional camera
   ├── Measuring tools
   ├── Protective equipment
   ├── Sealing materials
   └── Basic repair kit
```

## 4. ADMIN WORKFLOW (Quản trị viên)

### 4.1 Quản lý Người dùng
```
1. User Verification Process
   ├── Review registration applications
   ├── CCCD authenticity verification
   ├── Face matching với CCCD
   ├── Background check (nếu cần)
   ├── Contact verification
   ├── Address confirmation
   ├── Approve/Reject/Request more info
   └── Send notification tới user

2. Account Management
   ├── View user profiles và history
   ├── Monitor user behavior
   ├── Handle suspicious activities
   ├── Account suspension/ban
   ├── Unban/reactivation requests
   ├── Credit score management
   └── VIP/Premium account upgrades

3. KYC (Know Your Customer)
   ├── Enhanced verification cho high-value users
   ├── Business license verification
   ├── Tax identification verification
   ├── Bank account verification
   └── Regular re-verification
```

### 4.2 Quản lý Sản phẩm
```
1. Product Approval Process
   ├── Review product submissions
   ├── AI-assisted category classification
   ├── Image quality assessment
   ├── Content policy compliance
   ├── Pricing reasonableness check
   ├── Legal compliance (safety, restrictions)
   ├── Approve/Reject/Request modifications
   └── Quality scoring

2. AI-Powered Moderation
   ├── Inappropriate content detection
   ├── Fake/misleading images
   ├── Prohibited items screening
   ├── Duplicate product detection
   ├── Price anomaly detection
   └── Automated flagging system

3. Product Quality Control
   ├── Regular audit của active products
   ├── User report investigation
   ├── Quality standard enforcement
   ├── Product recall procedures
   └── Category management
```

### 4.3 Quản lý Đơn hàng
```
1. Order Monitoring
   ├── Real-time order tracking dashboard
   ├── Status progression monitoring
   ├── Delivery performance metrics
   ├── Issue identification và escalation
   └── SLA compliance tracking

2. Shipper Management
   ├── Shipper assignment algorithm
   ├── Workload balancing
   ├── Performance monitoring
   ├── Route optimization
   ├── Emergency reassignment
   └── Capacity planning

3. Exception Handling
   ├── Failed delivery investigation
   ├── Lost item procedures
   ├── Delivery delays management
   ├── Emergency support
   └── Escalation procedures
```

### 4.4 Dispute Resolution
```
1. Complaint Processing
   ├── Receive reports từ renter/owner
   ├── Initial triage và categorization
   ├── Evidence collection
   ├── Investigation process
   ├── Expert assessment coordination
   ├── Mediation attempts
   └── Final resolution

2. Damage Assessment
   ├── Photo/video evidence review
   ├── Expert evaluator assignment
   ├── Repair cost estimation
   ├── Insurance claim processing
   ├── Compensation calculation
   └── Payment processing

3. Legal Escalation
   ├── Serious violation handling
   ├── Law enforcement coordination
   ├── Legal document preparation
   ├── Court proceeding support
   └── Evidence preservation
```

### 4.5 Financial Management
```
1. Payment Processing
   ├── Transaction monitoring
   ├── Payment gateway management
   ├── Refund processing
   ├── Chargeback handling
   ├── Currency conversion (if international)
   └── Tax calculation và reporting

2. Withdrawal Approval
   ├── Owner withdrawal requests
   ├── Identity verification
   ├── Fraud detection
   ├── Processing approval
   ├── Bank transfer execution
   └── Transaction confirmation

3. Financial Analytics
   ├── Revenue tracking
   ├── Commission monitoring
   ├── Payout scheduling
   ├── Financial reporting
   └── Audit compliance
```

### 4.6 System Management
```
1. Technical Support
   ├── User technical issues
   ├── Bug report handling
   ├── Feature request evaluation
   ├── System maintenance coordination
   └── Performance optimization

2. Content Management
   ├── Website content updates
   ├── Policy updates
   ├── FAQ maintenance
   ├── Notification templates
   └── Marketing content

3. Analytics và Reporting
   ├── Business intelligence dashboard
   ├── User behavior analysis
   ├── Market trend analysis
   ├── Performance KPIs
   ├── Custom reports generation
   └── Data export capabilities
```

### 4.7 Communication Management
```
1. Notification System
   ├── Email campaign management
   ├── SMS notification system
   ├── Push notification scheduling
   ├── In-app messaging
   └── Emergency broadcasts

2. Customer Support
   ├── Live chat support
   ├── Ticket system management
   ├── FAQ system maintenance
   ├── Knowledge base updates
   └── Support team coordination

3. Marketing Support
   ├── Promotional campaign support
   ├── User engagement initiatives
   ├── Loyalty program management
   ├── Partnership coordination
   └── Community management
```

## 5. SYSTEM-WIDE FEATURES

### 5.1 Notification System
```
1. Real-time Notifications
   ├── Order status updates
   ├── Payment confirmations
   ├── Delivery notifications
   ├── Emergency alerts
   └── System maintenance notices

2. Communication Channels
   ├── Push notifications
   ├── Email notifications
   ├── SMS alerts
   ├── In-app messaging
   └── WhatsApp integration
```

### 5.2 Rating và Review System
```
1. Multi-dimensional Rating
   ├── Product quality
   ├── Owner responsiveness
   ├── Delivery experience
   ├── Overall satisfaction
   └── Value for money

2. Review Management
   ├── Review moderation
   ├── Fake review detection
   ├── Review response system
   ├── Review analytics
   └── Reputation scoring
```

### 5.3 Security Features
```
1. Data Protection
   ├── End-to-end encryption
   ├── PCI DSS compliance
   ├── GDPR compliance
   ├── Data backup và recovery
   └── Access control

2. Fraud Prevention
   ├── ML-based fraud detection
   ├── Identity verification
   ├── Transaction monitoring
   ├── Risk scoring
   └── Blacklist management
```

### 5.4 Integration APIs
```
1. Payment Gateways
   ├── VNPay integration
   ├── MoMo integration
   ├── Banking APIs
   ├── Credit card processing
   └── Cryptocurrency support

2. Third-party Services
   ├── Google Maps API
   ├── Facebook/Google OAuth
   ├── Cloud storage services
   ├── SMS gateway
   └── Email service providers
```
