'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, Plus, Search, Filter, Eye, CheckCircle, XCircle, Clock, Download } from 'lucide-react';
import { useCompany } from '@/lib/company-context';

interface Invoice {
  id: number;
  name: string;
  date: string;
  partnerId: number | null;
  partnerName: string | null;
  amountTotal: number;
  amountDue: number;
  state: 'draft' | 'posted' | 'cancel';
  invoiceDateDue: string | null;
}

export default function CustomerInvoicesPage() {
  const { activeCompany, companyCode } = useCompany();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stateFilter, setStateFilter] = useState('all');

  useEffect(() => {
    const fetchInvoices = async () => {
      setLoading(true);
      setError(null);
      
      try {
        if (activeCompany !== 'batari') {
          setLoading(false);
          return;
        }
        
        const response = await fetch('/api/odoo/batari/customer-invoices');
        const result = await response.json();
        
        if (result.error) {
          setError(result.error);
        } else {
          setInvoices(result.data);
        }
      } catch (err) {
        setError('Failed to load Customer Invoices');
      } finally {
        setLoading(false);
      }
    };
    
    fetchInvoices();
  }, [activeCompany]);

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch = invoice.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (invoice.partnerName && invoice.partnerName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesState = stateFilter === 'all' || invoice.state === stateFilter;
    return matchesSearch && matchesState;
  });

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getStateBadge = (state: string) => {
    switch (state) {
      case 'posted':
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: '#dcfce7', color: '#16a34a' }}><CheckCircle className="h-3 w-3" /> Posted</span>;
      case 'draft':
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: '#fef3c7', color: '#d97706' }}><Clock className="h-3 w-3" /> Draft</span>;
      case 'cancel':
        return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}><XCircle className="h-3 w-3" /> Cancelled</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      <header className="bg-white shadow-sm">
        <div className="max-w-[1920px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/apps/accounting"
                className="p-2 hover:bg-slate-100 rounded-full"
                style={{ color: '#0f172a' }}
              >
                <Home className="h-6 w-6 sm:h-8 sm:w-8" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: '#0f172a' }}>
                  Customer Invoices
                </h1>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  All Customer Invoices
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/apps/accounting/customers/invoices/new"
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
              >
                <Plus className="h-4 w-4" />
                New Invoice
              </Link>
              <span className="px-3 py-1 rounded text-sm font-bold" style={{ 
                backgroundColor: activeCompany === 'batari' ? '#dcfce7' : '#dbeafe',
                color: activeCompany === 'batari' ? '#166534' : '#1e40af'
              }}>
                {activeCompany === 'batari' ? '⚡ BATARI' : '🏢 AMI'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: '#94a3b8' }} />
                <input
                  type="text"
                  placeholder="Search invoices..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
                />
              </div>
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
              >
                <option value="all">All States</option>
                <option value="draft">Draft</option>
                <option value="posted">Posted</option>
                <option value="cancel">Cancelled</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#f8fafc', color: '#475569' }}
              >
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-[1920px] mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg font-bold" style={{ color: '#0f172a' }}>Loading Customer Invoices...</p>
            <p className="text-sm" style={{ color: '#64748b' }}>Fetching from Odoo {companyCode}</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-lg font-bold mb-4" style={{ color: '#dc2626' }}>Error Loading Data</p>
            <p className="text-sm mb-4" style={{ color: '#64748b' }}>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded font-bold"
              style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="shadow-sm rounded-lg overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
            <div className="bg-slate-50 border-b px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Invoice</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Date</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Customer</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Due Date</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>State</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Amount</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Actions</span>
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#e2e8f0]">
              {filteredInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="px-6 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-40">
                        <p className="text-sm font-mono font-bold" style={{ color: '#0f172a' }}>
                          {invoice.name}
                        </p>
                      </div>
                      <div className="w-32">
                        <p className="text-sm" style={{ color: '#0f172a' }}>
                          {invoice.date}
                        </p>
                      </div>
                      <div className="w-48">
                        <p className="text-sm" style={{ color: '#0f172a' }}>
                          {invoice.partnerName || '-'}
                        </p>
                      </div>
                      <div className="w-32">
                        <p className="text-sm" style={{ color: '#0f172a' }}>
                          {invoice.invoiceDateDue || '-'}
                        </p>
                      </div>
                      <div className="w-24">
                        {getStateBadge(invoice.state)}
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-32 text-right">
                        <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                          {formatCurrency(invoice.amountTotal)}
                        </p>
                        {invoice.amountDue > 0 && (
                          <p className="text-xs" style={{ color: '#dc2626' }}>
                            Due: {formatCurrency(invoice.amountDue)}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/apps/accounting/customers/invoices/${invoice.id}`}
                          className="p-1 hover:bg-slate-100 rounded"
                          style={{ color: '#2563eb' }}
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
