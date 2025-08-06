# Personal Item Rental Application (PIRA)
*Ứng dụng cho thuê đồ dùng cá nhân tại Đà Nẵng*

## 📋 Tổng quan dự án

**PIRA** là một ứng dụng web cho phép người dùng cho thuê và thuê các món đồ cá nhân tại khu vực Đà Nẵng. Dự án được phát triển như đồ án tốt nghiệp của nhóm sinh viên chuyên ngành Kỹ thuật phần mềm.

### 🎯 Mục tiêu
- Tạo ra một nền tảng an toàn, tiện lợi cho việc cho thuê đồ dùng cá nhân
- Kết nối chủ sở hữu (Owner) với người thuê (Renter) một cách hiệu quả
- Cung cấp hệ thống logistics và thanh toán toàn diện
- Đảm bảo chất lượng dịch vụ thông qua hệ thống đánh giá và quản trị

## 🏗️ Kiến trúc hệ thống

### Technology Stack
- **Frontend**: React.js
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Authentication**: JWT + OAuth2
- **Payment**: VNPay, MoMo, ZaloPay
- **File Storage**: AWS S3 / Cloudinary
- **Real-time**: Socket.IO
- **Maps**: Google Maps API

### 👥 Các Actor chính

#### 1. **Renter (Người thuê)**
- Đăng ký và xác minh danh tính (CCCD + SĐT)
- Tìm kiếm và thuê sản phẩm theo giờ/ngày
- Quản lý đơn hàng và thanh toán (Pay now / COD)
- Kiểm tra sản phẩm khi nhận và trả
- Đánh giá sản phẩm và chủ sở hữu
- Xử lý gia hạn và hủy đơn
- Báo cáo hư hỏng và tranh chấp

#### 2. **Owner (Chủ sở hữu)**
- Đăng ký và xác minh danh tính nâng cao
- Đăng tải và quản lý sản phẩm (CRUD)
- Thiết lập giá thuê và tiền cọc
- Duyệt yêu cầu thuê từ renter
- Quản lý lịch available của sản phẩm
- Quản lý ví và yêu cầu rút tiền
- Theo dõi doanh thu và thống kê
- Phản hồi đánh giá và tranh chấp

#### 3. **Shipper (Nhân viên giao hàng)**
- Nhận thông báo giao hàng từ admin
- Đến địa chỉ lấy hàng từ owner
- Kiểm tra và chụp ảnh sản phẩm
- Dán tem niêm phong QR code
- Vận chuyển an toàn đến renter
- Xử lý biên bản bàn giao và ký hợp đồng
- Thu tiền COD (nếu có)
- Thực hiện quy trình trả hàng tương tự

#### 4. **Admin (Quản trị viên)**
- Xác minh và duyệt tài khoản người dùng
- Kiểm duyệt sản phẩm (AI + Manual)
- Phân công shipper cho các đơn hàng
- Xử lý khiếu nại và tranh chấp
- Quản lý thanh toán và rút tiền
- Hỗ trợ khách hàng qua email/chat
- Giám sát hoạt động hệ thống

## 🔄 Quy trình hoạt động chính

### 1. Quy trình thuê sản phẩm
```
Renter đăng ký & xác minh → Tìm sản phẩm → Chọn ngày thuê & thanh toán
→ Owner duyệt yêu cầu → Admin phân công shipper → Shipper lấy hàng
→ Giao hàng cho Renter → Ký hợp đồng → Bắt đầu thời gian thuê
```

### 2. Quy trình trả sản phẩm  
```
Nhắc nhở trước hạn → Shipper đến nhận → Kiểm tra tem niêm phong
→ So sánh tình trạng với ảnh ban đầu → Trả về Owner → Owner kiểm tra cuối
→ Xác nhận không hư hỏng → Hoàn cọc → Hoàn thành đơn hàng
```

### 3. Xử lý các tình huống đặc biệt
- **Trả muộn**: Tính phí theo thỏa thuận hoặc quy định owner
- **Hư hỏng**: Đánh giá bởi chuyên gia → Trừ tiền cọc → Trừ điểm tín dụng
- **Mất mát**: Báo cảnh sát → Xử lý bảo hiểm → Chuyển cọc cho owner
- **Tranh chấp**: Admin làm trung gian → Thu thập bằng chứng → Quyết định

## 🛡️ Hệ thống bảo mật nâng cao

### Xác minh danh tính AI
- **OCR CCCD**: Tự động trích xuất thông tin từ CCCD
- **Face Matching**: So khớp khuôn mặt với ảnh trên CCCD  
- **Liveness Detection**: Phát hiện ảnh giả, video fake
- **Government Integration**: Kết nối database dân cư (nếu có)

### Bảo mật sản phẩm
- **QR Seal System**: Mỗi sản phẩm có tem niêm phong QR unique
- **Photo Documentation**: Chụp ảnh tại mọi bước giao nhận
- **GPS Tracking**: Theo dõi vị trí shipper real-time
- **Digital Contract**: Hợp đồng số với chữ ký điện tử

### Bảo mật thanh toán
- **PCI DSS Compliance**: Tuân thủ chuẩn bảo mật thanh toán
- **Tokenization**: Mã hóa thông tin thanh toán
- **3D Secure**: Xác thực 2 lớp cho thẻ tín dụng
- **Fraud Detection**: AI phát hiện giao dịch khả nghi

## 📊 Tính năng AI & Automation

### AI Content Moderation
```javascript
// Hệ thống AI kiểm duyệt nội dung
- Image Recognition: Phát hiện nội dung không phù hợp
- Price Analysis: Kiểm tra giá cả hợp lý
- Duplicate Detection: Phát hiện ảnh trùng lặp/đạo nhái
- Quality Assessment: Đánh giá chất lượng ảnh sản phẩm
```

### Smart Shipper Assignment
```javascript
// Thuật toán phân công shipper thông minh
- Proximity: Khoảng cách đến điểm lấy hàng (35%)
- Availability: Khối lượng công việc hiện tại (25%)
- Performance: Rating và tỉ lệ thành công (20%)
- Efficiency: Thời gian hoàn thành trung bình (15%)
- Specialization: Kinh nghiệm với loại sản phẩm (5%)
```

### Dynamic Pricing Engine
```javascript
// Định giá động theo thị trường
- Demand Analysis: Phân tích nhu cầu theo mùa
- Competitor Pricing: So sánh giá với đối thủ
- User Behavior: Lịch sử sử dụng của khách hàng
- Risk Assessment: Điểm tín dụng và lịch sử
```

## 💰 Mô hình kinh doanh chi tiết

### Cơ cấu phí
- **Platform Fee**: 10% trên giá trị đơn hàng
- **Delivery Fee**: 20,000 - 50,000 VND tùy khoảng cách
- **Payment Processing**: 1-3% tùy phương thức thanh toán
- **Premium Features**: Phí cho tính năng nâng cao

### Chính sách cọc thông minh
- Owner tự thiết lập % cọc (10-100% giá trị sản phẩm)
- Cọc được giữ trong ví ảo (escrow system)
- Tự động release sau khi confirmed không hư hỏng
- Partial deduction cho hư hỏng nhỏ

### Revenue Streams
- Commission từ mỗi giao dịch thành công
- Phí giao hàng và dịch vụ logistics
- Subscription cho owner (premium listing)
- Advertisement và promoted products

## 🎨 User Experience Design

### Mobile-First Approach
- **Progressive Web App**: Có thể install như native app
- **Offline Capability**: Cache data quan trọng offline
- **Push Notifications**: Thông báo real-time
- **Touch Optimized**: Gesture navigation

### Accessibility & Inclusion
- **WCAG 2.1 Compliance**: Hỗ trợ người khuyết tật
- **Multi-language**: Vietnamese + English
- **Voice Search**: Tìm kiếm bằng giọng nói
- **Dark Mode**: Giao diện tối

### Personalization
- **Smart Recommendations**: Gợi ý sản phẩm phù hợp
- **Location-Based**: Hiển thị sản phẩm gần nhất
- **Usage History**: Học từ hành vi người dùng
- **Customizable Dashboard**: Tùy chỉnh giao diện

## 🔧 Architecture & Performance

### Backend Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React SPA     │────│   API Gateway   │────│   Auth Service  │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Payment Service │────│  Core Business  │────│ Notification    │
│                 │    │    Logic API    │    │    Service      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   File Storage  │    │    MongoDB      │    │     Redis       │
│   (AWS S3)      │    │   (Database)    │    │   (Cache)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Database Optimization
- **Compound Indexes**: Tối ưu cho query patterns
- **Aggregation Pipeline**: Xử lý data phức tạp
- **Connection Pooling**: Quản lý kết nối hiệu quả
- **Read Replicas**: Phân tải read operations

### Caching Strategy
- **Application Cache**: Cache API responses
- **Database Query Cache**: Cache expensive queries  
- **Static Asset Cache**: CDN cho images/files
- **Session Cache**: Redis cho user sessions

### Performance Targets
- **Page Load**: < 2 seconds on 3G
- **API Response**: < 500ms average
- **Search Results**: < 1 second
- **Image Load**: Progressive loading

## 📈 Analytics & Business Intelligence

### Real-time Dashboards
- **GMV (Gross Merchandise Value)**: Tổng giá trị giao dịch
- **Active Users**: DAU, WAU, MAU metrics
- **Conversion Rates**: Visitor → Registration → Order
- **Revenue Analytics**: Revenue by category, time, location

### Advanced Analytics
```javascript
// Key Metrics Tracked
{
  userEngagement: {
    sessionDuration: 'Thời gian sử dụng trung bình',
    pageViews: 'Lượt xem trang',
    bounceRate: 'Tỷ lệ thoát nhanh',
    returnVisitor: 'Tỷ lệ khách hàng quay lại'
  },
  
  businessMetrics: {
    bookingConversion: 'Tỷ lệ chuyển đổi booking',
    averageOrderValue: 'Giá trị đơn hàng trung bình',
    customerLifetimeValue: 'Giá trị khách hàng trọn đời',
    churnRate: 'Tỷ lệ khách hàng rời đi'
  },
  
  operationalMetrics: {
    deliverySuccessRate: 'Tỷ lệ giao hàng thành công',
    disputeRate: 'Tỷ lệ tranh chấp',
    supportTicketResolution: 'Thời gian xử lý support',
    systemUptime: 'Thời gian hoạt động hệ thống'
  }
}
```

### Predictive Analytics
- **Demand Forecasting**: Dự đoán nhu cầu theo mùa
- **Churn Prediction**: Nhận diện khách hàng có nguy cơ rời đi
- **Price Optimization**: Tối ưu giá để maximize revenue
- **Inventory Planning**: Gợi ý sản phẩm nên có thêm

## 🚀 Deployment & DevOps

### CI/CD Pipeline
```yaml
# GitHub Actions Workflow
1. Code Push → Trigger Build
2. Automated Testing (Unit + Integration)  
3. Code Quality Check (ESLint, SonarQube)
4. Security Scan (OWASP, Dependencies)
5. Build Docker Images
6. Deploy to Staging
7. E2E Testing
8. Deploy to Production
9. Health Check & Monitoring
```

### Infrastructure as Code
```yaml
# Docker Compose for Development
services:
  webapp:
    build: .
    ports: ["3000:3000"]
    environment:
      NODE_ENV: development
      MONGO_URI: mongodb://mongo:27017/pira
      REDIS_URL: redis://redis:6379
      
  mongo:
    image: mongo:5.0
    volumes: ["mongo_data:/data/db"]
    
  redis:
    image: redis:7-alpine
    
  nginx:
    image: nginx:alpine
    ports: ["80:80", "443:443"]
```

### Monitoring & Alerting
- **Application Monitoring**: New Relic / DataDog
- **Error Tracking**: Sentry for error reporting
- **Log Aggregation**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Uptime Monitoring**: Pingdom / StatusPage

## 📚 Documentation Strategy

### Technical Documentation
- **API Documentation**: OpenAPI/Swagger specs
- **Database Schema**: ER diagrams và collection specs
- **Architecture Decision Records**: Lý do thiết kế
- **Deployment Guides**: Step-by-step deployment

### User Documentation
- **User Manuals**: Hướng dẫn cho từng role
- **FAQ**: Câu hỏi thường gặp
- **Troubleshooting**: Xử lý lỗi phổ biến
- **Video Tutorials**: Hướng dẫn sử dụng trực quan

### Development Documentation
- **Coding Standards**: Style guide và best practices
- **Testing Strategy**: Unit, integration, E2E testing
- **Security Guidelines**: Secure coding practices
- **Performance Guidelines**: Optimization techniques

## 🏆 Success Criteria & KPIs

### Technical KPIs
- **Performance**: 99.9% uptime, < 2s page load
- **Security**: Zero critical vulnerabilities
- **Quality**: > 90% test coverage
- **Scalability**: Handle 10,000+ concurrent users

### Business KPIs
- **User Growth**: 20% month-over-month growth
- **Order Success Rate**: > 95% successful completions
- **Customer Satisfaction**: > 4.5/5 average rating
- **Revenue**: Profitable within 12 months

### User Experience KPIs
- **Task Completion**: > 90% task success rate
- **User Retention**: > 60% monthly active users
- **Support Efficiency**: < 2 hours response time
- **Mobile Usage**: > 70% traffic from mobile

## 🤝 Team Organization & Roles

### Core Development Team
- **Tech Lead**: Architecture decisions và code review
- **Frontend Developer**: React.js development
- **Backend Developer**: Node.js APIs và business logic
- **Database Engineer**: MongoDB optimization
- **DevOps Engineer**: Infrastructure và deployment

### Extended Team
- **UI/UX Designer**: User interface và experience design
- **QA Engineer**: Testing strategy và execution
- **Product Owner**: Requirements và prioritization
- **Security Specialist**: Security audit và compliance

### Collaboration Tools
- **Version Control**: Git với GitFlow workflow
- **Project Management**: Jira for agile development
- **Communication**: Slack + Microsoft Teams
- **Documentation**: Confluence + Notion
- **Design**: Figma for UI/UX collaboration

## 🌟 Future Roadmap

### Phase 1: MVP (3 months)
- Core functionality for all 4 actors
- Basic payment integration
- Mobile-responsive web app

### Phase 2: Growth (6 months)  
- Advanced AI features
- Mobile native apps (React Native)
- Enhanced analytics dashboard

### Phase 3: Scale (12 months)
- Multi-city expansion (HCMC, Hanoi)
- B2B partnerships
- Advanced logistics optimization

### Phase 4: Innovation (18 months)
- IoT integration for smart products
- Blockchain for trust verification
- AR/VR for product visualization

---

## 🚀 Quick Start Guide

### Development Setup
```bash
# Prerequisites
- Node.js 18+
- MongoDB 6+
- Redis 7+

# Clone and install
git clone [repository-url]
cd PIRA
npm install

# Environment setup
cp .env.example .env
# Edit .env with your configurations

# Database setup
npm run db:seed

# Start development
npm run dev
```

### Project Structure
```
PIRA/
├── frontend/           # React application
├── backend/           # Node.js API server
├── docs/              # Documentation
├── tests/             # Test suites
├── docker/            # Docker configurations
└── deployment/        # Deployment scripts
```

### Key Resources
- [Database Design](./docs/database/database_design.md) - Comprehensive MongoDB schema
- [Workflow Documentation](./docs/workflows/detailed_workflows.md) - Business processes
- [API Reference](./docs/api/) - RESTful API documentation
- [Frontend Guide](./docs/frontend/) - React component architecture

---

*Developed with ❤️ by Software Engineering Students - 2025*

**Contact**: [Your contact information]
**Demo**: [Demo URL when available]
**Repository**: [GitHub repository URL]

## Các Actor chính
1. **Renter**: Người thuê đồ
2. **Owner**: Người cho thuê đồ  
3. **Shipper**: Nhân viên giao/nhận hàng
4. **Admin**: Quản trị viên hệ thống

## Công nghệ sử dụng
- Backend: Node.js/Express.js
- Database: MySQL/PostgreSQL
- Frontend: React.js
- Payment: VNPay/MoMo
- AI: Computer Vision cho duyệt sản phẩm
- Authentication: JWT
- File Upload: Cloudinary
- Real-time: Socket.IO

## Cấu trúc thư mục
```
PIRA/
├── docs/                    # Tài liệu dự án
│   ├── workflows/          # Sơ đồ workflow
│   ├── database/           # Thiết kế CSDL
│   └── api/               # API documentation
├── backend/               # Source code backend
├── frontend/              # Source code frontend
├── database/              # Scripts CSDL
└── deployment/            # Scripts triển khai
```
