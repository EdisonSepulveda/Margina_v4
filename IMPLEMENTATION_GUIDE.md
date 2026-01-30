# Dynamo Platform - Implementation Guide

## Table of Contents
1. [Platform Overview](#platform-overview)
2. [Current Implementation Status](#current-implementation-status)
3. [Architecture](#architecture)
4. [Core Features](#core-features)
5. [Next Steps](#next-steps)
6. [Integration Roadmap](#integration-roadmap)
7. [Deployment Guide](#deployment-guide)

## Platform Overview

### What is Dynamo?

Dynamo (branded as "Margina" in the UI) is a **Dynamic Discounting Platform** that creates a marketplace where:

1. **Buyers (Companies)** can deploy excess cash to pay suppliers early in exchange for discounts
2. **Suppliers** can bid competitively for early payment at rates they choose
3. **Both parties** benefit from better rates than traditional financing

### Key Differentiators

**vs. Traditional Factoring:**
- Suppliers save 50-70% on financing costs (3-5% APR vs. 12-15% APR)
- Transparent, competitive bidding process
- Buyers earn returns on idle cash

**vs. Bank Deposits:**
- Buyers earn 2-3x more (5-6% vs. 2-3%)
- Complete control over deployment
- Support supplier relationships

**vs. Government Bonds:**
- Higher liquidity (48-hour deployment)
- Better flexibility
- Lower entry barriers

## Current Implementation Status

### ✅ Completed Features

#### 1. Dashboard & Navigation
- **Location**: `/app/dashboard/page.tsx`
- **Features**:
  - KPI metrics cards
  - Charts for financial data
  - Active campaigns table
  - Performance breakdown
- **Status**: Fully functional with mock data

#### 2. Campaign Management
- **Location**: `/app/campaigns/page.tsx`
- **Features**:
  - Campaign list/grid view
  - Search and filter functionality
  - Campaign creation wizard (via invoice upload)
- **Status**: UI complete, needs API integration

#### 3. Supplier Management System
- **Location**: `/app/suppliers/page.tsx`, `/app/suppliers/add/page.tsx`
- **Features**:
  - Supplier list with search/filter
  - Bulk upload wizard (3 steps):
    1. File upload (CSV/Excel/XML)
    2. Field mapping
    3. Review and confirm
  - Supplier details and statistics
- **Status**: Complete UI implementation

#### 4. Bidding Interface
- **Location**: `/app/campaigns/[id]/page.tsx`
- **Features**:
  - Campaign details and metrics
  - Real-time countdown timer
  - Invoice list with bidding controls
  - APR calculator
  - Discount amount calculator
  - Bid submission
- **Status**: Complete with business logic

#### 5. Analytics Dashboard
- **Location**: `/app/analytics/page.tsx`
- **Features**:
  - Yield comparison charts (Dynamo vs. Deposits vs. Bonds)
  - Performance metrics
  - Multi-factor analysis (radar charts)
  - ROI tracking
- **Status**: Complete visualization

#### 6. Invoice Upload Wizard
- **Location**: `/app/invoices/add/page.tsx`
- **Features**:
  - 4-step wizard:
    1. Campaign selection
    2. File upload
    3. Field mapping
    4. Review and confirm
- **Status**: UI complete

### 🚧 Needs Implementation

1. **Backend API** (see API_STRUCTURE.md)
2. **Database schema and models**
3. **Authentication system**
4. **ERP integrations**
5. **DGII integration** (Dominican tax authority)
6. **Bank integrations**
7. **Payment processing**
8. **Email/SMS notifications**
9. **Real-time WebSocket updates**
10. **File storage (AWS S3 or similar)**

## Architecture

### Frontend Architecture

```
Next.js 15 (App Router)
├── React Server Components (default)
├── Client Components (for interactivity)
├── TypeScript (strict mode)
└── Tailwind CSS + shadcn/ui

Components Structure:
├── app/                    # Pages (routes)
│   ├── dashboard/
│   ├── campaigns/
│   ├── suppliers/
│   ├── invoices/
│   └── analytics/
├── components/            # React components
│   ├── ui/               # Base components (buttons, cards, etc.)
│   └── [feature]/        # Feature-specific components
└── lib/                  # Utilities and helpers
```

### Backend Architecture (Recommended)

```
Option 1: Serverless (AWS Lambda + API Gateway)
├── API Gateway → Lambda Functions
├── DynamoDB or RDS for data
├── S3 for file storage
├── SES for emails
├── SNS for SMS
└── CloudWatch for logging

Option 2: Traditional (Node.js + Express)
├── Express.js API server
├── PostgreSQL database
├── Redis for caching
├── Bull for job queues
└── Socket.io for real-time updates

Option 3: Hybrid
├── Next.js API Routes for simple operations
├── Separate microservices for:
│   ├── Campaign engine
│   ├── Bidding system
│   ├── Payment processing
│   └── Integrations (ERP, Banks, DGII)
```

### Database Schema (Recommended PostgreSQL)

```sql
-- Core Tables

CREATE TABLE companies (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    rnc VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE users (
    id UUID PRIMARY KEY,
    company_id UUID REFERENCES companies(id),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL, -- admin, treasury, procurement, supplier
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP
);

CREATE TABLE suppliers (
    id UUID PRIMARY KEY,
    company_id UUID REFERENCES companies(id),
    rnc VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    category VARCHAR(100),
    bank_account VARCHAR(50),
    bank_name VARCHAR(100),
    status VARCHAR(50) DEFAULT 'pending',
    invitation_sent_at TIMESTAMP,
    verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE campaigns (
    id UUID PRIMARY KEY,
    company_id UUID REFERENCES companies(id),
    name VARCHAR(255) NOT NULL,
    available_funds DECIMAL(15,2) NOT NULL,
    deployed_funds DECIMAL(15,2) DEFAULT 0,
    payment_date DATE NOT NULL,
    deadline TIMESTAMP NOT NULL,
    min_discount_rate DECIMAL(5,2) NOT NULL,
    max_discount_rate DECIMAL(5,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'draft',
    auto_select BOOLEAN DEFAULT true,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    launched_at TIMESTAMP,
    closed_at TIMESTAMP
);

CREATE TABLE invoices (
    id UUID PRIMARY KEY,
    company_id UUID REFERENCES companies(id),
    supplier_id UUID REFERENCES suppliers(id),
    invoice_number VARCHAR(100) UNIQUE NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'DOP',
    issue_date DATE NOT NULL,
    due_date DATE NOT NULL,
    ncf_number VARCHAR(50), -- DGII fiscal number
    description TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE campaign_invoices (
    campaign_id UUID REFERENCES campaigns(id),
    invoice_id UUID REFERENCES invoices(id),
    added_at TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (campaign_id, invoice_id)
);

CREATE TABLE bids (
    id UUID PRIMARY KEY,
    campaign_id UUID REFERENCES campaigns(id),
    invoice_id UUID REFERENCES invoices(id),
    supplier_id UUID REFERENCES suppliers(id),
    discount_rate DECIMAL(5,2) NOT NULL,
    discount_amount DECIMAL(15,2) NOT NULL,
    net_amount DECIMAL(15,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'submitted',
    notes TEXT,
    submitted_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    selected_at TIMESTAMP,
    UNIQUE(campaign_id, invoice_id, supplier_id)
);

CREATE TABLE credit_notes (
    id UUID PRIMARY KEY,
    bid_id UUID REFERENCES bids(id),
    credit_note_number VARCHAR(100) UNIQUE NOT NULL,
    ncf_number VARCHAR(50),
    file_url VARCHAR(500),
    amount DECIMAL(15,2) NOT NULL,
    dgii_reference VARCHAR(100),
    status VARCHAR(50) DEFAULT 'pending',
    submitted_at TIMESTAMP DEFAULT NOW(),
    verified_at TIMESTAMP
);

CREATE TABLE payments (
    id UUID PRIMARY KEY,
    campaign_id UUID REFERENCES campaigns(id),
    bid_id UUID REFERENCES bids(id),
    amount DECIMAL(15,2) NOT NULL,
    payment_date DATE NOT NULL,
    bank_reference VARCHAR(100),
    bank_file_url VARCHAR(500),
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_campaigns_company ON campaigns(company_id);
CREATE INDEX idx_campaigns_status ON campaigns(status);
CREATE INDEX idx_invoices_supplier ON invoices(supplier_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_bids_campaign ON bids(campaign_id);
CREATE INDEX idx_bids_status ON bids(status);
```

## Core Features

### 1. Campaign Lifecycle

```
Draft → Active → Closed → Completed

Draft:
- Treasury creates campaign
- Sets parameters (funds, dates, rates)
- Uploads invoices
- Reviews preview

Active:
- Suppliers notified
- Bidding opens
- Real-time bid tracking
- Treasury monitors

Closed:
- Deadline reached
- Automated selection runs
- Winners notified
- Credit notes requested

Completed:
- Credit notes verified
- Payments processed
- Suppliers paid
- Analytics generated
```

### 2. Bid Calculation Logic

```typescript
// APR Calculation
function calculateAPR(
  discountRate: number, 
  daysToMaturity: number
): number {
  const netPayment = 100 - discountRate
  return (discountRate / netPayment) * (365 / daysToMaturity) * 100
}

// Example:
// Invoice: $25,000, Due: March 15, Early Pay: Feb 20
// Days to maturity: 23 days
// Supplier bids: 3.5% discount

// Discount amount: $25,000 × 0.035 = $875
// Net payment: $25,000 - $875 = $24,125
// APR: (3.5 / 96.5) × (365 / 23) × 100 = 57.5% (annualized)
```

### 3. Automated Selection Algorithm

```typescript
interface SelectionCriteria {
  maxYield: boolean           // Prioritize highest discount rates
  supplierDiversity: boolean  // Spread across suppliers
  invoiceMaturity: boolean    // Consider days to maturity
  supplierCategory: string[]  // Required categories
  maxPerSupplier?: number     // Cap per supplier
  minDiscountRate: number     // Minimum acceptable rate
}

function selectBids(
  bids: Bid[],
  availableFunds: number,
  criteria: SelectionCriteria
): Bid[] {
  // 1. Filter by minimum rate
  let eligible = bids.filter(b => b.discountRate >= criteria.minDiscountRate)
  
  // 2. Sort by discount rate (highest first)
  eligible.sort((a, b) => b.discountRate - a.discountRate)
  
  // 3. Apply diversity rules
  // 4. Apply fund constraints
  // 5. Return selected bids
}
```

## Next Steps

### Phase 1: Backend Foundation (2-3 weeks)

1. **Set up infrastructure**
   ```bash
   # Database
   - PostgreSQL on RDS or similar
   - Run schema migrations
   - Seed initial data
   
   # API Server
   - Express.js or Next.js API routes
   - Authentication (JWT)
   - Basic CRUD endpoints
   ```

2. **Implement core endpoints**
   - Authentication (login, register, JWT)
   - Campaigns (CRUD)
   - Suppliers (CRUD, bulk upload)
   - Invoices (CRUD, bulk upload)
   - Bids (create, update, list)

3. **Connect frontend to API**
   - Replace mock data with API calls
   - Add loading states
   - Handle errors
   - Implement state management

### Phase 2: Business Logic (2-3 weeks)

1. **Campaign engine**
   - Automated bid selection
   - Fund allocation logic
   - Status transitions
   - Notifications

2. **File processing**
   - CSV/Excel parsing
   - Field mapping engine
   - Validation
   - Error handling

3. **Calculations**
   - APR calculator
   - Discount amount
   - Yield comparison
   - Performance metrics

### Phase 3: Integrations (4-6 weeks)

1. **DGII Integration**
   - NCF validation
   - Credit note submission
   - XML generation
   - Compliance reporting

2. **Bank Integration**
   - Payment file generation (ACH, Wire)
   - Bank-specific formats
   - Reconciliation

3. **ERP Integration**
   - SAP connector
   - Oracle connector
   - Generic API

4. **Email/SMS**
   - SendGrid or AWS SES
   - Twilio for SMS
   - Template engine
   - Delivery tracking

### Phase 4: Testing & Deployment (2-3 weeks)

1. **Testing**
   - Unit tests
   - Integration tests
   - E2E tests
   - Load testing

2. **Security**
   - Penetration testing
   - Vulnerability assessment
   - Compliance audit

3. **Deployment**
   - CI/CD pipeline
   - Staging environment
   - Production deployment
   - Monitoring setup

## Integration Roadmap

### Priority 1: Core Operations
- Authentication system
- Campaign management API
- Bid submission system
- Basic analytics

### Priority 2: Compliance
- DGII integration
- Credit note validation
- Audit logging
- Regulatory reporting

### Priority 3: Automation
- Payment file generation
- Bank integrations
- Email/SMS notifications
- Automated selection

### Priority 4: Enterprise
- ERP connectors
- SSO integration
- Advanced permissions
- White-labeling

## Deployment Guide

### Production Checklist

```yaml
Infrastructure:
  ☐ PostgreSQL database (RDS recommended)
  ☐ Redis cache (ElastiCache recommended)
  ☐ S3 buckets for file storage
  ☐ CDN for static assets
  ☐ Load balancer
  ☐ Auto-scaling groups

Security:
  ☐ SSL certificates
  ☐ WAF configuration
  ☐ DDoS protection
  ☐ Backup strategy
  ☐ Disaster recovery plan

Monitoring:
  ☐ Application monitoring (DataDog/New Relic)
  ☐ Error tracking (Sentry)
  ☐ Log aggregation (CloudWatch/ELK)
  ☐ Uptime monitoring
  ☐ Performance metrics

Compliance:
  ☐ DGII certification
  ☐ Central Bank approval
  ☐ Data protection compliance
  ☐ Audit trail setup
  ☐ Legal review
```

### Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:pass@host:5432/dynamo
REDIS_URL=redis://host:6379

# API
API_URL=https://api.dynamo.com
API_SECRET_KEY=xxx

# AWS
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=xxx
AWS_SECRET_ACCESS_KEY=xxx
S3_BUCKET=dynamo-files

# DGII
DGII_API_URL=https://dgii.gov.do/api
DGII_API_KEY=xxx
DGII_CERT_PATH=/path/to/cert.pem

# Email/SMS
SENDGRID_API_KEY=xxx
TWILIO_ACCOUNT_SID=xxx
TWILIO_AUTH_TOKEN=xxx

# Monitoring
SENTRY_DSN=xxx
DATADOG_API_KEY=xxx
```

## Support & Documentation

- **Technical Documentation**: `/docs` folder
- **API Documentation**: `API_STRUCTURE.md`
- **Contributing**: `CONTRIBUTING.md`
- **Security**: `SECURITY.md`

---

**Dynamo Platform** - Built for the Dominican market, ready to scale globally.
