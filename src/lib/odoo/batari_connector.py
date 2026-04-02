import xmlrpc.client
import json
import os
from datetime import datetime

# Odoo Batari Configuration
ODOO_CONFIG = {
    'url': 'https://pt-asa-material-indonesia.odoo.com',
    'db': 'pt-asa-material-indonesia',
    'username': 'admin@batarienergy.com',
    'api_key': '1dd3e25859538d6b04d21e71d3416e497e980b7c',
}

class OdooBatariConnector:
    """Connector for Odoo Batari Energy instance"""
    
    def __init__(self):
        self.url = ODOO_CONFIG['url']
        self.db = ODOO_CONFIG['db']
        self.username = ODOO_CONFIG['username']
        self.api_key = ODOO_CONFIG['api_key']
        
        # Initialize connection
        self.common = xmlrpc.client.ServerProxy(f'{self.url}/xmlrpc/2/common')
        self.uid = self.common.authenticate(self.db, self.username, self.api_key, {})
        self.models = xmlrpc.client.ServerProxy(f'{self.url}/xmlrpc/2/object')
        
        if not self.uid:
            raise Exception("Failed to authenticate with Odoo Batari")
    
    def fetch_accounts(self, account_type=None, limit=200):
        """Fetch chart of accounts from Odoo"""
        domain = []
        if account_type:
            domain.append(('account_type', '=', account_type))
        
        accounts = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.account', 'search_read',
            [domain],
            {
                'fields': ['code', 'name', 'account_type', 'balance'],
                'limit': limit
            }
        )
        return accounts
    
    def fetch_journal_entries(self, journal_id=None, limit=200):
        """Fetch journal entries (account.move) from Odoo"""
        domain = [('state', '=', 'posted')]
        if journal_id:
            domain.append(('journal_id', '=', journal_id))
        
        entries = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.move', 'search_read',
            [domain],
            {
                'fields': [
                    'id', 'name', 'date', 'ref', 'partner_id', 
                    'amount_total', 'line_ids', 'journal_id', 'state'
                ],
                'order': 'date desc',
                'limit': limit
            }
        )
        return entries
    
    def fetch_cash_book(self, account_code='11120001', limit=200):
        """
        Fetch cash book (rekening koran) for specific account
        account_code: '11120001' for Bank BCA (default)
        """
        # First, find the account
        accounts = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.account', 'search_read',
            [[('code', '=', account_code)]],
            {'fields': ['id', 'code', 'name', 'account_type']}
        )
        
        if not accounts:
            return {'error': f'Account {account_code} not found'}
        
        account_id = accounts[0]['id']
        account_name = accounts[0]['name']
        
        # Fetch journal items for this account
        journal_items = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.move.line', 'search_read',
            [[('account_id', '=', account_id)]],
            {
                'fields': [
                    'id', 'date', 'name', 'ref', 'partner_id',
                    'debit', 'credit', 'balance', 'reconciled',
                    'move_id', 'account_id'
                ],
                'order': 'date desc',
                'limit': limit
            }
        )
        
        # Calculate running balance
        running_balance = 0
        formatted_entries = []
        
        for item in reversed(journal_items):  # Reverse to calculate from oldest
            debit = item.get('debit', 0)
            credit = item.get('credit', 0)
            running_balance += debit - credit
            
            # Get partner name
            partner_name = ''
            if item.get('partner_id'):
                partner_name = item['partner_id'][1]
            
            # Get move reference
            move_ref = ''
            if item.get('move_id'):
                move_ref = item['move_id'][1]
            
            formatted_entries.append({
                'id': item['id'],
                'date': item['date'],
                'description': item['name'] or move_ref,
                'partner': partner_name,
                'reference': move_ref or item.get('ref', ''),
                'debit': debit,
                'credit': credit,
                'balance': running_balance,
                'reconciled': item.get('reconciled', False),
                'account_code': account_code,
                'account_name': account_name,
            })
        
        # Re-reverse to show newest first
        formatted_entries.reverse()
        
        return {
            'account': {
                'code': account_code,
                'name': account_name,
                'current_balance': running_balance,
            },
            'entries': formatted_entries,
            'count': len(formatted_entries),
        }
    
    def fetch_bank_journals(self):
        """Fetch all bank journals"""
        journals = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.journal', 'search_read',
            [[('type', '=', 'bank')]],
            {'fields': ['id', 'name', 'code', 'bank_account_id']}
        )
        return journals
    
    def fetch_customer_invoices(self, limit=200, state=''):
        """
        Fetch Customer Invoices (out_invoice)
        Returns customer invoices with filtering options
        """
        domain = [('move_type', '=', 'out_invoice')]
        if state:
            domain.append(('state', '=', state))
        
        invoices = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.move', 'search_read',
            [domain],
            {
                'fields': ['id', 'name', 'date', 'partner_id', 'amount_total', 
                          'amount_residual', 'state', 'invoice_date_due'],
                'limit': limit,
                'order': 'date desc'
            }
        )
        
        formatted_invoices = []
        for inv in invoices:
            formatted_invoices.append({
                'id': inv.get('id', 0),
                'name': inv.get('name', ''),
                'date': inv.get('date', ''),
                'partnerId': inv.get('partner_id', [None, None])[0],
                'partnerName': inv.get('partner_id', [None, None])[1],
                'amountTotal': inv.get('amount_total', 0),
                'amountDue': inv.get('amount_residual', 0),
                'state': inv.get('state', 'draft'),
                'invoiceDateDue': inv.get('invoice_date_due', ''),
            })
        
        return {
            'data': formatted_invoices,
            'count': len(formatted_invoices),
        }
    
    def create_journal_entry(self, date, ref, journal_id, lines_json):
        """
        Create Journal Entry with lines
        Returns created journal entry ID
        """
        import json
        lines = json.loads(lines_json)
        
        # Prepare lines for Odoo
        line_commands = []
        for line in lines:
            line_commands.append([0, 0, {
                'account_id': line['account_id'],
                'name': line['name'],
                'debit': line['debit'],
                'credit': line['credit'],
            }])
        
        # Create journal entry
        entry_id = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.move', 'create',
            [[{
                'date': date,
                'ref': ref,
                'journal_id': journal_id,
                'line_ids': line_commands,
            }]]
        )
        
        return {
            'id': entry_id,
            'message': 'Journal entry created successfully',
        }
    
    def fetch_journal_entry_detail(self, entry_id):
        """
        Fetch Journal Entry Detail with all lines
        Returns journal entry with journal items
        """
        # Fetch entry header
        entries = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.move', 'search_read',
            [[('id', '=', int(entry_id))]],
            {
                'fields': ['id', 'name', 'date', 'partner_id', 'journal_id', 
                          'state', 'move_type', 'amount_total', 'ref'],
                'limit': 1
            }
        )
        
        if not entries:
            return {'data': None, 'error': 'Journal entry not found'}
        
        entry = entries[0]
        
        # Fetch journal lines
        lines = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.move.line', 'search_read',
            [[('move_id', '=', int(entry_id))]],
            {
                'fields': ['id', 'account_id', 'name', 'debit', 'credit', 'partner_id'],
                'order': 'id'
            }
        )
        
        # Format lines
        formatted_lines = []
        for line in lines:
            formatted_lines.append({
                'id': line.get('id', 0),
                'account_id': line.get('account_id', [None, None])[0],
                'account_code': line.get('account_id', [None, None])[1] if line.get('account_id') else '',
                'account_name': line.get('account_id', [None, None])[1] if line.get('account_id') else '',
                'debit': line.get('debit', 0),
                'credit': line.get('credit', 0),
                'balance': line.get('debit', 0) - line.get('credit', 0),
                'partner_name': line.get('partner_id', [None, None])[1] if line.get('partner_id') else None,
                'name': line.get('name', ''),
            })
        
        return {
            'data': {
                'id': entry.get('id', 0),
                'name': entry.get('name', ''),
                'date': entry.get('date', ''),
                'partnerId': entry.get('partner_id', [None, None])[0],
                'partnerName': entry.get('partner_id', [None, None])[1],
                'journalId': entry.get('journal_id', [None, None])[0],
                'journalName': entry.get('journal_id', [None, None])[1],
                'state': entry.get('state', 'draft'),
                'moveType': entry.get('move_type', 'entry'),
                'amountTotal': entry.get('amount_total', 0),
                'ref': entry.get('ref', ''),
                'lines': formatted_lines,
            },
            'count': len(formatted_lines),
        }
    
    def fetch_vendor_bills(self, limit=200, state=''):
        """
        Fetch Vendor Bills (in_invoice)
        Returns vendor bills with filtering options
        """
        domain = [('move_type', '=', 'in_invoice')]
        if state:
            domain.append(('state', '=', state))
        
        bills = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.move', 'search_read',
            [domain],
            {
                'fields': ['id', 'name', 'date', 'partner_id', 'amount_total', 
                          'amount_residual', 'state', 'invoice_date_due'],
                'limit': limit,
                'order': 'date desc'
            }
        )
        
        formatted_bills = []
        for bill in bills:
            formatted_bills.append({
                'id': bill.get('id', 0),
                'name': bill.get('name', ''),
                'date': bill.get('date', ''),
                'partnerId': bill.get('partner_id', [None, None])[0],
                'partnerName': bill.get('partner_id', [None, None])[1],
                'amountTotal': bill.get('amount_total', 0),
                'amountDue': bill.get('amount_residual', 0),
                'state': bill.get('state', 'draft'),
                'invoiceDateDue': bill.get('invoice_date_due', ''),
            })
        
        return {
            'data': formatted_bills,
            'count': len(formatted_bills),
        }
    
    def fetch_journal_entries(self, limit=200, state='', move_type=''):
        """
        Fetch Journal Entries (account.move)
        Returns journal entries with filtering options
        """
        # Build domain
        domain = []
        if state:
            domain.append(('state', '=', state))
        if move_type:
            domain.append(('move_type', '=', move_type))
        
        # Fetch journal entries
        entries = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.move', 'search_read',
            [domain],
            {
                'fields': ['id', 'name', 'date', 'partner_id', 'journal_id', 
                          'state', 'move_type', 'amount_total', 'ref'],
                'limit': limit,
                'order': 'date desc'
            }
        )
        
        # Format entry data
        formatted_entries = []
        for entry in entries:
            formatted_entries.append({
                'id': entry.get('id', 0),
                'name': entry.get('name', ''),
                'date': entry.get('date', ''),
                'partnerId': entry.get('partner_id', [None, None])[0],
                'partnerName': entry.get('partner_id', [None, None])[1],
                'journalId': entry.get('journal_id', [None, None])[0],
                'journalName': entry.get('journal_id', [None, None])[1],
                'state': entry.get('state', 'draft'),
                'moveType': entry.get('move_type', 'entry'),
                'amountTotal': entry.get('amount_total', 0),
                'ref': entry.get('ref', ''),
            })
        
        return {
            'data': formatted_entries,
            'count': len(formatted_entries),
        }
    
    def fetch_products(self, category=None, limit=200):
        """
        Fetch products/items from Odoo
        Returns list of products with details
        """
        domain = [
            ('active', '=', True),  # Only active products
        ]
        if category:
            domain.append(('categ_id', '=', category))
        
        products = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'product.product', 'search_read',
            [domain],
            {
                'fields': [
                    'id', 'name', 'default_code', 'list_price', 
                    'standard_price', 'categ_id', 'type',
                    'uom_id', 'description_sale', 'description_purchase',
                    'taxes_id', 'supplier_taxes_id', 'active', 'qty_available'
                ],
                'limit': limit,
                'order': 'write_date desc'  # Most recently updated first
            }
        )
        
        # Format product data
        formatted_products = []
        for prod in products:
            formatted_products.append({
                'id': prod.get('id', 0),
                'name': prod.get('name', ''),
                'code': prod.get('default_code', ''),
                'sale_price': prod.get('list_price', 0),
                'cost_price': prod.get('standard_price', 0),
                'category': prod.get('categ_id', [None, None])[1] if isinstance(prod.get('categ_id'), list) else 'Uncategorized',
                'product_type': prod.get('type', 'product'),
                'uom': prod.get('uom_id', [None, None])[1],
                'unit': prod.get('uom_id', [None, 'Units'])[1] if isinstance(prod.get('uom_id'), list) else 'Units',
                'purchase_description': prod.get('description_purchase', ''),
                'active': prod.get('active', True),
            })
        
        return {
            'data': formatted_products,
            'count': len(formatted_products),
        }
    
    def fetch_quotations(self, state=None, limit=200):
        """
        Fetch quotations (sale orders) from Odoo
        Returns list of quotations with details
        """
        domain = []
        if state:
            domain.append(('state', '=', state))
        
        quotations = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'sale.order', 'search_read',
            [domain],
            {
                'fields': [
                    'id', 'name', 'date_order', 'date_order',
                    'partner_id', 'partner_shipping_id',
                    'amount_total', 'amount_untaxed', 'amount_tax',
                    'state', 'payment_term_id', 'user_id',
                    'validity_date', 'client_order_ref', 'note'
                ],
                'limit': limit,
                'order': 'date_order desc'
            }
        )
        
        # Format quotation data
        formatted_quotations = []
        for quote in quotations:
            formatted_quotations.append({
                'id': quote.get('id', 0),
                'name': quote.get('name', ''),
                'date': quote.get('date_order', ''),
                'customer_id': quote.get('partner_id', [None, None])[0],
                'customer_name': quote.get('partner_id', [None, None])[1],
                'shipping_address': quote.get('partner_shipping_id', [None, None])[1],
                'amount_total': quote.get('amount_total', 0),
                'amount_untaxed': quote.get('amount_untaxed', 0),
                'amount_tax': quote.get('amount_tax', 0),
                'state': quote.get('state', 'draft'),
                'payment_term': quote.get('payment_term_id', [None, None])[1],
                'salesperson': quote.get('user_id', [None, None])[1],
                'validity_date': quote.get('validity_date', ''),
                'reference': quote.get('client_order_ref', ''),
                'note': quote.get('note', ''),
            })
        
        return {
            'data': formatted_quotations,
            'count': len(formatted_quotations),
        }
    
    def fetch_quotation_lines(self, quotation_id):
        """
        Fetch quotation lines (order lines) for specific quotation
        """
        lines = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'sale.order.line', 'search_read',
            [[('order_id', '=', quotation_id)]],
            {
                'fields': [
                    'id', 'product_id', 'name', 'product_uom_qty',
                    'price_unit', 'price_subtotal', 'price_tax',
                    'price_total', 'product_uom', 'discount'
                ],
                'order': 'sequence'
            }
        )
        
        # Format line data
        formatted_lines = []
        for line in lines:
            formatted_lines.append({
                'id': line.get('id', 0),
                'product_id': line.get('product_id', [None, None])[0],
                'product_name': line.get('product_id', [None, None])[1],
                'description': line.get('name', ''),
                'quantity': line.get('product_uom_qty', 0),
                'unit_price': line.get('price_unit', 0),
                'subtotal': line.get('price_subtotal', 0),
                'tax': line.get('price_tax', 0),
                'total': line.get('price_total', 0),
                'uom': line.get('product_uom', [None, None])[1],
                'discount': line.get('discount', 0),
            })
        
        return {
            'data': formatted_lines,
            'count': len(formatted_lines),
        }
    
    def fetch_product_categories(self, limit=100):
        """
        Fetch product categories from Odoo
        """
        categories = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'product.category', 'search_read',
            [[]],
            {
                'fields': ['id', 'name', 'parent_id', 'complete_name'],
                'limit': limit,
                'order': 'complete_name'
            }
        )
        
        formatted_categories = []
        for cat in categories:
            formatted_categories.append({
                'id': cat.get('id', 0),
                'name': cat.get('name', ''),
                'parent_id': cat.get('parent_id', [None, None])[0],
                'complete_name': cat.get('complete_name', ''),
            })
        
        return {
            'data': formatted_categories,
            'count': len(formatted_categories),
        }
    
    def fetch_general_ledger(self, limit=200):
        """
        Fetch General Ledger (Chart of Accounts with balances)
        Returns all accounts with their current balances
        """
        # Fetch all accounts
        accounts = self.models.execute_kw(
            self.db, self.uid, self.api_key,
            'account.account', 'search_read',
            [[]],
            {
                'fields': ['code', 'name', 'account_type', 'user_type_id', 'balance'],
                'limit': limit
            }
        )
        
        # Format account data
        formatted_accounts = []
        for acc in accounts:
            # Get account type name
            account_type = 'Unknown'
            if acc.get('user_type_id'):
                type_name = acc['user_type_id'][1].lower()
                if 'asset' in type_name:
                    account_type = 'Asset'
                elif 'liability' in type_name:
                    account_type = 'Liability'
                elif 'equity' in type_name:
                    account_type = 'Equity'
                elif 'income' in type_name or 'revenue' in type_name:
                    account_type = 'Income'
                elif 'expense' in type_name or 'expense' in type_name:
                    account_type = 'Expense'
            
            formatted_accounts.append({
                'code': acc.get('code', ''),
                'name': acc.get('name', ''),
                'type': account_type,
                'debit': acc.get('debit', 0),
                'credit': acc.get('credit', 0),
                'balance': acc.get('balance', 0),
            })
        
        return {
            'data': formatted_accounts,
            'count': len(formatted_accounts),
        }
    
    def test_connection(self):
        """Test Odoo connection"""
        return {
            'connected': True,
            'uid': self.uid,
            'database': self.db,
            'url': self.url,
        }

# Singleton instance
_connector = None

def get_odoo_connector():
    """Get or create Odoo connector instance"""
    global _connector
    if _connector is None:
        _connector = OdooBatariConnector()
    return _connector

# Test if run directly - for command line calls from Node.js
if __name__ == '__main__':
    import sys
    import json
    
    try:
        odoo = get_odoo_connector()
        
        # Get method name and args from command line
        if len(sys.argv) > 1:
            method_name = sys.argv[1]
            args = sys.argv[2:] if len(sys.argv) > 2 else []
            
            # Call the method dynamically
            if hasattr(odoo, method_name):
                method = getattr(odoo, method_name)
                result = method(*args)
                
                # Print result as JSON for Node.js to parse
                print(json.dumps(result, default=str))
            else:
                print(json.dumps({'error': f'Method {method_name} not found'}))
        else:
            # No arguments - just test connection
            print(json.dumps({'status': 'connected', 'db': odoo.db, 'uid': odoo.uid}))
        
    except Exception as e:
        print(json.dumps({'error': str(e)}))
