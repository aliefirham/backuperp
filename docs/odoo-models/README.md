# 📊 ODOO MODELS DOCUMENTATION - BATARI Energy

**Base Database:** Odoo Batari Energy (`pt-asa-material-indonesia`)
**Documentation For:** ERP Integration & Full Sync Implementation
**Status:** IN PROGRESS

---

## 🎯 **DOCUMENTATION PURPOSE**

This documentation serves as:
1. **Base Structure** for BATARI Energy Odoo instance
2. **Foundation** for AMI Scientific Odoo instance (separate structure)
3. **Specification** for bot developers to build applications
4. **Reference** for API integration & sync implementation

---

## 📚 **DOCUMENTATION STRUCTURE**

```
/docs/odoo-models/
├── README.md (this file)
├── accounting/
│   ├── account.move.md
│   ├── account.move.line.md
│   ├── account.account.md
│   ├── account.journal.md
│   ├── account.payment.md
│   ├── account.bank.statement.md
│   ├── account.bank.statement.line.md
│   └── account.reconcile.model.md
├── partners/
│   └── res.partner.md
├── sales/
│   ├── sale.order.md
│   └── sale.order.line.md
├── inventory/
│   ├── product.product.md
│   ├── product.template.md
│   ├── stock.quant.md
│   └── stock.move.md
└── purchase/
    ├── purchase.order.md
    └── purchase.order.line.md
```

---

## 📋 **MODELS BY PRIORITY**

### **Priority 1: Accounting (Critical)** 🟢 IN PROGRESS

| Model | Status | Documentation | ERP Mapping | API Spec |
|-------|--------|---------------|-------------|----------|
| account.move | ✅ DONE | [Link](accounting/account.move.md) | ✅ DONE | ✅ DONE |
| account.move.line | ⏳ IN PROGRESS | [Link](accounting/account.move.line.md) | ⏳ PENDING | ⏳ PENDING |
| account.account | ⏳ PENDING | [Link](accounting/account.account.md) | ⏳ PENDING | ⏳ PENDING |
| account.journal | ⏳ PENDING | [Link](accounting/account.journal.md) | ⏳ PENDING | ⏳ PENDING |
| res.partner | ⏳ PENDING | [Link](partners/res.partner.md) | ⏳ PENDING | ⏳ PENDING |

### **Priority 2: Payments** 🟡 PENDING

| Model | Status | Documentation | ERP Mapping | API Spec |
|-------|--------|---------------|-------------|----------|
| account.payment | ⏳ PENDING | [Link](accounting/account.payment.md) | ⏳ PENDING | ⏳ PENDING |
| account.bank.statement | ⏳ PENDING | [Link](accounting/account.bank.statement.md) | ⏳ PENDING | ⏳ PENDING |
| account.bank.statement.line | ⏳ PENDING | [Link](accounting/account.bank.statement.line.md) | ⏳ PENDING | ⏳ PENDING |
| account.reconcile.model | ⏳ PENDING | [Link](accounting/account.reconcile.model.md) | ⏳ PENDING | ⏳ PENDING |

### **Priority 3: Sales** ⚪ PENDING

| Model | Status | Documentation | ERP Mapping | API Spec |
|-------|--------|---------------|-------------|----------|
| sale.order | ⏳ PENDING | [Link](sales/sale.order.md) | ⏳ PENDING | ⏳ PENDING |
| sale.order.line | ⏳ PENDING | [Link](sales/sale.order.line.md) | ⏳ PENDING | ⏳ PENDING |

### **Priority 4: Inventory** ⚪ PENDING

| Model | Status | Documentation | ERP Mapping | API Spec |
|-------|--------|---------------|-------------|----------|
| product.product | ⏳ PENDING | [Link](inventory/product.product.md) | ⏳ PENDING | ⏳ PENDING |
| product.template | ⏳ PENDING | [Link](inventory/product.template.md) | ⏳ PENDING | ⏳ PENDING |
| stock.quant | ⏳ PENDING | [Link](inventory/stock.quant.md) | ⏳ PENDING | ⏳ PENDING |
| stock.move | ⏳ PENDING | [Link](inventory/stock.move.md) | ⏳ PENDING | ⏳ PENDING |

### **Priority 5: Purchase** ⚪ PENDING

| Model | Status | Documentation | ERP Mapping | API Spec |
|-------|--------|---------------|-------------|----------|
| purchase.order | ⏳ PENDING | [Link](purchase/purchase.order.md) | ⏳ PENDING | ⏳ PENDING |
| purchase.order.line | ⏳ PENDING | [Link](purchase/purchase.order.line.md) | ⏳ PENDING | ⏳ PENDING |

---

## 🔌 **API SPECIFICATIONS**

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/odoo/batari/cash-book` | GET | Fetch cash book entries | ✅ DONE |
| `/api/odoo/batari/journal-entries` | GET/POST/PUT | Journal entries CRUD | ⏳ PENDING |
| `/api/odoo/batari/accounts` | GET/POST/PUT | Chart of accounts CRUD | ⏳ PENDING |
| `/api/odoo/batari/payments` | GET/POST/PUT | Payments CRUD | ⏳ PENDING |
| `/api/odoo/batari/bank-statements` | GET/POST/PUT | Bank statements CRUD | ⏳ PENDING |
| `/api/odoo/batari/reconcile` | POST | Reconcile transactions | ⏳ PENDING |

**Full API Spec:** [API Specifications](/docs/api-specs/README.md)

---

## 🏗️ **IMPLEMENTATION PHASES**

### **Phase 1: Documentation** 📋
- **Status:** IN PROGRESS (20% complete)
- **Timeline:** 4-6 weeks
- **Deliverable:** Complete model documentation

### **Phase 2: READ Implementation** 📖
- **Status:** IN PROGRESS (20% complete)
- **Timeline:** 2-3 weeks
- **Deliverable:** READ API for all models

### **Phase 3: WRITE Implementation** ✍️
- **Status:** NOT STARTED
- **Timeline:** 3-4 weeks
- **Deliverable:** CREATE/UPDATE API for all models

### **Phase 4: FULL SYNC** 🔄
- **Status:** NOT STARTED
- **Timeline:** 2-3 weeks
- **Deliverable:** Bi-directional sync

---

## 📊 **BATARI vs AMI STRUCTURE**

### **BATARI Energy (Base)**
- **Database:** `pt-asa-material-indonesia`
- **URL:** `https://pt-asa-material-indonesia.odoo.com`
- **Purpose:** EPC, PLTS, Battery Pack
- **Models:** All accounting, sales, inventory, purchase

### **AMI Scientific (Separate Structure)**
- **Database:** `ami-scientific` (separate instance)
- **URL:** TBD
- **Purpose:** Scientific equipment distribution
- **Models:** Similar structure, different data
- **Mapping:** Based on BATARI structure with modifications

---

## 📝 **DOCUMENTATION TEMPLATE**

Each model documentation includes:

```markdown
# Model: [model.name]

## Overview
- Purpose
- Odoo Model Info
- Related Models

## Database Structure
- Table Name
- Fields (complete list with types)
- Relationships (Many2one, One2many, Many2many)

## Business Logic
- Validation Rules
- Workflows
- Constraints

## API Methods
- READ (search_read)
- CREATE (create)
- WRITE (write)
- DELETE (unlink)
- Custom Methods

## ERP Mapping
- TypeScript Interface
- Field Mapping Table
- Transform Functions

## API Specification
- Endpoint
- Method
- Parameters
- Response Format
- Error Handling

## Examples
- Sample Data
- Sample API Calls
- Sample Code
```

---

## 🚀 **CURRENT PROGRESS**

**Completed:**
- ✅ account.move (Cash Book) - Documentation & API
- ✅ Cash Book API Endpoint
- ✅ Cash Book ERP Integration

**In Progress:**
- ⏳ account.move.line - Documentation
- ⏳ account.account - Documentation

**Next Up:**
- account.journal
- res.partner
- account.payment

---

**Last Updated:** 2026-03-18
**Author:** Khaytam (AI Developer)
**Status:** IN PROGRESS
