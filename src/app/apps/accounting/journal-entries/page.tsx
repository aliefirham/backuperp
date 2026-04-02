'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, Plus, Search, Filter, Eye, CheckCircle, XCircle, Clock, Download } from 'lucide-react';
import { useCompany } from '@/lib/company-context';

interface JournalEntry {
  id: number;
  name: string;
  date: string;
  partnerId: number | null;
  partnerName: string | null;
  journalId: number;
  journalName: string;
  state: 'draft' | 'posted' | 'cancel';
  moveType: string;
  amountTotal: number;
  ref: string | null;
}

export default function JournalEntriesPage() {
  const { activeCompany, companyCode } = useCompany();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stateFilter, setStateFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Fetch Journal Entries
  useEffect(() => {
    const fetchEntries = async () => {
      setLoading(true);
      setError(null);
      
      try {
        if (activeCompany !== 'batari') {
          setLoading(false);
          return;
        }
        
        const response = await fetch('/api/odoo/batari/journal-entries');
        const result = await response.json();
        
        if (result.error) {
          setError(result.error);
        } else {
          setEntries(result.data);
        }
      } catch (err) {
        setError('Failed to load Journal Entries');
      } finally {
        setLoading(false);
      }
    };
    
    fetchEntries();
  }, [activeCompany]);

  // Filter entries
  const filteredEntries = entries.filter((entry) => {
    const matchesSearch = entry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (entry.partnerName && entry.partnerName.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (entry.ref && entry.ref.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesState = stateFilter === 'all' || entry.state === stateFilter;
    const matchesType = typeFilter === 'all' || entry.moveType === typeFilter;
    return matchesSearch && matchesState && matchesType;
  });

  // Format currency
  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Get state badge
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
      {/* Header */}

      {/* Toolbar */}
      <nav className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Left: Filters */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: '#94a3b8' }} />
                <input
                  type="text"
                  placeholder="Search entries..."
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
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
              >
                <option value="all">All Types</option>
                <option value="entry">Journal Entry</option>
                <option value="out_invoice">Customer Invoice</option>
                <option value="in_invoice">Vendor Bill</option>
                <option value="out_refund">Customer Refund</option>
                <option value="in_refund">Vendor Refund</option>
              </select>
            </div>

            {/* Right: Actions */}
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

      {/* Content */}
      <main className="max-w-[1920px] mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg font-bold" style={{ color: '#0f172a' }}>Loading Journal Entries...</p>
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
          /* Entries Table */
          <div className="shadow-sm rounded-lg overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
            <div className="bg-slate-50 border-b px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Reference</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Date</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Partner</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Journal</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Type</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>State</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Amount</span>
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Actions</span>
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#e2e8f0]">
              {filteredEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="px-6 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-40">
                        <p className="text-sm font-mono font-bold" style={{ color: '#0f172a' }}>
                          {entry.name}
                        </p>
                        {entry.ref && (
                          <p className="text-xs" style={{ color: '#64748b' }}>
                            Ref: {entry.ref}
                          </p>
                        )}
                      </div>
                      <div className="w-32">
                        <p className="text-sm" style={{ color: '#0f172a' }}>
                          {entry.date}
                        </p>
                      </div>
                      <div className="w-48">
                        <p className="text-sm" style={{ color: '#0f172a' }}>
                          {entry.partnerName || '-'}
                        </p>
                      </div>
                      <div className="w-40">
                        <p className="text-sm" style={{ color: '#0f172a' }}>
                          {entry.journalName}
                        </p>
                      </div>
                      <div className="w-32">
                        <span className="px-2 py-1 rounded-full text-xs font-bold" style={{ 
                          backgroundColor: '#dbeafe',
                          color: '#1e40af'
                        }}>
                          {entry.moveType}
                        </span>
                      </div>
                      <div className="w-24">
                        {getStateBadge(entry.state)}
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-32 text-right">
                        <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                          {formatCurrency(entry.amountTotal)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/apps/accounting/journal-entries/${entry.id}`}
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
