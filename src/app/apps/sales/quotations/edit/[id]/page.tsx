'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCompany } from '@/lib/company-context';
import { Home, Save, X, Plus, Trash2, Printer, ShoppingCart, UserPlus, Send } from 'lucide-react';

interface Product {
  id: number;
  sku: string;
  name: string;
  sale_price: string;
  quantity: number;
  unit: string;
}

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
}

interface QuotationLine {
  id: number;
  product_id: number | null;
  product_name: string;
  product_code: string;
  quantity: number;
  unit: string;
  price_unit: number;
  discount: number;
  tax_amount: number;
  price_subtotal: number;
  price_tax: number;
  price_total: number;
}

export default function EditQuotationPage() {
  const router = useRouter();
  const params = useParams();
  const { activeCompany } = useCompany();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [quotation, setQuotation] = useState<any>(null);
  
  // Form state
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [selectedCustomerName, setSelectedCustomerName] = useState('');
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [customerSearch, setCustomerSearch] = useState('');
  const customerDropdownRef = useRef<HTMLDivElement>(null);
  
  const [quotationDate, setQuotationDate] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [status, setStatus] = useState('draft');
  const [clientOrderRef, setClientOrderRef] = useState('');
  const [note, setNote] = useState('');
  const [internalNotes, setInternalNotes] = useState('');
  
  // Order lines
  const [orderLines, setOrderLines] = useState<QuotationLine[]>([
    { id: 1, product_id: null, product_name: '', product_code: '', quantity: 0, unit: 'Unit', price_unit: 0, discount: 0, tax_amount: 11, price_subtotal: 0, price_tax: 0, price_total: 0 },
  ]);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch products
        const productsRes = await fetch(`/api/inventory?company=${activeCompany}&limit=200`);
        const productsData = await productsRes.json();
        if (productsData.success) {
          setProducts(productsData.data.products);
        }

        // Fetch customers
        const customersRes = await fetch(`/api/customers?company=${activeCompany}`);
        const customersData = await customersRes.json();
        if (customersData.success) {
          setCustomers(customersData.data.customers);
        }

        // Fetch quotation
        const quotationRes = await fetch(`/api/quotations/${params.id}?company=${activeCompany}`);
        const quotationData = await quotationRes.json();
        if (quotationData.success) {
          const qt = quotationData.data;
          setQuotation(qt);
          setSelectedCustomer(qt.customer_id?.toString() || '');
          setSelectedCustomerName(qt.customer_name || '');
          setQuotationDate(qt.date ? new Date(qt.date).toISOString().split('T')[0] : '');
          setExpirationDate(qt.expiration_date ? new Date(qt.expiration_date).toISOString().split('T')[0] : '');
          setStatus(qt.status || 'draft');
          setClientOrderRef(qt.client_order_ref || '');
          setNote(qt.note || '');
          setInternalNotes(qt.internal_notes || '');
          
          // Load quotation lines
          if (qt.lines && qt.lines.length > 0) {
            setOrderLines(qt.lines.map((line: any, index: number) => ({
              id: index + 1,
              product_id: line.product_id,
              product_name: line.product_name,
              product_code: line.product_code,
              quantity: parseFloat(line.quantity) || 0,
              unit: line.unit || 'Unit',
              price_unit: parseFloat(line.price_unit) || 0,
              discount: parseFloat(line.discount) || 0,
              tax_amount: parseFloat(line.tax_amount) || 11,
              price_subtotal: parseFloat(line.price_subtotal) || 0,
              price_tax: parseFloat(line.price_tax) || 0,
              price_total: parseFloat(line.price_total) || 0,
            })));
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchData();
    }
  }, [params.id, activeCompany]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (customerDropdownRef.current && !customerDropdownRef.current.contains(event.target as Node)) {
        setShowCustomerDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter customers based on search
  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.email?.toLowerCase().includes(customerSearch.toLowerCase())
  );

  // Calculate totals
  const calculateTotals = () => {
    const subtotal = orderLines.reduce((sum, line) => sum + line.price_subtotal, 0);
    const tax = orderLines.reduce((sum, line) => sum + line.price_tax, 0);
    const total = orderLines.reduce((sum, line) => sum + line.price_total, 0);
    return { subtotal, tax, total };
  };

  const totals = calculateTotals();

  // Handle customer selection
  const handleCustomerSelect = (customerId: number, customerName: string) => {
    setSelectedCustomer(customerId.toString());
    setSelectedCustomerName(customerName);
    setShowCustomerDropdown(false);
    setCustomerSearch('');
  };

  // Handle product selection
  const handleProductSelect = (lineId: number, productId: number) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setOrderLines(lines => lines.map(line => {
        if (line.id === lineId) {
          const priceUnit = parseFloat(product.sale_price) || 0;
          const priceSubtotal = priceUnit * line.quantity;
          const priceTax = priceSubtotal * (line.tax_amount / 100);
          const priceTotal = priceSubtotal + priceTax;
          
          return {
            ...line,
            product_id: productId,
            product_name: product.name,
            product_code: product.sku,
            unit: product.unit,
            price_unit: priceUnit,
            price_subtotal: priceSubtotal,
            price_tax: priceTax,
            price_total: priceTotal,
          };
        }
        return line;
      }));
    }
  };

  // Handle quantity change
  const handleQuantityChange = (lineId: number, quantity: number) => {
    setOrderLines(lines => lines.map(line => {
      if (line.id === lineId) {
        const priceSubtotal = line.price_unit * quantity;
        const priceTax = priceSubtotal * (line.tax_amount / 100);
        const priceTotal = priceSubtotal + priceTax;
        
        return {
          ...line,
          quantity,
          price_subtotal: priceSubtotal,
          price_tax: priceTax,
          price_total: priceTotal,
        };
      }
      return line;
    }));
  };

  // Handle price change
  const handlePriceChange = (lineId: number, priceUnit: number) => {
    setOrderLines(lines => lines.map(line => {
      if (line.id === lineId) {
        const priceSubtotal = priceUnit * line.quantity;
        const priceTax = priceSubtotal * (line.tax_amount / 100);
        const priceTotal = priceSubtotal + priceTax;
        
        return {
          ...line,
          price_unit: priceUnit,
          price_subtotal: priceSubtotal,
          price_tax: priceTax,
          price_total: priceTotal,
        };
      }
      return line;
    }));
  };

  // Handle discount change
  const handleDiscountChange = (lineId: number, discount: number) => {
    setOrderLines(lines => lines.map(line => {
      if (line.id === lineId) {
        const priceSubtotal = line.price_unit * line.quantity * (1 - discount / 100);
        const priceTax = priceSubtotal * (line.tax_amount / 100);
        const priceTotal = priceSubtotal + priceTax;
        
        return {
          ...line,
          discount,
          price_subtotal: priceSubtotal,
          price_tax: priceTax,
          price_total: priceTotal,
        };
      }
      return line;
    }));
  };

  // Add new line
  const addOrderLine = () => {
    const newId = Math.max(...orderLines.map(l => l.id)) + 1;
    setOrderLines([...orderLines, { id: newId, product_id: null, product_name: '', product_code: '', quantity: 0, unit: 'Unit', price_unit: 0, discount: 0, tax_amount: 11, price_subtotal: 0, price_tax: 0, price_total: 0 }]);
  };

  // Remove line
  const removeOrderLine = (lineId: number) => {
    if (orderLines.length > 1) {
      setOrderLines(orderLines.filter(line => line.id !== lineId));
    }
  };

  // Save quotation
  const handleSave = async (saveStatus: string = 'draft') => {
    if (!selectedCustomer) {
      alert('Please select a customer!');
      return;
    }

    const activeLines = orderLines.filter(line => line.product_id !== null);
    if (activeLines.length === 0) {
      alert('Please add at least one product!');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(`/api/quotations/${params.id}?company=${activeCompany}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: activeCompany,
          customer_id: parseInt(selectedCustomer),
          date: quotationDate,
          expiration_date: expirationDate,
          status: saveStatus,
          state: saveStatus === 'draft' ? 'draft' : 'sent',
          client_order_ref: clientOrderRef,
          note: note,
          internal_notes: internalNotes,
          amount_untaxed: totals.subtotal,
          amount_tax: totals.tax,
          amount_total: totals.total,
          lines: activeLines.map(line => ({
            product_id: line.product_id,
            product_name: line.product_name,
            product_code: line.product_code,
            quantity: line.quantity,
            unit: line.unit,
            price_unit: line.price_unit,
            discount: line.discount,
            tax_amount: line.tax_amount,
            price_subtotal: line.price_subtotal,
            price_tax: line.price_tax,
            price_total: line.price_total,
          })),
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert(`Quotation ${quotation?.name} updated successfully!`);
        router.push('/apps/sales/quotations');
      } else {
        alert(`Error: ${result.error || 'Failed to update quotation'}`);
      }
    } catch (error) {
      console.error('Error updating quotation:', error);
      alert('Network error. Please check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  // Create Sales Order
  const handleCreateSalesOrder = async () => {
    if (!selectedCustomer) {
      alert('Please select a customer!');
      return;
    }

    const activeLines = orderLines.filter(line => line.product_id !== null);
    if (activeLines.length === 0) {
      alert('Please add at least one product!');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/sales-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: activeCompany,
          quotation_id: parseInt(params.id as string),
          customer_id: parseInt(selectedCustomer),
          date: new Date().toISOString().split('T')[0],
          client_order_ref: clientOrderRef,
          note: note,
          amount_untaxed: totals.subtotal,
          amount_tax: totals.tax,
          amount_total: totals.total,
          lines: activeLines.map(line => ({
            product_id: line.product_id,
            product_name: line.product_name,
            product_code: line.product_code,
            quantity: line.quantity,
            unit: line.unit,
            price_unit: line.price_unit,
            discount: line.discount,
            tax_amount: line.tax_amount,
            price_subtotal: line.price_subtotal,
            price_tax: line.price_tax,
            price_total: line.price_total,
          })),
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert(`Sales Order ${result.data.name} created successfully!`);
        router.push('/apps/sales/orders');
      } else {
        alert(`Error: ${result.error || 'Failed to create sales order'}`);
      }
    } catch (error) {
      console.error('Error creating sales order:', error);
      alert('Network error. Please check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  // Print as PDF
  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f1f5f9' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="font-normal" style={{ color: '#334155' }}>Loading quotation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Top Bar */}
      <div className="bg-white border-b-2 border-gray-300 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => router.back()} className="p-2 hover:bg-slate-100 rounded-full transition-colors inline-flex items-center gap-2">
                <X className="h-5 w-5" style={{ color: '#0f172a' }} />
                <span className="text-sm font-normal" style={{ color: '#0f172a' }}>Cancel</span>
              </button>
              <div>
                <h1 className="text-3xl font-normal" style={{ color: '#0f172a' }}>✏️ Edit Quotation</h1>
                <p className="text-sm font-normal" style={{ color: '#334155' }}>{quotation?.name || 'Edit Quotation'}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-normal"
              >
                <Printer className="h-5 w-5" />
                Print PDF
              </button>
              <button 
                onClick={handleCreateSalesOrder}
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-normal"
              >
                <ShoppingCart className="h-5 w-5" />
                Create Sales Order
              </button>
              <button 
                onClick={() => handleSave('draft')}
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-normal disabled:opacity-50"
              >
                <Save className="h-5 w-5" />
                {saving ? 'Saving...' : 'Save as Draft'}
              </button>
              <button 
                onClick={() => handleSave('sent')}
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-normal disabled:opacity-50"
              >
                <Send className="h-5 w-5" />
                {saving ? 'Saving...' : 'Save & Send'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Customer & Date Information */}
          <Card className="shadow-sm bg-white w-full" style={{ backgroundColor: '#ffffff' }}>
            <CardHeader>
              <CardTitle className="font-normal" style={{ color: '#0f172a' }}>Customer & Date</CardTitle>
              <CardDescription className="font-normal" style={{ color: '#334155' }}>Select customer and set quotation dates</CardDescription>
            </CardHeader>
            <CardContent className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <div className="relative" ref={customerDropdownRef}>
                  <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                    Customer <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Search customer..."
                    value={selectedCustomerName || customerSearch}
                    onChange={(e) => {
                      setCustomerSearch(e.target.value);
                      setSelectedCustomerName('');
                      setSelectedCustomer('');
                      setShowCustomerDropdown(true);
                    }}
                    onFocus={() => setShowCustomerDropdown(true)}
                    className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                    style={{ color: '#0f172a' }}
                  />
                  {showCustomerDropdown && (
                    <div className="absolute z-50 w-full mt-1 bg-white border-2 border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                      {filteredCustomers.length > 0 ? (
                        filteredCustomers.map((customer) => (
                          <button
                            key={customer.id}
                            type="button"
                            onClick={() => handleCustomerSelect(customer.id, customer.name)}
                            className="w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors"
                          >
                            <div className="font-normal" style={{ color: '#0f172a' }}>{customer.name}</div>
                            <div className="text-xs font-normal" style={{ color: '#334155' }}>{customer.email}</div>
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-2 text-sm font-normal" style={{ color: '#334155' }}>No customers found</div>
                      )}
                      <Link
                        href="/apps/sales/customers/new"
                        className="flex items-center gap-2 px-4 py-3 bg-blue-50 hover:bg-blue-100 transition-colors border-t border-gray-200"
                      >
                        <UserPlus className="h-4 w-4" style={{ color: '#2563eb' }} />
                        <span className="text-sm font-normal" style={{ color: '#2563eb' }}>Add New Customer</span>
                      </Link>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                    Customer Reference
                  </label>
                  <input 
                    type="text" 
                    value={clientOrderRef}
                    onChange={(e) => setClientOrderRef(e.target.value)}
                    className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                    style={{ color: '#0f172a' }} 
                    placeholder="Customer's PO number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                    Quotation Date
                  </label>
                  <input 
                    type="date" 
                    value={quotationDate}
                    onChange={(e) => setQuotationDate(e.target.value)}
                    className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                    style={{ color: '#0f172a' }} 
                  />
                </div>
                <div>
                  <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                    Expiration Date
                  </label>
                  <input 
                    type="date" 
                    value={expirationDate}
                    onChange={(e) => setExpirationDate(e.target.value)}
                    className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                    style={{ color: '#0f172a' }} 
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                    Notes (Terms & Conditions)
                  </label>
                  <textarea 
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                    style={{ color: '#0f172a' }} 
                    rows={3}
                    placeholder="Thank you for your business. This quotation is valid for 30 days..."
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                    Internal Notes
                  </label>
                  <textarea 
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                    style={{ color: '#0f172a' }} 
                    rows={2}
                    placeholder="Internal notes (not shown to customer)"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Lines */}
          <Card className="shadow-sm bg-white w-full" style={{ backgroundColor: '#ffffff' }}>
            <CardHeader>
              <CardTitle className="font-normal" style={{ color: '#0f172a' }}>Order Lines</CardTitle>
              <CardDescription className="font-normal" style={{ color: '#334155' }}>Edit products in quotation. Tax (PPN 11%) applied automatically.</CardDescription>
            </CardHeader>
            <CardContent className="w-full">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Product</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Qty</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Unit Price</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Disc. %</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Tax %</th>
                      <th className="text-right py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Subtotal</th>
                      <th className="text-right py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Tax</th>
                      <th className="text-right py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Total</th>
                      <th className="text-center py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderLines.map((line) => (
                      <tr key={line.id} className="border-t border-gray-200">
                        <td className="py-3 px-4">
                          <select 
                            value={line.product_id || ''}
                            onChange={(e) => handleProductSelect(line.id, parseInt(e.target.value))}
                            className="w-full border border-gray-300 rounded px-2 py-1 font-normal focus:outline-none focus:border-blue-500" 
                            style={{ color: '#0f172a' }}
                          >
                            <option value="">Select product...</option>
                            {products.map(product => (
                              <option key={product.id} value={product.id}>
                                {product.name} ({product.sku}) - Rp {parseFloat(product.sale_price).toLocaleString('id-ID')}
                              </option>
                            ))}
                          </select>
                          {line.product_name && (
                            <div className="text-xs mt-1" style={{ color: '#334155' }}>{line.product_name}</div>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <input 
                            type="number" 
                            value={line.quantity}
                            onChange={(e) => handleQuantityChange(line.id, parseInt(e.target.value) || 0)}
                            className="w-full border border-gray-300 rounded px-2 py-1 font-normal focus:outline-none focus:border-blue-500" 
                            style={{ color: '#0f172a' }}
                          />
                        </td>
                        <td className="py-3 px-4">
                          <input 
                            type="number" 
                            value={line.price_unit}
                            onChange={(e) => handlePriceChange(line.id, parseFloat(e.target.value) || 0)}
                            className="w-full border border-gray-300 rounded px-2 py-1 font-normal focus:outline-none focus:border-blue-500" 
                            style={{ color: '#0f172a' }}
                          />
                        </td>
                        <td className="py-3 px-4">
                          <input 
                            type="number" 
                            value={line.discount}
                            onChange={(e) => handleDiscountChange(line.id, parseFloat(e.target.value) || 0)}
                            className="w-full border border-gray-300 rounded px-2 py-1 font-normal focus:outline-none focus:border-blue-500" 
                            style={{ color: '#0f172a' }}
                            placeholder="0"
                          />
                        </td>
                        <td className="py-3 px-4 text-sm font-normal" style={{ color: '#334155' }}>{line.tax_amount}%</td>
                        <td className="py-3 px-4 text-right text-sm font-normal" style={{ color: '#0f172a' }}>Rp {line.price_subtotal.toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4 text-right text-sm font-normal" style={{ color: '#0f172a' }}>Rp {line.price_tax.toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4 text-right text-sm font-extrabold" style={{ color: '#0f172a' }}>Rp {line.price_total.toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4 text-center">
                          <button 
                            onClick={() => removeOrderLine(line.id)}
                            className="p-1 hover:bg-red-50 rounded transition-colors"
                          >
                            <Trash2 className="h-4 w-4" style={{ color: '#ef4444' }} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <button 
                  onClick={addOrderLine}
                  className="text-sm font-normal text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  Add a product
                </button>
                <div className="text-right space-y-2">
                  <div className="text-sm font-normal" style={{ color: '#334155' }}>
                    Subtotal: <span className="text-lg" style={{ color: '#0f172a' }}>Rp {totals.subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="text-sm font-normal" style={{ color: '#334155' }}>
                    Tax (11%): <span className="text-lg" style={{ color: '#0f172a' }}>Rp {totals.tax.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="text-lg font-extrabold" style={{ color: '#2563eb' }}>
                    Total: Rp {totals.total.toLocaleString('id-ID')}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
