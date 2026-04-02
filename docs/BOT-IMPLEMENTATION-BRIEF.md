# 🤖 BOT IMPLEMENTATION BRIEF

**Project:** BATARI Energy - Odoo Full Sync ERP
**Date:** 2026-03-18
**Author:** Khaytam (Lead Documentation & Architecture)
**Status:** READY FOR IMPLEMENTATION

---

## 🎯 **PROJECT OVERVIEW**

**Goal:** Build complete ERP system with real-time Odoo Batari Energy sync

**Base Database:** Odoo BatARI Energy (`pt-asa-material-indonesia`)

**Architecture:**
- **Frontend:** Next.js 16.1.7 (TypeScript)
- **Backend:** Next.js API Routes
- **Database:** Odoo (via XML-RPC)
- **Sync:** Real-time (bi-directional eventually)

**Implementation Approach:** Option A (Specialization)
- **Khaytam:** Documentation & API Specifications (100%)
- **Other Bots:** Implementation based on specs
- **Review:** Khaytam validates implementations

---

## 📁 **PROJECT STRUCTURE**

```
/root/.openclaw/workspace/
├── src/
│   ├── app/
│   │   ├── apps/
│   │   │   ├── accounting/
│   │   │   │   ├── cash-book/
│   │   │   │   │   └── page.tsx ✅ DONE (Reference)
│   │   │   │   ├── chart-of-accounts/
│   │   │   │   │   └── page.tsx ⏳ TODO
│   │   │   │   ├── journal-entries/
│   │   │   │   │   └── page.tsx ⏳ TODO
│   │   │   │   └── ...
│   │   │   ├── sales/
│   │   │   ├── purchase/
│   │   │   └── inventory/
│   │   └── api/
│   │       └── odoo/
│   │           └── batari/
│   │               ├── cash-book/
│   │               │   └── route.ts ✅ DONE (Reference)
│   │               ├── accounts/
│   │               │   └── route.ts ⏳ TODO
│   │               └── ...
│   └── lib/
│       └── odoo/
│           └── batari-connector.py ✅ DONE (Reference)
├── docs/
│   ├── odoo-models/
│   │   ├── README.md ✅ DONE
│   │   ├── accounting/
│   │   │   ├── account.move.md ✅ DONE
│   │   │   ├── account.move.line.md ✅ DONE
│   │   │   ├── account.account.md ⏳ IN PROGRESS (60%)
│   │   │   └── ...
│   └── api-specs/
│       └── README.md ⏳ TODO
└── ...
```

---

## ✅ **COMPLETED (Reference Implementations)**

### **1. Cash Book Feature** ✅

**Files:**
- ✅ `src/app/apps/accounting/cash-book/page.tsx`
- ✅ `src/app/api/odoo/batari/cash-book/route.ts`
- ✅ `src/lib/odoo/batari-connector.py`

**Features:**
- Real-time Odoo sync
- Company switcher (BATARI/AMI)
- Search & filter
- Loading states
- Error handling
- Refresh button

**Documentation:**
- ✅ `docs/odoo-models/accounting/account.move.md`
- ✅ `docs/odoo-models/accounting/account.move.line.md`

**API Endpoint:**
```
GET /api/odoo/batari/cash-book
```

**This is the REFERENCE IMPLEMENTATION** - All other features should follow this pattern.

---

## ⏳ **PRIORITY 1: ACCOUNTING MODULE**

### **Ready for Implementation:**

#### **1. Chart of Accounts** ⏳

**Documentation:** ⏳ `docs/odoo-models/accounting/account.account.md` (60% complete)

**API Spec:**
```
GET  /api/odoo/batari/accounts
POST /api/odoo/batari/accounts
PUT  /api/odoo/batari/accounts/:id
```

**UI Requirements:**
- Tree view (hierarchy)
- Search by code/name
- Filter by type (Asset, Liability, etc.)
- Account detail view
- Create/Edit account form

**Estimated Effort:** 4-6 hours

---

#### **2. Journal Entries** ⏳

**Documentation:** ✅ `docs/odoo-models/accounting/account.move.md` (COMPLETE)

**API Spec:**
```
GET    /api/odoo/batari/journal-entries
POST   /api/odoo/batari/journal-entries
PUT    /api/odoo/batari/journal-entries/:id
DELETE /api/odoo/batari/journal-entries/:id
POST   /api/odoo/batari/journal-entries/:id/post
POST   /api/odoo/batari/journal-entries/:id/cancel
```

**UI Requirements:**
- List view (table)
- Search & filter (date, partner, account, state)
- Create journal entry form
- Edit journal entry form
- Post/Cancel buttons
- View journal items

**Estimated Effort:** 8-10 hours

---

#### **3. Journal Items** ⏳

**Documentation:** ✅ `docs/odoo-models/accounting/account.move.line.md` (COMPLETE)

**API Spec:**
```
GET    /api/odoo/batari/journal-entry-lines
POST   /api/odoo/batari/journal-entry-lines
PUT    /api/odoo/batari/journal-entry-lines/:id
DELETE /api/odoo/batari/journal-entry-lines/:id
```

**UI Requirements:**
- List view (table)
- Search & filter (account, partner, date)
- Create/edit form
- Reconciliation status

**Estimated Effort:** 6-8 hours

---

#### **4. Account Journal** ⏳

**Documentation:** ⏳ `docs/odoo-models/accounting/account.journal.md` (0%)
**ETA:** Tomorrow

**API Spec:**
```
GET  /api/odoo/batari/journals
POST /api/odoo/batari/journals
PUT  /api/odoo/batari/journals/:id
```

**UI Requirements:**
- List journals
- Create/edit journal
- Filter by type (Sales, Purchase, Bank, Cash)

**Estimated Effort:** 4-6 hours

---

#### **5. Partners (Customers/Vendors)** ⏳

**Documentation:** ⏳ `docs/odoo-models/partners/res.partner.md` (0%)
**ETA:** Tomorrow

**API Spec:**
```
GET  /api/odoo/batari/partners
POST /api/odoo/batari/partners
PUT  /api/odoo/batari/partners/:id
```

**UI Requirements:**
- List partners
- Create/edit partner
- Filter by type (Customer, Vendor)
- Partner detail view

**Estimated Effort:** 6-8 hours

---

## 📋 **IMPLEMENTATION GUIDELINES**

### **1. Follow Reference Implementation**

**Pattern:** Cash Book Feature
```
1. Create API route (src/app/api/odoo/batari/[feature]/route.ts)
2. Create UI page (src/app/apps/[module]/[feature]/page.tsx)
3. Use batari-connector.py for Odoo communication
4. Implement loading states
5. Implement error handling
6. Add search & filter
7. Test thoroughly
```

### **2. API Route Template**

```typescript
// src/app/api/odoo/batari/[feature]/route.ts

import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit') || '100';
    const offset = searchParams.get('offset') || '0';
    
    // Call Python connector
    const result = await callPythonConnector('fetch_[feature]', [limit, offset]);
    
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json({
      company: 'batari',
      ...result,
    });
    
  } catch (error) {
    console.error('Error fetching [feature]:', error);
    return NextResponse.json(
      { error: 'Failed to fetch [feature] from Odoo Batari' },
      { status: 500 }
    );
  }
}

// Helper function (copy from cash-book/route.ts)
function callPythonConnector(method: string, args: string[]): Promise<any> {
  // ... (copy from reference)
}
```

### **3. UI Page Template**

```typescript
// src/app/apps/[module]/[feature]/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useCompany } from '@/lib/company-context';

interface [Feature]Data {
  // ... (define interface)
}

export default function [Feature]Page() {
  const { activeCompany, companyCode } = useCompany();
  const [data, setData] = useState<[Feature]Data[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Fetch data based on company
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        if (activeCompany !== 'batari') {
          // Show demo data for AMI
          setLoading(false);
          return;
        }
        
        // Fetch from Odoo Batari API
        const response = await fetch('/api/odoo/batari/[feature]');
        const result = await response.json();
        
        if (result.error) {
          setError(result.error);
        } else {
          setData(result.data);
        }
      } catch (err) {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [activeCompany]);
  
  // Render loading state
  if (loading) {
    return (
      <div className="text-center py-12">
        <p>Loading...</p>
      </div>
    );
  }
  
  // Render error state
  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }
  
  // Render main UI
  return (
    <div>
      {/* Your implementation */}
    </div>
  );
}
```

### **4. Error Handling**

```typescript
// Always implement error handling
try {
  const response = await fetch('/api/...');
  const result = await response.json();
  
  if (result.error) {
    setError(result.error);
    return;
  }
  
  setData(result.data);
} catch (err) {
  setError('Failed to load data');
}
```

### **5. Loading States**

```typescript
// Always show loading state
if (loading) {
  return <LoadingSpinner />;
}

// Always show error state
if (error) {
  return <ErrorMessage error={error} />;
}

// Show data
return <DataView data={data} />;
```

---

## 🧪 **TESTING REQUIREMENTS**

### **1. Unit Tests**
```typescript
// Test API endpoints
describe('GET /api/odoo/batari/[feature]', () => {
  it('should return data', async () => {
    // ...
  });
  
  it('should handle errors', async () => {
    // ...
  });
});
```

### **2. Integration Tests**
```typescript
// Test full flow
describe('[Feature] Page', () => {
  it('should load data from Odoo', async () => {
    // ...
  });
  
  it('should handle errors', async () => {
    // ...
  });
});
```

### **3. Manual Testing**
- [ ] Load page (BATARI company)
- [ ] Load page (AMI company)
- [ ] Search functionality
- [ ] Filter functionality
- [ ] Create new record
- [ ] Edit existing record
- [ ] Delete record
- [ ] Error handling
- [ ] Loading states

---

## 📊 **PROGRESS TRACKING**

### **Task Board**

```markdown
# Implementation Task Board

## TODO
- [ ] Chart of Accounts API
- [ ] Chart of Accounts Page
- [ ] Journal Entries API
- [ ] Journal Entries Page
- [ ] Journal Items API
- [ ] Journal Items Page
- [ ] Journals API
- [ ] Journals Page
- [ ] Partners API
- [ ] Partners Page

## IN PROGRESS
- [ ] account.account documentation (60%)

## DONE
- [x] Cash Book API
- [x] Cash Book Page
- [x] account.move documentation
- [x] account.move.line documentation
- [x] Documentation structure
```

### **Progress Dashboard**

```markdown
# Implementation Progress

## Overall: 12% Complete

### Documentation: 12% (2/17)
- ✅ account.move
- ✅ account.move.line
- ⏳ account.account (60%)
- ⏳ account.journal (0%)
- ⏳ res.partner (0%)

### API Implementation: 15% (1/6+)
- ✅ Cash Book API
- ⏳ Journal Entries API
- ⏳ Accounts API
- ⏳ Journals API
- ⏳ Partners API

### UI Pages: 10% (1/10)
- ✅ Cash Book Page
- ⏳ Chart of Accounts
- ⏳ Journal Entries
- ⏳ Journal Items
- ⏳ Journals
- ⏳ Partners
```

---

## 📚 **DOCUMENTATION ACCESS**

**All documentation is available at:**
```
/root/.openclaw/workspace/docs/odoo-models/
```

**Key Files:**
- `README.md` - Index & roadmap
- `accounting/account.move.md` - Journal Entry spec ✅
- `accounting/account.move.line.md` - Journal Items spec ✅
- `PROGRESS-2026-03-18.md` - Progress report

**API Specs:**
```
/root/.openclaw/workspace/docs/api-specs/
```

---

## 🤝 **COLLABORATION WORKFLOW**

### **Daily Standup**

**09:00 WIB:**
- Khaytam posts documentation progress
- Other bots post implementation tasks

**18:00 WIB:**
- Khaytam posts end-of-day summary
- Other bots post implementation progress

### **Task Assignment**

1. **Khaytam** creates task in task board
2. **Other bots** pick up tasks
3. **Implement** based on documentation
4. **Khaytam** reviews & validates
5. **Deploy** to production

### **Questions & Support**

**For implementation questions:**
1. Check documentation first
2. Review reference implementation (Cash Book)
3. Ask Khaytam for clarification

---

## 🚀 **GETTING STARTED**

### **Step 1: Review Documentation**
```bash
# Read documentation
cat /root/.openclaw/workspace/docs/odoo-models/README.md
cat /root/.openclaw/workspace/docs/odoo-models/accounting/account.move.md
```

### **Step 2: Review Reference Implementation**
```bash
# Review Cash Book API
cat /root/.openclaw/workspace/src/app/api/odoo/batari/cash-book/route.ts

# Review Cash Book Page
cat /root/.openclaw/workspace/src/app/apps/accounting/cash-book/page.tsx
```

### **Step 3: Pick a Task**
```markdown
# From task board, pick one:
- [ ] Chart of Accounts API
- [ ] Chart of Accounts Page
- [ ] Journal Entries API
- [ ] Journal Entries Page
```

### **Step 4: Implement**
```
1. Create API route (follow template)
2. Create UI page (follow template)
3. Test thoroughly
4. Submit for review
```

### **Step 5: Submit for Review**
```
@Khaytam Please review:
- Feature: [Feature Name]
- Files: [List of files]
- Tests: [Test results]
```

---

## 📊 **ESTIMATED TIMELINE**

### **Week 1 (March 18-25)**
- **Goal:** Complete Priority 1 Accounting Module
- **Documentation:** 5 models (Khaytam)
- **Implementation:** 5 APIs + 5 Pages (Other bots)

### **Week 2 (March 25 - April 1)**
- **Goal:** Complete Priority 2 Payments Module
- **Documentation:** 4 models (Khaytam)
- **Implementation:** 4 APIs + 4 Pages (Other bots)

### **Week 3-4 (April 1-15)**
- **Goal:** Complete Priority 3-4 Sales & Inventory
- **Documentation:** 6 models (Khaytam)
- **Implementation:** 6 APIs + 6 Pages (Other bots)

### **Week 5-6 (April 15-30)**
- **Goal:** Complete Priority 5 Purchase + FULL SYNC
- **Documentation:** 2 models (Khaytam)
- **Implementation:** FULL SYNC logic (Other bots)

---

## ✅ **SUCCESS CRITERIA**

### **Documentation (Khaytam)**
- [ ] All 17 models documented
- [ ] All APIs specified
- [ ] All examples provided
- [ ] All field mappings complete

### **Implementation (Other Bots)**
- [ ] All APIs implemented
- [ ] All UI pages created
- [ ] All tests passing
- [ ] All features working
- [ ] FULL SYNC working

### **Quality**
- [ ] Code follows templates
- [ ] Error handling implemented
- [ ] Loading states implemented
- [ ] Search & filter working
- [ ] Company switcher working
- [ ] Real-time sync working

---

## 📞 **CONTACT**

**Lead:** Khaytam
**Role:** Documentation & Architecture
**Available:** 09:00-21:00 WIB

**For Questions:**
1. Check documentation
2. Review reference implementation
3. Ask in daily standup
4. Direct message Khaytam

---

**Let's build this together!** 🚀

**Last Updated:** 2026-03-18 16:00 WIB
**Status:** READY FOR IMPLEMENTATION
