[README.md](https://github.com/user-attachments/files/24974479/README.md)
# Dynamo - Dynamic Discounting Platform

![Dynamo Platform](https://img.shields.io/badge/version-1.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## Overview

**Dynamo** (branded as **Margina** in the UI) is a SaaS fintech platform for reverse factoring and dynamic discounting. It enables companies with excess liquidity to optimize accounts payable, capture higher yields on idle cash, and offer suppliers early-payment options through competitive bidding.

### Key Value Proposition

**For Buyers (Companies):**
- **Yield Maximization**: Earn 5-8% APR on excess cash vs. 2-3% in bank deposits
- **Improved AP Efficiency**: Automated supplier bidding and payment processing
- **Enhanced Supplier Loyalty**: Offer liquidity at better rates than traditional factoring
- **Complete Control**: Set campaign rules, minimum rates, and payment dates

**For Suppliers:**
- **Faster Liquidity**: Get paid early with competitive discount rates
- **Lower Financing Costs**: 3-5% APR vs. 12-15% for traditional factoring
- **Transparent Competition**: Fair bidding process with real-time updates
- **Simple Process**: Upload credit notes and receive immediate payment

**For the Market:**
- Dominican solution compliant with DGII & Central Bank regulations
- Eliminates expensive middlemen in supply chain financing
- Creates transparent marketplace for early payment discounts

## 🚀 Core Features

### 1. Dynamic Discounting & Auctions
- **Invoice Upload Wizard**: Bulk upload via CSV, XML, or ERP integration
- **Campaign Creation**: Treasury teams set parameters (funds, dates, min/max rates)
- **Supplier Bidding**: Real-time, blinded auctions for invoice discounts
- **Automated Selection**: AI-powered optimization for best yield

### 2. Liquidity Optimization
- **AI-Assisted Recommendations**: Suggests optimal discounting strategies
- **Yield Comparison**: Compare returns vs. bank deposits, bonds, factoring
- **Automated Fund Allocation**: Intelligent distribution based on priorities
- **Performance Analytics**: Track savings and ROI

### 3. Supplier Management
- **Onboarding Flows**: 3-step wizard for bulk supplier upload
- **Supplier Portal**: Self-service bid submission and credit note upload
- **Contact Management**: Email/SMS notifications and tracking
- **Performance Tracking**: Average discounts, response rates, reliability

### 4. Payments & Compliance
- **Bank File Generation**: Export payment files for Dominican banks
- **DGII Integration**: Electronic invoicing and credit note validation
- **Audit Trail**: Complete transaction history for compliance
- **Multi-Bank Support**: Popular, BHD, Reservas, and others

### 5. Analytics & Reporting
- **Yield Comparison Dashboard**: Compare returns across instruments
- **KPI Tracking**: Monitor utilization, participation, savings
- **Custom Reports**: Export data for analysis
- **Real-Time Metrics**: Live campaign performance updates

## 🏗️ Architecture

### Technology Stack
- **Frontend**: Next.js 15, React 19, TypeScript
- **UI Components**: Radix UI, Tailwind CSS, shadcn/ui
- **Charts**: Recharts for data visualization
- **State Management**: React Hooks
- **Forms**: React Hook Form + Zod validation

### Planned Integrations
- **ERPs**: SAP, Oracle NetSuite, Microsoft Dynamics, Odoo, QuickBooks
- **Dominican ERPs**: Allegra and others
- **Banks**: Popular, BHD, Reservas, Central Bank
- **DGII**: Oficina Virtual for electronic invoicing

## 📁 Project Structure

```
dynamo/
├── app/
│   ├── dashboard/          # Main dashboard
│   ├── campaigns/          # Campaign management
│   │   └── [id]/          # Campaign detail & bidding
│   ├── suppliers/         # Supplier management
│   │   └── add/          # Supplier onboarding wizard
│   ├── invoices/         # Invoice management
│   │   └── add/         # Invoice upload wizard
│   └── analytics/        # Yield comparison dashboard
├── components/
│   ├── ui/                        # Base UI components
│   ├── dashboard-*.tsx            # Dashboard components
│   ├── campaign-*.tsx             # Campaign components
│   ├── supplier-*.tsx             # Supplier components
│   ├── invoice-*.tsx              # Invoice components
│   └── yield-comparison-*.tsx    # Analytics components
├── lib/
│   └── utils.ts           # Utility functions
└── public/                # Static assets
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/dynamo.git
cd dynamo

# Install dependencies
npm install
# or
pnpm install

# Run development server
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file:

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.dynamo.com
API_SECRET_KEY=your_secret_key

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/dynamo

# DGII Integration
DGII_API_KEY=your_dgii_api_key
DGII_API_URL=https://dgii.gov.do/api

# Email Service
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=notifications@dynamo.com
SMTP_PASS=your_smtp_password

# AWS (for file storage)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=dynamo-documents
```

## 📖 User Flows

### 1. Supplier Onboarding
```
Treasury/Procurement → Add Supplier → Upload CSV/Excel 
→ Map Fields (RNC, Name, Email, Bank Account) 
→ Review → Confirm → Email Invitations Sent
```

### 2. Campaign Creation
```
Treasury → Create Campaign → Set Parameters:
  - Available Funds: $500,000
  - Payment Date: Feb 20
  - Min/Max Discount: 2.5% - 8%
  - Deadline: Feb 15
→ Upload Invoices → Map Fields → Preview Yield → Launch
→ Suppliers Notified
```

### 3. Supplier Bidding
```
Supplier → Receive Email → Login to Portal 
→ View Available Invoices → Submit Discount Offer:
  - Invoice Amount: $25,000
  - Discount Rate: 3.5%
  - Will Receive: $24,125
  - APR: 4.2%
→ Confirm Bid → Upload Credit Note (if selected) 
→ Receive Payment
```

### 4. Automated Selection
```
Deadline Reached → System Analyzes All Bids 
→ Optimizes for:
  - Maximum Yield
  - Supplier Diversity
  - Invoice Maturity
  - Treasury Rules
→ Selects Winners → Notifies Suppliers 
→ Generates Payment File → Releases Funds
```

## 🎯 Key Metrics

The platform tracks several key performance indicators:

- **Yield Performance**: Average discount rate earned
- **Utilization Rate**: % of available funds deployed
- **Supplier Participation**: Active bidders per campaign
- **Time to Payment**: Average processing time
- **Cost Savings**: vs. alternative instruments
- **APR Realized**: Annualized effective rate

## 🔐 Security & Compliance

### Security Features
- End-to-end encryption for sensitive data
- Role-based access control (RBAC)
- Audit logging for all transactions
- Secure file upload validation
- Two-factor authentication (planned)

### Compliance
- **DGII**: Electronic invoice and credit note validation
- **Central Bank**: Payment reporting and regulations
- **Dominican Law**: Data protection and financial regulations
- **Audit Trail**: Complete transaction history

## 🗺️ Roadmap

### Phase 1 (Current) - MVP
- ✅ Dashboard and metrics
- ✅ Campaign creation and management
- ✅ Supplier onboarding wizard
- ✅ Invoice upload workflow
- ✅ Bidding interface
- ✅ Yield comparison analytics

### Phase 2 - Q2 2025
- [ ] ERP integrations (SAP, Oracle, Dynamics)
- [ ] Bank API integrations
- [ ] DGII electronic invoicing integration
- [ ] Mobile app (iOS/Android)
- [ ] Advanced AI optimization engine
- [ ] Multi-currency support

### Phase 3 - Q3 2025
- [ ] Credit risk assessment for suppliers
- [ ] Automated payment processing
- [ ] Cross-border payments
- [ ] API for third-party integrations
- [ ] White-label solution

### Phase 4 - Q4 2025
- [ ] Blockchain-based audit trail
- [ ] DeFi integration options
- [ ] Regional expansion (Caribbean)
- [ ] Enterprise features (SSO, advanced permissions)

## 👥 User Roles

### Administrator
- Create and manage users
- Set system-wide permissions
- Configure integrations
- Access all modules

### Treasury Team
- Allocate funds to campaigns
- Set campaign rules and parameters
- Monitor yields and performance
- Approve payment releases

### Procurement/AP Team
- Manage supplier database
- Upload and verify invoices
- Communicate with suppliers
- Track payment status

### Suppliers
- Access via portal invitation
- View eligible invoices
- Submit discount bids
- Upload credit notes
- Track payments

## 🛠️ Development

### Code Style
```bash
# Format code
npm run format

# Lint
npm run lint

# Type check
npm run type-check
```

### Testing
```bash
# Run unit tests
npm test

# Run e2e tests
npm run test:e2e

# Coverage
npm run test:coverage
```

### Build
```bash
# Production build
npm run build

# Start production server
npm start
```

## 📝 API Documentation

### Authentication
```typescript
POST /api/auth/login
{
  "email": "user@company.com",
  "password": "secure_password"
}
```

### Campaigns
```typescript
// Create campaign
POST /api/campaigns
{
  "name": "Q1 2025 Discount Campaign",
  "availableFunds": 500000,
  "paymentDate": "2025-03-15",
  "deadline": "2025-03-10",
  "minDiscountRate": 2.5,
  "maxDiscountRate": 8.0
}

// List campaigns
GET /api/campaigns?status=active&page=1&limit=20

// Get campaign detail
GET /api/campaigns/:id

// Submit bid
POST /api/campaigns/:id/bids
{
  "invoiceId": "INV-001",
  "discountRate": 3.5
}
```

### Suppliers
```typescript
// Create supplier
POST /api/suppliers
{
  "rnc": "130-12345-6",
  "name": "Supplier Inc.",
  "email": "contact@supplier.com",
  "phone": "+1809555123",
  "bankAccount": "1234567890",
  "bank": "Banco Popular"
}

// Bulk upload
POST /api/suppliers/bulk
FormData: { file: suppliers.csv }
```

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@dynamo.com or join our Discord channel.

## 🙏 Acknowledgments

- Built with Next.js and React
- UI components from shadcn/ui
- Icons from Lucide React
- Charts from Recharts
- Inspired by C2FO and similar platforms

---

**Dynamo** - Optimizing liquidity, one discount at a time. 🚀
