# Model: account.move

## Overview

**Purpose:** Journal Entry / Invoice / Bill / Payment

**Odoo Model:** `account.move`

**Table:** `account_move`

**Type:** Model (Base for all accounting transactions)

**Related Models:**
- `account.move.line` (One2many) - Journal items
- `res.partner` (Many2one) - Customer/Vendor
- `account.journal` (Many2one) - Journal
- `account.payment` (One2many) - Linked payments

---

## Database Structure

### Table: `account_move`

| Column | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| id | Integer | Auto | - | Primary Key |
| name | Char(64) | Auto | - | Sequence Number (e.g., "INV/2026/00001") |
| date | Date | Yes | - | Transaction Date |
| partner_id | Integer (FK) | No | NULL | Customer/Vendor (res.partner) |
| journal_id | Integer (FK) | Yes | - | Journal (account.journal) |
| state | Selection | Yes | 'draft' | Status: draft, posted, cancel |
| move_type | Selection | Yes | 'entry' | Type: entry, out_invoice, in_invoice, out_refund, in_refund |
| amount_total | Float | Computed | 0 | Total Amount |
| amount_untaxed | Float | Computed | 0 | Untaxed Amount |
| amount_tax | Float | Computed | 0 | Tax Amount |
| currency_id | Integer (FK) | Yes | 1 | Currency (res.currency) |
| company_id | Integer (FK) | Yes | 1 | Company (res.company) |
| ref | Char(64) | No | NULL | Reference Number |
| narration | Text | No | NULL | Notes/Description |
| invoice_date | Date | No | NULL | Invoice Date |
| invoice_date_due | Date | No | NULL | Due Date |
| invoice_origin | Char(64) | No | NULL | Source Document |
| payment_reference | Char(64) | No | NULL | Payment Reference |
| invoice_user_id | Integer (FK) | No | NULL | Salesperson |
| invoice_cash_rounding_id | Integer (FK) | No | NULL | Cash Rounding |
| invoice_payment_state | Selection | Computed | 'not_invoiced' | Payment Status |
| invoice_status | Selection | Computed | 'no' | Invoice Status |
| tax_cash_basis_rec_id | Integer (FK) | No | NULL | Tax Cash Basis |
| secure_sequence_number | Integer | No | NULL | Secure Sequence |
| sequence_number | Integer | No | NULL | Sequence Number |
| access_token | Char | No | NULL | Access Token |
| country_code | Char(2) | No | NULL | Country Code |
| invoice_filter_type_domain | Text | No | NULL | Filter Domain |
| bank_partner_id | Integer (FK) | No | NULL | Bank Partner |
| payment_id | Integer (FK) | No | NULL | Payment |
| currency_rate | Float | No | 1.0 | Currency Rate |
| invoice_outstanding_credits_debits_widget | Text | No | NULL | Outstanding Credits/Debits |
| invoice_has_matching_suspense_amount | Boolean | No | False | Has Matching Suspense |
| invoice_show_payment_status | Boolean | No | False | Show Payment Status |
| suitable_journal_ids | Many2many | Computed | - | Suitable Journals |
| tax_lock_date_message | Text | Computed | NULL | Tax Lock Date Message |
| invoice_src_id | Integer (FK) | No | NULL | Source Invoice |
| invoice_originator_id | Integer (FK) | No | NULL | Originator Invoice |
| is_move_sent | Boolean | No | False | Is Move Sent |
| payment_state_before_switch | Text | No | NULL | Payment State Before Switch |
| is_edited | Boolean | No | False | Is Edited |
| is_storno | Boolean | No | False | Is Storno |
| tax_report_control_error | Boolean | No | False | Tax Report Control Error |
| complete_name | Char | Computed | NULL | Complete Name |
| display_name | Char | Computed | NULL | Display Name |
| invoice_date_due_calendar | Date | Computed | NULL | Due Date (Calendar) |
| invoice_date_calendar | Date | Computed | NULL | Invoice Date (Calendar) |
| invoice_has_outstanding | Boolean | Computed | False | Has Outstanding |
| invoice_has_matching_suspense_amount | Boolean | Computed | False | Has Matching Suspense |
| invoice_outstanding_credits_debits_widget | Text | Computed | NULL | Outstanding Widget |
| invoice_payments_widget | Text | Computed | NULL | Payments Widget |
| invoice_source_id | Integer (FK) | No | NULL | Source Invoice |
| auto_post | Boolean | No | False | Auto Post |
| reversed_entry_id | Integer (FK) | No | NULL | Reversed Entry |
| to_check | Boolean | No | False | To Check |
| applicable_tax_ids | Many2many | Computed | - | Applicable Taxes |
| amount_residual | Float | Computed | 0 | Residual Amount |
| amount_residual_signed | Float | Computed | 0 | Residual Amount (Signed) |
| amount_total_signed | Float | Computed | 0 | Total Amount (Signed) |
| amount_total_company_currency | Float | Computed | 0 | Total (Company Currency) |
| amount_untaxed_signed | Float | Computed | 0 | Untaxed (Signed) |
| amount_untaxed_company_currency | Float | Computed | 0 | Untaxed (Company Currency) |
| line_ids | One2many | No | - | Journal Items (account.move.line) |
| invoice_line_ids | One2many | No | - | Invoice Lines |
| bank_statement_line_ids | One2many | No | - | Bank Statement Lines |
| invoice_payments_widget | Text | Computed | NULL | Payments Info |
| invoice_outstanding_credits_debits_widget | Text | Computed | NULL | Outstanding Info |
| invoice_has_outstanding | Boolean | Computed | False | Has Outstanding |
| payment_state | Selection | Computed | 'not_invoiced' | Payment State |
| invoice_filter_type_domain | Text | Computed | NULL | Filter Type Domain |
| tax_lock_date_message | Text | Computed | NULL | Tax Lock Message |
| suitable_journal_ids | Many2many | Computed | - | Suitable Journals |
| tax_cash_basis_rec_id | Integer (FK) | No | NULL | Tax Cash Basis |
| secure_sequence_number | Integer | No | NULL | Secure Sequence |
| sequence_number | Integer | No | NULL | Sequence |
| access_token | Char | No | NULL | Access Token |
| country_code | Char(2) | No | NULL | Country Code |
| invoice_src_id | Integer (FK) | No | NULL | Source Invoice |
| invoice_originator_id | Integer (FK) | No | NULL | Originator |
| is_move_sent | Boolean | No | False | Is Sent |
| payment_state_before_switch | Text | No | NULL | Payment State Before |
| is_edited | Boolean | No | False | Is Edited |
| is_storno | Boolean | No | False | Is Storno |
| tax_report_control_error | Boolean | No | False | Control Error |
| complete_name | Char | Computed | NULL | Complete Name |
| display_name | Char | Computed | NULL | Display Name |
| invoice_date_due_calendar | Date | Computed | NULL | Due Date Calendar |
| invoice_date_calendar | Date | Computed | NULL | Invoice Date Calendar |
| invoice_has_outstanding | Boolean | Computed | False | Has Outstanding |
| invoice_has_matching_suspense_amount | Boolean | Computed | False | Has Suspense |
| invoice_outstanding_credits_debits_widget | Text | Computed | NULL | Outstanding Widget |
| invoice_payments_widget | Text | Computed | NULL | Payments Widget |
| invoice_source_id | Integer (FK) | No | NULL | Source |
| auto_post | Boolean | No | False | Auto Post |
| reversed_entry_id | Integer (FK) | No | NULL | Reversed |
| to_check | Boolean | No | False | To Check |
| applicable_tax_ids | Many2many | Computed | - | Applicable Taxes |
| amount_residual | Float | Computed | 0 | Residual |
| amount_residual_signed | Float | Computed | 0 | Residual Signed |
| amount_total_signed | Float | Computed | 0 | Total Signed |
| amount_total_company_currency | Float | Computed | 0 | Total Company |
| amount_untaxed_signed | Float | Computed | 0 | Untaxed Signed |
| amount_untaxed_company_currency | Float | Computed | 0 | Untaxed Company |

---

## Business Logic

### Validation Rules

1. **Date Validation**
   - Date cannot be before lock date
   - Date cannot be in future (configurable)

2. **Partner Validation**
   - Partner required for customer/vendor bills
   - Partner not required for journal entries

3. **Journal Validation**
   - Journal must be of compatible type
   - Journal must be active

4. **Line Validation**
   - Lines must balance (debits = credits)
   - At least one line required
   - Cannot post without lines

5. **State Transitions**
   - draft → posted (via action_post)
   - posted → cancel (via action_cancel)
   - cancel → draft (via button_draft)
   - Cannot modify if state = 'posted'

### Workflows

#### Invoice Creation Flow
```
1. Create draft invoice (state='draft')
2. Add invoice lines
3. Compute taxes
4. Validate invoice (action_post)
   - state changes to 'posted'
   - Creates account.move.line records
   - Updates partner receivable
5. Send to customer (optional)
6. Register payment
   - Creates account.payment
   - Updates payment_state
```

#### Payment Registration Flow
```
1. Open invoice (state='posted')
2. Click "Register Payment"
3. Create payment wizard
4. Validate payment
   - Creates account.payment
   - Reconciles with invoice
   - Updates payment_state
```

### Constraints

1. **Unique Sequence**
   - Each move must have unique name within journal

2. **Balanced Lines**
   - Sum of debits must equal sum of credits

3. **Required Fields**
   - date, journal_id, move_type required

4. **State Protection**
   - Cannot modify posted moves
   - Must cancel before modifying

---

## API Methods

### READ

```python
# Search and read journal entries
env['account.move'].search_read(
    domain=[('state', '=', 'posted'), ('move_type', '=', 'out_invoice')],
    fields=['id', 'name', 'date', 'partner_id', 'amount_total', 'state'],
    limit=100,
    offset=0,
    order='date desc'
)

# Read single record
move = env['account.move'].browse(12345)
move.read(['name', 'date', 'amount_total'])
```

### CREATE

```python
# Create journal entry
move = env['account.move'].create({
    'move_type': 'out_invoice',
    'partner_id': 456,
    'invoice_line_ids': [
        (0, 0, {
            'name': 'Product A',
            'price_unit': 1000000,
            'quantity': 1,
            'account_id': 123,
        })
    ],
})

# Create multiple entries
moves = env['account.move'].create([
    {'move_type': 'out_invoice', 'partner_id': 456},
    {'move_type': 'in_invoice', 'partner_id': 789},
])
```

### WRITE

```python
# Update single record
move.write({
    'ref': 'INV-001',
    'narration': 'Updated notes',
})

# Update multiple records
env['account.move'].search([('state', '=', 'draft')]).write({
    'state': 'cancel',
})
```

### DELETE (UNLINK)

```python
# Delete draft moves only
env['account.move'].search([('state', '=', 'draft')]).unlink()

# Cannot delete posted moves
# Must cancel first
```

### CUSTOM METHODS

```python
# Validate/Post
move.action_post()

# Cancel
move.action_cancel()

# Draft
move.button_draft()

# Register Payment
wizard = env['account.payment.register'].with_context(
    active_model='account.move',
    active_ids=[move.id]
).create({
    'amount': 1000000,
    'payment_date': '2026-03-18',
})
wizard.action_create_payments()

# Reverse
reverse_move = move._reverse_moves(default={'date': '2026-03-19'})
reverse_move.action_post()

# Send by Email
move.action_invoice_sent()
```

---

## ERP Mapping

### TypeScript Interface

```typescript
interface JournalEntry {
  id: number;
  name: string;
  date: string; // ISO format: "2026-03-18"
  partnerId: number | null;
  partnerName: string | null;
  journalId: number;
  state: 'draft' | 'posted' | 'cancel';
  moveType: string; // 'entry', 'out_invoice', 'in_invoice', etc.
  amountTotal: number;
  amountUntaxed: number;
  amountTax: number;
  currencyId: number;
  companyId: number;
  ref: string | null;
  narration: string | null;
  dueDate: string | null; // ISO format
  invoiceDate: string | null;
  paymentState: string;
  isMoveSent: boolean;
  isEdited: boolean;
}
```

### Field Mapping Table

| Odoo Field | ERP Field | Transform | Example |
|------------|-----------|-----------|---------|
| id | id | None | 12345 |
| name | reference | None | "INV/2026/00001" |
| date | date | ISO format | "2026-03-18" |
| partner_id[0] | partnerId | Extract ID | 456 |
| partner_id[1] | partnerName | Extract Name | "Customer A" |
| journal_id[0] | journalId | Extract ID | 1 |
| state | status | Map values | "posted" |
| move_type | moveType | None | "out_invoice" |
| amount_total | amountTotal | Float | 1000000.00 |
| amount_untaxed | amountUntaxed | Float | 900000.00 |
| amount_tax | amountTax | Float | 100000.00 |
| currency_id[0] | currencyId | Extract ID | 1 |
| company_id[0] | companyId | Extract ID | 1 |
| ref | reference | None | "INV-001" |
| narration | notes | None | "Payment for services" |
| invoice_date_due | dueDate | ISO format | "2026-04-18" |
| invoice_date | invoiceDate | ISO format | "2026-03-18" |
| payment_state | paymentState | None | "paid" |
| is_move_sent | isSent | Boolean | true |
| is_edited | isEdited | Boolean | false |

### Transform Functions

```typescript
// Transform Odoo response to ERP format
function transformJournalEntry(odooData: any): JournalEntry {
  return {
    id: odooData.id,
    name: odooData.name,
    date: odooData.date,
    partnerId: odooData.partner_id?.[0] || null,
    partnerName: odooData.partner_id?.[1] || null,
    journalId: odooData.journal_id?.[0],
    state: odooData.state,
    moveType: odooData.move_type,
    amountTotal: odooData.amount_total,
    amountUntaxed: odooData.amount_untaxed,
    amountTax: odooData.amount_tax,
    currencyId: odooData.currency_id?.[0],
    companyId: odooData.company_id?.[0],
    ref: odooData.ref,
    narration: odooData.narration,
    dueDate: odooData.invoice_date_due,
    invoiceDate: odooData.invoice_date,
    paymentState: odooData.payment_state,
    isSent: odooData.is_move_sent,
    isEdited: odooData.is_edited,
  };
}

// Transform ERP format to Odoo format
function transformToOdoo(erpData: JournalEntry): any {
  return {
    name: erpData.name,
    date: erpData.date,
    partner_id: erpData.partnerId,
    journal_id: erpData.journalId,
    state: erpData.state,
    move_type: erpData.moveType,
    ref: erpData.reference,
    narration: erpData.notes,
    invoice_date_due: erpData.dueDate,
    invoice_date: erpData.invoiceDate,
  };
}
```

---

## API Specification

### GET /api/odoo/batari/journal-entries

**Purpose:** Fetch journal entries from Odoo

**Method:** GET

**Parameters:**

| Param | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| limit | Integer | No | 100 | Max records |
| offset | Integer | No | 0 | Offset for pagination |
| state | String | No | - | Filter by state (draft/posted/cancel) |
| moveType | String | No | - | Filter by type (out_invoice, in_invoice, entry) |
| dateFrom | Date | No | - | Filter from date (ISO format) |
| dateTo | Date | No | - | Filter to date (ISO format) |
| journalId | Integer | No | - | Filter by journal |
| partnerId | Integer | No | - | Filter by partner |

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 12345,
      "name": "INV/2026/00001",
      "date": "2026-03-18",
      "partnerId": 456,
      "partnerName": "Customer A",
      "journalId": 1,
      "state": "posted",
      "moveType": "out_invoice",
      "amountTotal": 1000000.00,
      "amountUntaxed": 900000.00,
      "amountTax": 100000.00,
      "currencyId": 1,
      "companyId": 1,
      "ref": "INV-001",
      "narration": "Payment for services",
      "dueDate": "2026-04-18",
      "invoiceDate": "2026-03-18",
      "paymentState": "paid",
      "isSent": true,
      "isEdited": false
    }
  ],
  "count": 1,
  "total": 500
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

**Example:**

```bash
curl -X GET "http://localhost:3000/api/odoo/batari/journal-entries?limit=50&state=posted"
```

### POST /api/odoo/batari/journal-entries

**Purpose:** Create new journal entry

**Method:** POST

**Body:**

```json
{
  "moveType": "out_invoice",
  "partnerId": 456,
  "date": "2026-03-18",
  "journalId": 1,
  "invoiceLineIds": [
    {
      "name": "Product A",
      "priceUnit": 1000000,
      "quantity": 1,
      "accountId": 123
    }
  ]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 12346,
    "name": "INV/2026/00002",
    "state": "draft"
  }
}
```

### PUT /api/odoo/batari/journal-entries/:id

**Purpose:** Update journal entry

**Method:** PUT

**Body:**

```json
{
  "ref": "INV-002",
  "narration": "Updated notes"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 12346,
    "ref": "INV-002",
    "narration": "Updated notes"
  }
}
```

---

## Examples

### Sample Data

```json
{
  "id": 12345,
  "name": "INV/2026/00001",
  "date": "2026-03-18",
  "partner_id": [456, "Customer A"],
  "journal_id": [1, "Sales"],
  "state": "posted",
  "move_type": "out_invoice",
  "amount_total": 1000000.00,
  "amount_untaxed": 900000.00,
  "amount_tax": 100000.00,
  "currency_id": [1, "IDR"],
  "company_id": [1, "BATARI Energy"],
  "ref": "INV-001",
  "narration": "Payment for services",
  "invoice_date_due": "2026-04-18",
  "payment_state": "paid",
  "is_move_sent": true,
  "is_edited": false
}
```

### Sample API Calls

#### Fetch Posted Invoices

```bash
curl -X GET "http://localhost:3000/api/odoo/batari/journal-entries?state=posted&moveType=out_invoice&limit=10"
```

#### Create Invoice

```bash
curl -X POST "http://localhost:3000/api/odoo/batari/journal-entries" \
  -H "Content-Type: application/json" \
  -d '{
    "moveType": "out_invoice",
    "partnerId": 456,
    "date": "2026-03-18",
    "journalId": 1,
    "invoiceLineIds": [
      {
        "name": "Product A",
        "priceUnit": 1000000,
        "quantity": 1,
        "accountId": 123
      }
    ]
  }'
```

#### Update Invoice

```bash
curl -X PUT "http://localhost:3000/api/odoo/batari/journal-entries/12345" \
  -H "Content-Type: application/json" \
  -d '{
    "ref": "INV-001",
    "narration": "Updated notes"
  }'
```

#### Post Invoice

```bash
curl -X POST "http://localhost:3000/api/odoo/batari/journal-entries/12345/post"
```

#### Cancel Invoice

```bash
curl -X POST "http://localhost:3000/api/odoo/batari/journal-entries/12345/cancel"
```

### Sample Code

#### TypeScript/Node.js

```typescript
// Fetch journal entries
async function getJournalEntries(params: {
  limit?: number;
  offset?: number;
  state?: string;
  moveType?: string;
  dateFrom?: string;
  dateTo?: string;
}): Promise<JournalEntry[]> {
  const response = await fetch(
    `/api/odoo/batari/journal-entries?${new URLSearchParams(params as any)}`
  );
  const result = await response.json();
  return result.data;
}

// Create journal entry
async function createJournalEntry(entry: Partial<JournalEntry>): Promise<JournalEntry> {
  const response = await fetch('/api/odoo/batari/journal-entries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  });
  const result = await response.json();
  return result.data;
}

// Update journal entry
async function updateJournalEntry(id: number, data: Partial<JournalEntry>): Promise<JournalEntry> {
  const response = await fetch(`/api/odoo/batari/journal-entries/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
}

// Post invoice
async function postInvoice(id: number): Promise<void> {
  await fetch(`/api/odoo/batari/journal-entries/${id}/post`, {
    method: 'POST',
  });
}

// Cancel invoice
async function cancelInvoice(id: number): Promise<void> {
  await fetch(`/api/odoo/batari/journal-entries/${id}/cancel`, {
    method: 'POST',
  });
}
```

#### Python

```python
import requests

BASE_URL = 'http://localhost:3000/api/odoo/batari'

def get_journal_entries(limit=100, state=None, move_type=None):
    params = {'limit': limit}
    if state:
        params['state'] = state
    if move_type:
        params['moveType'] = move_type
    
    response = requests.get(f'{BASE_URL}/journal-entries', params=params)
    result = response.json()
    return result['data']

def create_journal_entry(entry_data):
    response = requests.post(
        f'{BASE_URL}/journal-entries',
        json=entry_data
    )
    result = response.json()
    return result['data']

def update_journal_entry(entry_id, data):
    response = requests.put(
        f'{BASE_URL}/journal-entries/{entry_id}',
        json=data
    )
    result = response.json()
    return result['data']

def post_invoice(entry_id):
    response = requests.post(
        f'{BASE_URL}/journal-entries/{entry_id}/post'
    )
    return response.status_code == 200

def cancel_invoice(entry_id):
    response = requests.post(
        f'{BASE_URL}/journal-entries/{entry_id}/cancel'
    )
    return response.status_code == 200
```

---

## Related Models

- [account.move.line](account.move.line.md) - Journal Items
- [res.partner](partners/res.partner.md) - Customers/Vendors
- [account.journal](account.journal.md) - Journals
- [account.payment](account.payment.md) - Payments

---

**Last Updated:** 2026-03-18
**Status:** ✅ COMPLETE
**Implemented:** ✅ READ API (Cash Book)
