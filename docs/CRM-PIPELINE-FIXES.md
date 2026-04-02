# 🔧 CRM Pipeline Branch - Issues & Fixes Needed

**Branch:** `feature/crm-pipeline-horizontal`  
**Date:** 2026-03-19  
**Status:** ❌ Cannot merge - needs fixes

---

## ❌ **ISSUES:**

### **1. SSR Error - Window Not Defined**
```
Error: ReferenceError: window is not defined
Location: PipelineBoard component
```

**Problem:**
- PipelineBoard uses `window` object in client component
- Next.js tries to prerender on server
- `window` doesn't exist on server

**Fix:**
```tsx
// Add 'use client' directive at top of PipelineBoard.tsx
'use client';

import { useState, useEffect } from 'react';
// ... rest of code
```

### **2. Props Type Mismatch**
```
Error: Type '{ leads: CrmLead[]; stages: CrmStage[]; company: string; }' 
       is not assignable to type 'IntrinsicAttributes'
```

**Problem:**
- CRM page passes props to PipelineBoard
- PipelineBoard doesn't accept props (fetches data internally)

**Fix:**
```tsx
// In CRM page.tsx - remove props
<PipelineBoard />

// PipelineBoard should fetch data internally
const [leads, setLeads] = useState<CrmLead[]>([]);
const [stages, setStages] = useState<CrmStage[]>(DEFAULT_STAGES);

useEffect(() => {
  // Fetch leads from API
  // Fetch stages from API
}, []);
```

---

## ✅ **WHAT'S GOOD:**

1. ✅ Horizontal pipeline layout (Odoo-style)
2. ✅ Drag & drop functionality
3. ✅ Stage management (New, Qualified, Won, Lost)
4. ✅ Lead cards with proper info
5. ✅ Company switcher integration

---

## 🎯 **ACTION REQUIRED:**

**For Khawarizmi:**

1. **Add `'use client'`** to PipelineBoard.tsx
2. **Remove props** from PipelineBoard usage in CRM page
3. **Make PipelineBoard fetch data** from API internally
4. **Test build:** `npm run build`
5. **Rebase on main:** `git rebase main`
6. **Create new PR**

---

## 📝 **ALTERNATIVE:**

If fixing is too complex, we can:
1. Keep simple CRM page (current main)
2. Create new branch for pipeline feature
3. Merge when ready

---

**Please fix and resubmit!** 🙏
