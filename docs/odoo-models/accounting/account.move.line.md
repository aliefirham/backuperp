# Model: account.move.line

## Overview

**Purpose:** Journal Entry Items / Invoice Lines

**Odoo Model:** `account.move.line`

**Table:** `account_move_line`

**Type:** Model (Journal items - One2many from account.move)

**Related Models:**
- `account.move` (Many2one) - Parent Journal Entry
- `account.account` (Many2one) - Account
- `res.partner` (Many2one) - Partner
- `account.tax` (Many2many) - Taxes
- `account.reconcile.model` (Many2one) - Reconciliation Model
- `account.payment` (Many2one) - Payment
- `account.bank.statement.line` (One2many) - Bank Statement Lines

---

## Database Structure

### Table: `account_move_line`

| Column | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| id | Integer | Auto | - | Primary Key |
| move_id | Integer (FK) | Yes | - | Journal Entry (account.move) |
| account_id | Integer (FK) | Yes | - | Account (account.account) |
| name | Char(255) | Yes | - | Description/Label |
| quantity | Float | No | 1.0 | Quantity |
| price_unit | Float | No | 0 | Unit Price |
| price_subtotal | Float | Computed | 0 | Subtotal (excl. tax) |
| price_total | Float | Computed | 0 | Total (incl. tax) |
| price_subtotal_signed | Float | Computed | 0 | Subtotal Signed |
| price_total_signed | Float | Computed | 0 | Total Signed |
| debit | Float | Yes | 0 | Debit Amount |
| credit | Float | Yes | 0 | Credit Amount |
| balance | Float | Computed | 0 | Balance (debit - credit) |
| amount_currency | Float | Computed | 0 | Amount in Currency |
| currency_id | Integer (FK) | No | NULL | Currency |
| company_id | Integer (FK) | Yes | 1 | Company |
| partner_id | Integer (FK) | No | NULL | Partner |
| date | Date | Yes | - | Date |
| date_maturity | Date | No | NULL | Maturity Date |
| product_id | Integer (FK) | No | NULL | Product |
| product_uom_id | Integer (FK) | No | NULL | UoM |
| analytic_account_id | Integer (FK) | No | NULL | Analytic Account |
| analytic_tag_ids | Many2many | No | - | Analytic Tags |
| tax_ids | Many2many | No | - | Taxes |
| tax_line_id | Integer (FK) | No | NULL | Tax Line |
| tax_group_id | Integer (FK) | No | NULL | Tax Group |
| tax_repartition_line_id | Integer (FK) | No | NULL | Tax Repartition |
| tax_base_amount | Float | Computed | 0 | Tax Base Amount |
| tax_amount | Float | Computed | 0 | Tax Amount |
| tax_amount_company_currency | Float | Computed | 0 | Tax Amount (Company) |
| tax_repartition_line_id | Integer (FK) | No | NULL | Tax Repartition |
| blocked | Boolean | No | False | Blocked (No Follow-up) |
| statement_id | Integer (FK) | No | NULL | Bank Statement |
| statement_line_id | Integer (FK) | No | NULL | Statement Line |
| parent_state | Selection | Computed | 'draft' | Parent State |
| reconciled | Boolean | Computed | False | Reconciled |
| full_reconcile_id | Integer (FK) | No | NULL | Full Reconcile |
| match_number | Char | No | NULL | Match Number |
| amount_residual | Float | Computed | 0 | Residual Amount |
| amount_residual_currency | Float | Computed | 0 | Residual (Currency) |
| amount_currency | Float | Computed | 0 | Amount in Currency |
| debit_currency_id | Integer (FK) | No | NULL | Debit Currency |
| credit_currency_id | Integer (FK) | No | NULL | Credit Currency |
| display_type | Selection | No | NULL | Display Type (line_section, line_note) |
| sequence | Integer | No | 999 | Sequence |
| is_rounding_line | Boolean | No | False | Is Rounding Line |
| tax_tag_ids | Many2many | Computed | - | Tax Tags |
| tax_line_id | Integer (FK) | No | NULL | Tax Line |
| tax_base_amount | Float | Computed | 0 | Tax Base |
| tax_amount | Float | Computed | 0 | Tax Amount |
| tax_amount_company_currency | Float | Computed | 0 | Tax Amount (Company) |
| tax_repartition_line_id | Integer (FK) | No | NULL | Tax Repartition |
| analytic_distribution | Json | No | NULL | Analytic Distribution |
| currency_rate | Float | No | 1.0 | Currency Rate |
| balance | Float | Computed | 0 | Balance |
| amount_currency | Float | Computed | 0 | Amount Currency |
| price_subtotal | Float | Computed | 0 | Price Subtotal |
| price_total | Float | Computed | 0 | Price Total |
| price_subtotal_signed | Float | Computed | 0 | Price Subtotal Signed |
| price_total_signed | Float | Computed | 0 | Price Total Signed |
| product_uom_category_id | Integer (FK) | Computed | NULL | UoM Category |
| tax_line_id | Integer (FK) | No | NULL | Tax Line |
| tax_base_amount | Float | Computed | 0 | Tax Base |
| tax_amount | Float | Computed | 0 | Tax Amount |
| tax_amount_company_currency | Float | Computed | 0 | Tax Amount Company |
| tax_repartition_line_id | Integer (FK) | No | NULL | Tax Repartition |
| analytic_distribution | Json | No | NULL | Analytic Distribution |
| currency_rate | Float | No | 1.0 | Currency Rate |
| balance | Float | Computed | 0 | Balance |
| amount_currency | Float | Computed | 0 | Amount Currency |
| price_subtotal | Float | Computed | 0 | Price Subtotal |
| price_total | Float | Computed | 0 | Price Total |
| price_subtotal_signed | Float | Computed | 0 | Price Subtotal Signed |
| price_total_signed | Float | Computed | 0 | Price Total Signed |
| product_uom_category_id | Integer (FK) | Computed | NULL | UoM Category |

---

## Business Logic

### Validation Rules

1. **Account Required**
   - account_id must be set
   - Account must be active

2. **Debit/Credit Balance**
   - For each move, sum of debits must equal sum of credits
   - Cannot post unbalanced moves

3. **Date Validation**
   - Date cannot be before lock date
   - Date must be within open period

4. **Tax Calculation**
   - Taxes computed automatically based on product & fiscal position
   - Tax amounts must balance

5. **Reconciliation**
   - Cannot modify reconciled lines
   - Must unreconcile before modifying

### Workflows

#### Journal Entry Creation
```
1. Create account.move (journal entry)
2. Add account.move.line records
   - Set account_id, debit, credit
   - Set partner_id (if applicable)
   - Set analytic distribution (if applicable)
3. Compute taxes (if applicable)
4. Validate move (action_post)
   - Checks balance (debits = credits)
   - Posts all lines
   - Updates account balances
```

#### Invoice Line Creation
```
1. Create account.move (invoice)
2. Add invoice lines (account.move.line)
   - Set product_id
   - Set quantity, price_unit
   - Auto-compute taxes
   - Auto-compute totals
3. Validate invoice (action_post)
   - Creates receivable/payable lines
   - Creates tax lines
   - Updates partner balance
```

#### Payment Reconciliation
```
1. Create payment (account.payment)
2. Reconcile with invoice lines
   - Creates reconciliation records
   - Updates reconciled flag
   - Updates residual amount
3. Mark lines as reconciled
   - Sets reconciled = true
   - Sets full_reconcile_id
```

### Constraints

1. **Balanced Entry**
   - Sum(debit) = Sum(credit) for each move

2. **Required Fields**
   - move_id, account_id, debit/credit required

3. **State Protection**
   - Cannot modify lines of posted move
   - Must cancel move first

4. **Reconciliation Protection**
   - Cannot modify reconciled lines
   - Must unreconcile first

---

## API Methods

### READ

```python
# Search and read journal items
env['account.move.line'].search_read(
    domain=[('account_id.code', '=', '11110001'), ('parent_state', '=', 'posted')],
    fields=['id', 'move_id', 'account_id', 'name', 'debit', 'credit', 'balance', 'date', 'partner_id'],
    limit=200,
    order='date desc'
)

# Read single line
line = env['account.move.line'].browse(12345)
line.read(['name', 'debit', 'credit', 'balance'])

# Read lines of a move
move = env['account.move'].browse(123)
lines = move.line_ids
lines.read(['account_id', 'debit', 'credit', 'balance'])
```

### CREATE

```python
# Create journal item
line = env['account.move.line'].create({
    'move_id': 123,
    'account_id': 456,
    'name': 'Bank Transfer',
    'debit': 1000000,
    'credit': 0,
    'partner_id': 789,
    'date': '2026-03-18',
})

# Create multiple lines
lines = env['account.move.line'].create([
    {
        'move_id': 123,
        'account_id': 456,
        'name': 'Debit Line',
        'debit': 1000000,
        'credit': 0,
    },
    {
        'move_id': 123,
        'account_id': 789,
        'name': 'Credit Line',
        'debit': 0,
        'credit': 1000000,
    },
])
```

### WRITE

```python
# Update single line
line.write({
    'name': 'Updated description',
    'analytic_account_id': 123,
})

# Update multiple lines
env['account.move.line'].search([('move_id', '=', 123)]).write({
    'analytic_account_id': 456,
})
```

### DELETE (UNLINK)

```python
# Delete draft move lines
env['account.move.line'].search([('parent_state', '=', 'draft')]).unlink()

# Cannot delete posted move lines
# Must cancel parent move first
```

### CUSTOM METHODS

```python
# Reconcile lines
line1.reconcile([line2])

# Unreconcile
line.remove_move_reconcile()

# Get reconciled lines
reconciled_lines = line.full_reconcile_id.reconciled_line_ids

# Get residual amount
residual = line.amount_residual

# Match with other lines
line.match([other_line1, other_line2])

# Unmatch
line.remove_match()

# Compute taxes
line._compute_taxes()

# Get analytic distribution
distribution = line._get_analytic_distribution()
```

---

## ERP Mapping

### TypeScript Interface

```typescript
interface JournalEntryLine {
  id: number;
  moveId: number;
  moveName: string;
  accountId: number;
  accountCode: string;
  accountName: string;
  name: string;
  quantity: number;
  priceUnit: number;
  priceSubtotal: number;
  priceTotal: number;
  debit: number;
  credit: number;
  balance: number;
  amountCurrency: number;
  currencyId: number | null;
  companyId: number;
  partnerId: number | null;
  partnerName: string | null;
  date: string; // ISO format
  dateMaturity: string | null;
  productId: number | null;
  productName: string | null;
  analyticAccountId: number | null;
  taxIds: number[];
  taxLineId: number | null;
  taxAmount: number;
  blocked: boolean;
  reconciled: boolean;
  fullReconcileId: number | null;
  matchNumber: string | null;
  amountResidual: number;
  amountResidualCurrency: number;
  displayType: string | null;
  sequence: number;
}
```

### Field Mapping Table

| Odoo Field | ERP Field | Transform | Example |
|------------|-----------|-----------|---------|
| id | id | None | 12345 |
| move_id[0] | moveId | Extract ID | 123 |
| move_id[1] | moveName | Extract Name | "INV/2026/00001" |
| account_id[0] | accountId | Extract ID | 456 |
| account_id[1] | accountCode | Extract Code | "11110001" |
| account_id[2] | accountName | Extract Name | "Bank BCA" |
| name | description | None | "Bank Transfer" |
| quantity | quantity | None | 1.0 |
| price_unit | priceUnit | None | 1000000.00 |
| price_subtotal | priceSubtotal | None | 900000.00 |
| price_total | priceTotal | None | 1000000.00 |
| debit | debit | None | 1000000.00 |
| credit | credit | None | 0 |
| balance | balance | debit - credit | 1000000.00 |
| amount_currency | amountCurrency | None | 1000000.00 |
| currency_id[0] | currencyId | Extract ID | 1 |
| company_id[0] | companyId | Extract ID | 1 |
| partner_id[0] | partnerId | Extract ID | 789 |
| partner_id[1] | partnerName | Extract Name | "Customer A" |
| date | date | ISO format | "2026-03-18" |
| date_maturity | dueDate | ISO format | "2026-04-18" |
| product_id[0] | productId | Extract ID | 456 |
| product_id[1] | productName | Extract Name | "Product A" |
| analytic_account_id[0] | analyticAccountId | Extract ID | 123 |
| tax_ids | taxIds | Extract IDs | [1, 2, 3] |
| tax_line_id[0] | taxLineId | Extract ID | 789 |
| tax_amount | taxAmount | None | 100000.00 |
| blocked | isBlocked | Boolean | false |
| reconciled | isReconciled | Boolean | true |
| full_reconcile_id[0] | fullReconcileId | Extract ID | 123 |
| match_number | matchNumber | None | "M1" |
| amount_residual | amountResidual | None | 0 |
| amount_residual_currency | amountResidualCurrency | None | 0 |
| display_type | displayType | None | null |
| sequence | sequence | None | 10 |

### Transform Functions

```typescript
// Transform Odoo response to ERP format
function transformJournalEntryLine(odooData: any): JournalEntryLine {
  return {
    id: odooData.id,
    moveId: odooData.move_id?.[0],
    moveName: odooData.move_id?.[1],
    accountId: odooData.account_id?.[0],
    accountCode: odooData.account_id?.[1],
    accountName: odooData.account_id?.[2],
    name: odooData.name,
    quantity: odooData.quantity,
    priceUnit: odooData.price_unit,
    priceSubtotal: odooData.price_subtotal,
    priceTotal: odooData.price_total,
    debit: odooData.debit,
    credit: odooData.credit,
    balance: odooData.balance,
    amountCurrency: odooData.amount_currency,
    currencyId: odooData.currency_id?.[0],
    companyId: odooData.company_id?.[0],
    partnerId: odooData.partner_id?.[0],
    partnerName: odooData.partner_id?.[1],
    date: odooData.date,
    dueDate: odooData.date_maturity,
    productId: odooData.product_id?.[0],
    productName: odooData.product_id?.[1],
    analyticAccountId: odooData.analytic_account_id?.[0],
    taxIds: odooData.tax_ids?.map((t: any) => t[0]),
    taxLineId: odooData.tax_line_id?.[0],
    taxAmount: odooData.tax_amount,
    isBlocked: odooData.blocked,
    isReconciled: odooData.reconciled,
    fullReconcileId: odooData.full_reconcile_id?.[0],
    matchNumber: odooData.match_number,
    amountResidual: odooData.amount_residual,
    amountResidualCurrency: odooData.amount_residual_currency,
    displayType: odooData.display_type,
    sequence: odooData.sequence,
  };
}
```

---

## API Specification

### GET /api/odoo/batari/journal-entry-lines

**Purpose:** Fetch journal entry lines from Odoo

**Method:** GET

**Parameters:**

| Param | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| limit | Integer | No | 200 | Max records |
| offset | Integer | No | 0 | Offset |
| moveId | Integer | No | - | Filter by move |
| accountId | Integer | No | - | Filter by account |
| accountCode | String | No | - | Filter by account code |
| partnerId | Integer | No | - | Filter by partner |
| dateFrom | Date | No | - | Filter from date |
| dateTo | Date | No | - | Filter to date |
| state | String | No | - | Filter by move state |
| reconciled | Boolean | No | - | Filter reconciled only |

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 12345,
      "moveId": 123,
      "moveName": "INV/2026/00001",
      "accountId": 456,
      "accountCode": "11110001",
      "accountName": "Bank BCA",
      "name": "Bank Transfer",
      "quantity": 1.0,
      "priceUnit": 1000000.00,
      "priceSubtotal": 900000.00,
      "priceTotal": 1000000.00,
      "debit": 1000000.00,
      "credit": 0,
      "balance": 1000000.00,
      "amountCurrency": 1000000.00,
      "currencyId": 1,
      "companyId": 1,
      "partnerId": 789,
      "partnerName": "Customer A",
      "date": "2026-03-18",
      "dueDate": "2026-04-18",
      "productId": 456,
      "productName": "Product A",
      "analyticAccountId": 123,
      "taxIds": [1, 2, 3],
      "taxLineId": 789,
      "taxAmount": 100000.00,
      "isBlocked": false,
      "isReconciled": true,
      "fullReconcileId": 123,
      "matchNumber": "M1",
      "amountResidual": 0,
      "amountResidualCurrency": 0,
      "displayType": null,
      "sequence": 10
    }
  ],
  "count": 1,
  "total": 500
}
```

**Example:**

```bash
curl -X GET "http://localhost:3000/api/odoo/batari/journal-entry-lines?accountCode=11110001&limit=50"
```

---

## Examples

### Sample Data

```json
{
  "id": 12345,
  "move_id": [123, "INV/2026/00001"],
  "account_id": [456, "11110001", "Bank BCA"],
  "name": "Bank Transfer",
  "quantity": 1.0,
  "price_unit": 1000000.00,
  "price_subtotal": 900000.00,
  "price_total": 1000000.00,
  "debit": 1000000.00,
  "credit": 0,
  "balance": 1000000.00,
  "amount_currency": 1000000.00,
  "currency_id": [1, "IDR"],
  "company_id": [1, "BATARI Energy"],
  "partner_id": [789, "Customer A"],
  "date": "2026-03-18",
  "date_maturity": "2026-04-18",
  "product_id": [456, "Product A"],
  "analytic_account_id": [123, "Sales"],
  "tax_ids": [[1, "PPN 10%"], [2, "PPnH 2%"]],
  "tax_line_id": [789, "Tax Line"],
  "tax_amount": 100000.00,
  "blocked": false,
  "reconciled": true,
  "full_reconcile_id": [123, "REC/2026/00001"],
  "match_number": "M1",
  "amount_residual": 0,
  "amount_residual_currency": 0,
  "display_type": null,
  "sequence": 10
}
```

### Sample API Calls

#### Fetch Bank Account Lines

```bash
curl -X GET "http://localhost:3000/api/odoo/batari/journal-entry-lines?accountCode=11110001&state=posted&limit=100"
```

#### Fetch Customer Invoice Lines

```bash
curl -X GET "http://localhost:3000/api/odoo/batari/journal-entry-lines?moveType=out_invoice&limit=50"
```

#### Create Journal Line

```bash
curl -X POST "http://localhost:3000/api/odoo/batari/journal-entry-lines" \
  -H "Content-Type: application/json" \
  -d '{
    "moveId": 123,
    "accountId": 456,
    "name": "Bank Transfer",
    "debit": 1000000,
    "credit": 0,
    "partnerId": 789,
    "date": "2026-03-18"
  }'
```

---

## Related Models

- [account.move](account.move.md) - Parent Journal Entry
- [account.account](account.account.md) - Account
- [res.partner](partners/res.partner.md) - Partner
- [account.payment](account.payment.md) - Payment
- [account.bank.statement.line](account.bank.statement.line.md) - Bank Statement Line

---

**Last Updated:** 2026-03-18
**Status:** ⏳ IN PROGRESS
**Implemented:** ⏳ PENDING
