# Dynamo Platform - API Structure & Backend Architecture

## API Overview

This document outlines the complete API structure for the Dynamo Dynamic Discounting Platform. The API follows REST principles and uses JSON for data exchange.

## Base URL
```
Production: https://api.dynamo.com/v1
Staging: https://staging-api.dynamo.com/v1
Development: http://localhost:3001/v1
```

## Authentication

All API requests require authentication using JWT tokens.

```typescript
// Login
POST /auth/login
Request:
{
  "email": "user@company.com",
  "password": "secure_password"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "refresh_token_here",
  "user": {
    "id": "user_123",
    "email": "user@company.com",
    "role": "treasury",
    "company": {
      "id": "comp_456",
      "name": "Company Inc."
    }
  }
}

// Headers for authenticated requests
Authorization: Bearer {token}
```

## API Endpoints

### 1. Campaigns

#### Create Campaign
```typescript
POST /campaigns
Request:
{
  "name": "Q1 2025 Discount Campaign",
  "availableFunds": 500000,
  "paymentDate": "2025-03-15T00:00:00Z",
  "deadline": "2025-03-10T23:59:59Z",
  "minDiscountRate": 2.5,
  "maxDiscountRate": 8.0,
  "invoiceIds": ["inv_001", "inv_002", "inv_003"],
  "rules": {
    "autoSelect": true,
    "supplierCategories": ["distribution", "services"],
    "maxPerSupplier": 100000
  }
}

Response:
{
  "id": "camp_789",
  "status": "draft",
  "createdAt": "2025-02-01T10:00:00Z",
  ...campaign_data
}
```

#### List Campaigns
```typescript
GET /campaigns?status=active&page=1&limit=20&sort=createdAt:desc

Response:
{
  "campaigns": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "pages": 3
  }
}
```

#### Get Campaign Details
```typescript
GET /campaigns/:id

Response:
{
  "id": "camp_789",
  "name": "Q1 2025 Discount Campaign",
  "status": "active",
  "availableFunds": 500000,
  "deployedFunds": 325000,
  "invoices": [...],
  "bids": [...],
  "metrics": {
    "participatingSuppliers": 12,
    "totalBids": 45,
    "averageDiscountRate": 4.2,
    "estimatedYield": 5.1
  }
}
```

#### Launch Campaign
```typescript
POST /campaigns/:id/launch
Response:
{
  "id": "camp_789",
  "status": "active",
  "launchedAt": "2025-02-01T12:00:00Z",
  "notificationsSent": 35
}
```

#### Close Campaign
```typescript
POST /campaigns/:id/close
Response:
{
  "id": "camp_789",
  "status": "closed",
  "closedAt": "2025-02-10T23:59:59Z",
  "selectedBids": [...],
  "totalSavings": 21500
}
```

### 2. Bids

#### Submit Bid
```typescript
POST /campaigns/:campaignId/bids
Request:
{
  "invoiceId": "inv_001",
  "discountRate": 3.5,
  "notes": "Early payment preferred"
}

Response:
{
  "id": "bid_123",
  "status": "submitted",
  "invoice": {...},
  "discountRate": 3.5,
  "discountAmount": 875,
  "netAmount": 24125,
  "estimatedAPR": 4.2,
  "submittedAt": "2025-02-05T14:30:00Z"
}
```

#### Update Bid
```typescript
PUT /campaigns/:campaignId/bids/:bidId
Request:
{
  "discountRate": 4.0
}

Response:
{
  "id": "bid_123",
  "discountRate": 4.0,
  "updatedAt": "2025-02-05T15:00:00Z"
}
```

#### List My Bids
```typescript
GET /campaigns/:campaignId/bids/me

Response:
{
  "bids": [
    {
      "id": "bid_123",
      "invoice": {...},
      "discountRate": 3.5,
      "status": "submitted",
      "rank": 2 // Position in bidding (if visible)
    }
  ]
}
```

#### Accept Bid (Supplier)
```typescript
POST /campaigns/:campaignId/bids/:bidId/accept
Request:
{
  "creditNoteUrl": "https://storage.dynamo.com/notes/cn_001.pdf",
  "creditNoteNumber": "NC-2025-001"
}

Response:
{
  "id": "bid_123",
  "status": "accepted",
  "paymentScheduled": "2025-02-20T00:00:00Z"
}
```

### 3. Suppliers

#### Create Supplier
```typescript
POST /suppliers
Request:
{
  "rnc": "130-12345-6",
  "name": "Supplier Inc.",
  "email": "contact@supplier.com",
  "phone": "+18095551234",
  "category": "distribution",
  "address": "123 Main St, Santo Domingo",
  "bankAccount": {
    "number": "1234567890",
    "bank": "Banco Popular",
    "accountType": "checking"
  }
}

Response:
{
  "id": "sup_456",
  "status": "pending_verification",
  "invitationSent": true,
  "createdAt": "2025-02-01T10:00:00Z"
}
```

#### Bulk Upload Suppliers
```typescript
POST /suppliers/bulk
Content-Type: multipart/form-data
FormData: { 
  file: suppliers.csv,
  mapping: {
    "RNC": "rnc",
    "Nombre": "name",
    "Email": "email"
  }
}

Response:
{
  "jobId": "job_789",
  "status": "processing",
  "totalRows": 50,
  "processedRows": 0
}
```

#### Get Bulk Upload Status
```typescript
GET /suppliers/bulk/:jobId

Response:
{
  "jobId": "job_789",
  "status": "completed",
  "totalRows": 50,
  "successCount": 48,
  "errorCount": 2,
  "errors": [
    {
      "row": 15,
      "error": "Invalid RNC format"
    }
  ]
}
```

#### List Suppliers
```typescript
GET /suppliers?category=distribution&status=active&page=1&limit=20

Response:
{
  "suppliers": [...],
  "pagination": {...}
}
```

#### Update Supplier
```typescript
PUT /suppliers/:id
Request:
{
  "email": "newemail@supplier.com",
  "phone": "+18095559999"
}

Response:
{
  "id": "sup_456",
  "email": "newemail@supplier.com",
  "updatedAt": "2025-02-01T11:00:00Z"
}
```

#### Supplier Statistics
```typescript
GET /suppliers/:id/stats

Response:
{
  "totalInvoices": 45,
  "totalAmount": 1250000,
  "averageDiscountRate": 3.8,
  "participationRate": 85,
  "averageResponseTime": "4.5 hours",
  "campaigns": {
    "participated": 12,
    "won": 8
  }
}
```

### 4. Invoices

#### Create Invoice
```typescript
POST /invoices
Request:
{
  "invoiceNumber": "FAC-2025-001",
  "supplierId": "sup_456",
  "amount": 25000,
  "currency": "DOP",
  "issueDate": "2025-01-15",
  "dueDate": "2025-03-15",
  "description": "Office supplies Q1",
  "ncfNumber": "B0100000001", // DGII fiscal number
  "items": [
    {
      "description": "Paper reams",
      "quantity": 100,
      "unitPrice": 150,
      "amount": 15000
    }
  ]
}

Response:
{
  "id": "inv_001",
  "status": "pending_verification",
  "createdAt": "2025-02-01T10:00:00Z"
}
```

#### Bulk Upload Invoices
```typescript
POST /invoices/bulk
Content-Type: multipart/form-data
FormData: { 
  file: invoices.xlsx,
  mapping: {...}
}

Response:
{
  "jobId": "job_890",
  "status": "processing"
}
```

#### List Invoices
```typescript
GET /invoices?supplierId=sup_456&status=pending&page=1

Response:
{
  "invoices": [...],
  "pagination": {...}
}
```

#### Verify Invoice
```typescript
POST /invoices/:id/verify
Request:
{
  "dgiiVerification": {
    "ncfValid": true,
    "supplierRncValid": true
  }
}

Response:
{
  "id": "inv_001",
  "status": "verified",
  "verifiedAt": "2025-02-01T11:00:00Z"
}
```

### 5. Payments

#### Generate Payment File
```typescript
POST /campaigns/:id/payments/generate
Request:
{
  "bank": "banco_popular",
  "format": "ach",
  "selectedBids": ["bid_123", "bid_456"]
}

Response:
{
  "id": "pay_789",
  "fileUrl": "https://storage.dynamo.com/payments/pay_789.txt",
  "totalAmount": 245000,
  "totalTransactions": 15,
  "generatedAt": "2025-02-20T10:00:00Z"
}
```

#### List Payments
```typescript
GET /payments?campaignId=camp_789&status=completed

Response:
{
  "payments": [...],
  "total": 1250000
}
```

#### Mark Payment as Completed
```typescript
POST /payments/:id/complete
Request:
{
  "bankReference": "REF123456",
  "completedAt": "2025-02-20T14:30:00Z"
}

Response:
{
  "id": "pay_789",
  "status": "completed",
  "notificationsSent": 15
}
```

### 6. Analytics

#### Dashboard Metrics
```typescript
GET /analytics/dashboard?period=30d

Response:
{
  "period": "30d",
  "metrics": {
    "totalDeployed": 3550000,
    "totalEarned": 14663,
    "averageYield": 5.6,
    "activeCampaigns": 3,
    "activeSuppliers": 45,
    "pendingInvoices": 120
  },
  "trends": {
    "deployed": [
      { "date": "2025-01-01", "amount": 450000 },
      ...
    ],
    "yield": [...],
    "participation": [...]
  }
}
```

#### Yield Comparison
```typescript
GET /analytics/yield-comparison?period=6m

Response:
{
  "instruments": [
    {
      "name": "dynamo",
      "label": "Descuento Dinámico",
      "data": [
        { "month": "2025-01", "yield": 4.2 },
        { "month": "2025-02", "yield": 4.5 },
        ...
      ]
    },
    {
      "name": "bank_deposits",
      "label": "Depósitos Bancarios",
      "data": [...]
    },
    {
      "name": "government_bonds",
      "label": "Bonos del Gobierno",
      "data": [...]
    }
  ]
}
```

#### Campaign Performance Report
```typescript
GET /analytics/campaigns/:id/report

Response:
{
  "campaign": {...},
  "performance": {
    "participationRate": 85,
    "averageDiscountRate": 4.2,
    "totalSavings": 21500,
    "yieldVsBenchmark": 3.2,
    "supplierSatisfaction": 4.5
  },
  "distribution": {
    "byCategory": [...],
    "bySupplier": [...],
    "byInvoiceSize": [...]
  }
}
```

### 7. DGII Integration

#### Validate NCF
```typescript
POST /dgii/validate-ncf
Request:
{
  "ncf": "B0100000001",
  "supplierRnc": "130-12345-6",
  "amount": 25000
}

Response:
{
  "valid": true,
  "details": {
    "sequence": "B01",
    "number": "00000001",
    "status": "active",
    "expirationDate": "2025-12-31"
  }
}
```

#### Submit Credit Note
```typescript
POST /dgii/credit-notes
Request:
{
  "invoiceId": "inv_001",
  "ncfCreditNote": "B0400000001",
  "amount": 875,
  "reason": "Early payment discount",
  "xmlFile": "base64_encoded_xml"
}

Response:
{
  "id": "cn_123",
  "status": "submitted",
  "dgiiReference": "REF-2025-001",
  "submittedAt": "2025-02-20T10:00:00Z"
}
```

### 8. Notifications

#### Send Notification
```typescript
POST /notifications/send
Request:
{
  "recipients": ["sup_456"],
  "type": "campaign_invitation",
  "channels": ["email", "sms"],
  "data": {
    "campaignId": "camp_789",
    "deadline": "2025-03-10T23:59:59Z"
  }
}

Response:
{
  "id": "notif_123",
  "status": "sent",
  "deliveryStatus": {
    "email": "delivered",
    "sms": "delivered"
  }
}
```

#### Notification Templates
```typescript
GET /notifications/templates

Response:
{
  "templates": [
    {
      "id": "campaign_invitation",
      "name": "Campaign Invitation",
      "subject": "Nueva Campaña de Descuento Disponible",
      "channels": ["email", "sms"]
    },
    ...
  ]
}
```

## WebSocket Events

For real-time updates:

```typescript
// Connect
ws://api.dynamo.com/v1/ws?token={jwt_token}

// Events
{
  "event": "bid_submitted",
  "data": {
    "campaignId": "camp_789",
    "bidCount": 15,
    "averageRate": 4.1
  }
}

{
  "event": "campaign_closed",
  "data": {
    "campaignId": "camp_789",
    "selectedBids": 12,
    "totalAmount": 325000
  }
}
```

## Error Handling

All errors follow this format:

```typescript
{
  "error": {
    "code": "INVALID_DISCOUNT_RATE",
    "message": "Discount rate must be between 2.5% and 8%",
    "details": {
      "field": "discountRate",
      "provided": 10,
      "min": 2.5,
      "max": 8.0
    }
  }
}
```

Common error codes:
- `UNAUTHORIZED`: Invalid or missing authentication
- `FORBIDDEN`: User doesn't have permission
- `NOT_FOUND`: Resource not found
- `VALIDATION_ERROR`: Invalid request data
- `RATE_LIMIT_EXCEEDED`: Too many requests
- `CAMPAIGN_CLOSED`: Cannot bid on closed campaign
- `INSUFFICIENT_FUNDS`: Not enough available funds

## Rate Limiting

- General API: 1000 requests/hour per user
- Bid submissions: 100 requests/hour per user
- Bulk uploads: 10 requests/hour per user

Headers:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 950
X-RateLimit-Reset: 1612137600
```

## Webhooks

Register webhooks to receive events:

```typescript
POST /webhooks
Request:
{
  "url": "https://your-server.com/webhooks/dynamo",
  "events": [
    "campaign.created",
    "campaign.closed",
    "bid.submitted",
    "bid.selected",
    "payment.completed"
  ],
  "secret": "your_webhook_secret"
}

// Webhook payload example
POST https://your-server.com/webhooks/dynamo
Headers:
X-Dynamo-Signature: sha256=...
{
  "event": "bid.submitted",
  "timestamp": "2025-02-05T14:30:00Z",
  "data": {
    "bidId": "bid_123",
    "campaignId": "camp_789",
    "supplierId": "sup_456",
    "discountRate": 3.5
  }
}
```

## Data Models

### Campaign
```typescript
interface Campaign {
  id: string
  name: string
  status: 'draft' | 'active' | 'closed' | 'completed'
  availableFunds: number
  deployedFunds: number
  paymentDate: Date
  deadline: Date
  minDiscountRate: number
  maxDiscountRate: number
  rules: CampaignRules
  invoices: Invoice[]
  bids: Bid[]
  createdAt: Date
  updatedAt: Date
}
```

### Bid
```typescript
interface Bid {
  id: string
  campaignId: string
  invoiceId: string
  supplierId: string
  discountRate: number
  discountAmount: number
  netAmount: number
  status: 'submitted' | 'selected' | 'accepted' | 'rejected' | 'paid'
  creditNote?: CreditNote
  submittedAt: Date
  selectedAt?: Date
  paidAt?: Date
}
```

### Supplier
```typescript
interface Supplier {
  id: string
  rnc: string
  name: string
  email: string
  phone: string
  category: string
  status: 'active' | 'inactive' | 'pending_verification'
  bankAccount: BankAccount
  address: Address
  createdAt: Date
  updatedAt: Date
}
```

### Invoice
```typescript
interface Invoice {
  id: string
  invoiceNumber: string
  supplierId: string
  amount: number
  currency: string
  issueDate: Date
  dueDate: Date
  status: 'pending' | 'verified' | 'in_campaign' | 'paid'
  ncfNumber: string
  description: string
  items: InvoiceItem[]
  createdAt: Date
}
```

---

This API structure provides a complete foundation for implementing the Dynamo platform backend.
