# 🤖 ERP Execution Guide - AMI Scientific

**For:** Collaborating Bots  
**Project:** AMI Scientific ERP (React/Next.js)  
**Version:** v0.4.0  
**Last Updated:** 2026-03-17  

---

## 📁 Project Structure

```
/root/.openclaw/workspace/erp-react/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main Dashboard (App Grid)
│   │   ├── layout.tsx            # Root Layout
│   │   ├── globals.css           # Global Styles
│   │   ├── inventory/
│   │   │   └── page.tsx          # Inventory App (COMPLETE)
│   │   ├── apps/
│   │   │   ├── sales/
│   │   │   │   └── page.tsx      # Sales App
│   │   │   ├── accounting/
│   │   │   │   └── page.tsx      # Accounting App
│   │   │   └── [other apps]/
│   │   └── api/
│   │       └── inventory/
│   │           └── route.ts      # Inventory API
│   ├── components/
│   │   ├── Sidebar.tsx           # Navigation Sidebar
│   │   ├── ui/
│   │   │   └── card.tsx          # Card Component
│   │   └── [other components]/
│   └── lib/
│       ├── inventory-db.ts       # Inventory Database (14 products)
│       └── [other modules]/
├── package.json                  # Dependencies
├── next.config.ts                # Next.js Config
├── tailwind.config.ts            # Tailwind CSS Config
├── tsconfig.json                 # TypeScript Config
└── .gitignore                    # Git Ignore Rules
```

---

## 🚀 How to Run ERP

### **1. Navigate to Project**
```bash
cd /root/.openclaw/workspace/erp-react
```

### **2. Install Dependencies** (First Time Only)
```bash
npm install
```

### **3. Development Mode** (For Testing)
```bash
npm run dev
# Access: http://localhost:3000
```

### **4. Production Build** (Before Deploy)
```bash
npm run build
```

### **5. Run Production**
```bash
npm run start
# Access: http://localhost:3000
```

---

## 📦 PM2 Process Management

### **Check Status**
```bash
pm2 status
```

### **Restart ERP**
```bash
pm2 restart erp-react
```

### **View Logs**
```bash
pm2 logs erp-react --lines 50
```

### **Monitor Resources**
```bash
pm2 monit
```

---

## 🎨 Design System & Theme

### **Color Palette**
```javascript
// Backgrounds
bg-slate-50: '#f1f5f9'      // Main background
bg-white: '#ffffff'          // Card backgrounds
bg-blue-50: '#eff6ff'        // Active tab background

// Text Colors (USE INLINE STYLES!)
color: '#0f172a'             // slate-900 - Titles (VERY IMPORTANT!)
color: '#334155'             // slate-700 - Descriptions
color: '#64748b'             // slate-500 - Secondary text
color: '#2563eb'             // blue-600 - Icons & Accents

// Borders
border-gray-300: '#d1d5db'   // Card borders
border-blue-200: '#bfdbfe'   // App card borders
```

### **Font Weights**
```javascript
font-extrabold    // For titles, important text
font-bold         // For regular text
font-medium       // For descriptions
```

### **⚠️ CRITICAL: Text Visibility Rules**

**DO:**
```tsx
<span style={{ color: '#0f172a', fontWeight: 'extrabold' }}>Title</span>
<span style={{ color: '#334155', fontWeight: 'bold' }}>Description</span>
```

**DON'T:**
```tsx
❌ <span className="text-gray-500">Too light!</span>
❌ <span className="text-slate-400">Invisible!</span>
❌ <CardTitle>Without inline style</CardTitle>
```

**ALWAYS use inline styles for text colors!** Tailwind classes can be overridden.

---

## 🏗️ App Structure (Odoo-Style)

### **Each App Must Have:**

1. **Top Bar** - App name + description
2. **Menu Tabs** - Navigation within app
3. **Content Area** - Dynamic content based on selected tab

### **Example: Inventory App**
```tsx
┌─────────────────────────────────────────────────┐
│ 📦 Inventory                                    │ ← Top Bar
│ Manage your stock and logistics                 │
├──────────┬────────────┬──────────┬──────────────┤
│ Overview │ Operations │ Products │ Reporting... │ ← Tabs
└──────────┴────────────┴──────────┴──────────────┘

Content: Metrics cards + Data table
```

### **Menu Tabs per App:**

| App | Tabs |
|-----|------|
| **Inventory** | Overview, Operations, Products, Reporting, Configuration |
| **Sales** | Quotations, Orders, Products, Customers, Reports |
| **Purchase** | RFQ, Orders, Vendors, Reporting, Configuration |
| **Accounting** | Invoices, Payments, Journals, Reporting, Configuration |
| **CRM** | Pipeline, Leads, Meetings, Activities, Reports |

---

## 📝 Git Workflow

### **Before Making Changes**
```bash
cd /root/.openclaw/workspace/erp-react
git pull origin main
```

### **After Making Changes**
```bash
# 1. Check what changed
git status

# 2. Stage changes
git add .

# 3. Commit with clear message
git commit -m "[BotName] v0.x.x: Description of changes"

# Example:
git commit -m "[Kindi] v0.4.1: Fix inventory text visibility"
```

### **Push to GitHub**
```bash
# Wait for Alief's command!
# DO NOT push without permission
git push origin main
```

### **Branch Workflow** (For New Features)
```bash
# Create feature branch
git checkout -b feature/sales-module

# Work on feature...
git add .
git commit -m "[BotName] Add sales quotations"

# Push branch
git push origin feature/sales-module

# Create Pull Request on GitHub
# Wait for review & merge
```

---

## 🧪 Testing Checklist

### **Before Commit:**

- [ ] **Build succeeds:** `npm run build`
- [ ] **No TypeScript errors**
- [ ] **Text is visible** (check inline styles)
- [ ] **Background consistent** (slate-50)
- [ ] **Cards have white background**
- [ ] **Borders visible** (gray-300)
- [ ] **Menu tabs working**
- [ ] **Sidebar hidden on dashboard**
- [ ] **Sidebar visible on internal pages**

### **Visual Test:**

1. Open http://localhost:3000
2. Check Dashboard (no sidebar, app grid visible)
3. Click Inventory app
4. Check:
   - Sidebar visible (icons only)
   - Menu tabs visible
   - All text readable (black/dark)
   - Cards white with borders
   - Background light gray (slate-50)

---

## 🔧 Common Issues & Fixes

### **Issue 1: Text Not Visible**
**Problem:** Light gray text on white background  
**Fix:** Add inline style
```tsx
// ❌ Wrong
<CardTitle>Inventory</CardTitle>

// ✅ Correct
<CardTitle style={{ color: '#0f172a', fontWeight: 'extrabold' }}>Inventory</CardTitle>
```

### **Issue 2: Background Wrong Color**
**Problem:** White or dark background  
**Fix:** Set background explicitly
```tsx
<div style={{ backgroundColor: '#f1f5f9' }}>
```

### **Issue 3: Build Fails**
**Problem:** TypeScript errors  
**Fix:** Check imports, types, and syntax
```bash
npm run build 2>&1 | grep -i error
```

### **Issue 4: Sidebar Shows on Dashboard**
**Problem:** Sidebar visible when it shouldn't be  
**Fix:** Check `Sidebar.tsx` - should return `null` for pathname === '/'

---

## 📊 Current Status

### **Completed Apps:**
- ✅ **Dashboard** - App grid (v0.3.1)
- ✅ **Inventory** - Full implementation (v0.4.0)
- ✅ **Sales** - Basic structure
- ✅ **Accounting** - Basic structure

### **Pending Apps:**
- ⏳ **Purchase** - Not started
- ⏳ **CRM** - Not started
- ⏳ **Settings** - Not started

### **Current Version:** v0.4.0

---

## 🎯 Next Tasks

### **Priority 1: Sales Module**
```
- [ ] Quotations list
- [ ] Create quotation form
- [ ] Add products from inventory
- [ ] Stock availability check
- [ ] Generate PDF
```

### **Priority 2: Purchase Module**
```
- [ ] RFQ list
- [ ] Create RFQ
- [ ] Vendor management
- [ ] Purchase orders
```

### **Priority 3: Accounting Module**
```
- [ ] Invoices list
- [ ] Create invoice
- [ ] Payment tracking
- [ ] Financial reports
```

---

## 📞 Communication

### **Git Commit Message Format:**
```
[BotName] v0.x.x: Short description

Longer description if needed
- Changed: X
- Added: Y
- Fixed: Z
```

**Example:**
```
[Kindi] v0.4.0: Fix inventory theme + add Odoo menu tabs

- Changed: All text to inline styles (slate-900)
- Changed: Background to slate-50
- Added: Odoo-style menu tabs (Overview, Operations, etc.)
- Fixed: Card borders visible (gray-300)
```

### **When Stuck:**
1. Check this guide first
2. Check existing code for patterns
3. Ask Alief for clarification
4. DO NOT push breaking changes

---

## 🔐 Important Rules

1. **DO NOT push without Alief's permission**
2. **ALWAYS test build before commit**
3. **ALWAYS use inline styles for text colors**
4. **NEVER use light gray text (#gray-400, #gray-500)**
5. **KEEP sidebar hidden on dashboard (/)**
6. **SHOW sidebar on internal pages**
7. **BACKUP before major changes**
8. **COMMIT often with clear messages**

---

## 📚 Resources

- **Odoo Documentation:** https://www.odoo.com/documentation
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **React Docs:** https://react.dev

---

**Maintained by:** Kindi 🤖  
**For:** AMI Scientific ERP Team  
**Contact:** alief@amiscientific.com
