'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCompany } from '@/lib/company-context';
import { Home, Plus, Search, Filter, Edit, Trash2, Eye } from 'lucide-react';

interface Quotation {
  id: string;
  customer: string;
  date: string;
  expiration_date: string;
  total: number;
  status: 'Draft' | 'Sent' | 'Confirmed' | 'Done';
}

export default function QuotationsList() {
  const { activeCompany } = useCompany();
  const [loading, setLoading] = useState(true);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Fetch quotations from API
  useEffect(() => {
    const fetchQuotations = async () => {
      setLoading(true);
      try {
        // TODO: Replace with actual API call
        // const response = await fetch(`/api/quotations?company=${activeCompany}`);
        // const result = await response.json();
        
        // Sample data for now
        const sampleQuotations: Quotation[] = [
          { 
            id: 'QT-2026-001', 
            customer: 'PT Batari Energy', 
            date: '2026-03-17',
            expiration_date: '2026-04-17',
            total: 45000000, 
            status: 'Draft' 
          },
          { 
            id: 'QT-2026-002', 
            customer: 'CV Mitra Sejahtera', 
            date: '2026-03-16',
            expiration_date: '2026-04-16',
            total: 28500000, 
            status: 'Sent' 
          },
          { 
            id: 'QT-2026-003', 
            customer: 'PT Industri Jaya', 
            date: '2026-03-15',
            expiration_date: '2026-04-15',
            total: 67200000, 
            status: 'Confirmed' 
          },
        ];
        
        setQuotations(sampleQuotations);
      } catch (error) {
        console.error('Error fetching quotations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuotations();
  }, [activeCompany]);

  // Filter quotations
  const filteredQuotations = quotations.filter(qt => {
    const matchesSearch = qt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         qt.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === '' || qt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Draft': return 'bg-gray-100 text-gray-800';
      case 'Sent': return 'bg-blue-100 text-blue-800';
      case 'Confirmed': return 'bg-green-100 text-green-800';
      case 'Done': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Top Bar */}

      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          {/* Menu Tabs - Odoo Style */}
          <div className="mb-6">
            <div className="border-b-2 border-gray-300">
              <nav className="-mb-px flex space-x-6 overflow-x-auto whitespace-nowrap pb-2">
                <Link 
                  href="/apps/sales/quotations"
                  className="border-b-2 border-blue-600 bg-blue-50 py-3 px-4 text-sm font-normal transition-colors flex-shrink-0"
                  style={{ color: '#2563eb' }}
                >
                  Quotations
                </Link>
                <Link 
                  href="/apps/crm/customers"
                  className="border-b-2 border-transparent hover:border-gray-300 hover:bg-gray-50 py-3 px-4 text-sm font-normal transition-colors flex-shrink-0"
                  style={{ color: '#64748b' }}
                >
                  Customers
                </Link>
                <Link 
                  href="/apps/sales/products"
                  className="border-b-2 border-transparent hover:border-gray-300 hover:bg-gray-50 py-3 px-4 text-sm font-normal transition-colors flex-shrink-0"
                  style={{ color: '#64748b' }}
                >
                  Products
                </Link>
                <Link 
                  href="/apps/sales/reports"
                  className="border-b-2 border-transparent hover:border-gray-300 hover:bg-gray-50 py-3 px-4 text-sm font-normal transition-colors flex-shrink-0"
                  style={{ color: '#64748b' }}
                >
                  Reporting
                </Link>
              </nav>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-normal" style={{ color: '#0f172a' }}>Quotations</h2>
            <Link 
              href="/apps/sales/quotations/new"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-normal"
            >
              <Plus className="h-5 w-5" />
              New Quotation
            </Link>
          </div>
          
          {/* Search & Filter Card */}
          <Card className="shadow-sm bg-white mb-6" style={{ backgroundColor: '#ffffff' }}>
            <CardContent className="py-4">
              <div className="flex flex-wrap gap-4 items-end">
                <div className="flex-1 min-w-[300px]">
                  <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                    <Search className="inline h-4 w-4 mr-1" />
                    Search
                  </label>
                  <input
                    type="text"
                    placeholder="Search by quotation number or customer..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500"
                    style={{ color: '#0f172a' }}
                  />
                </div>
                
                <div className="min-w-[200px]">
                  <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                    <Filter className="inline h-4 w-4 mr-1" />
                    Status
                  </label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border-2 border-gray-300 rounded-md px-3 py-2 font-normal min-w-[200px] focus:outline-none focus:border-blue-500"
                    style={{ color: '#0f172a' }}
                  >
                    <option value="">All Status</option>
                    <option value="Draft">Draft</option>
                    <option value="Sent">Sent</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quotations List */}
          <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
            <CardHeader>
              <CardTitle className="font-normal" style={{ color: '#0f172a' }}>📋 Quotations List</CardTitle>
              <CardDescription className="font-normal" style={{ color: '#334155' }}>
                {loading ? 'Loading...' : `${filteredQuotations.length} quotations found`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
              ) : filteredQuotations.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-xl font-normal mb-2" style={{ color: '#0f172a' }}>No Data</p>
                  <p className="font-normal" style={{ color: '#334155' }}>No quotations found matching your criteria</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Quotation</th>
                        <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Customer</th>
                        <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Date</th>
                        <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Expiration</th>
                        <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Total</th>
                        <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Status</th>
                        <th className="text-center py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredQuotations.map((qt) => (
                        <tr key={qt.id} className="border-b border-gray-100 hover:bg-slate-50 cursor-pointer">
                          <td className="py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>{qt.id}</td>
                          <td className="py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>{qt.customer}</td>
                          <td className="py-3 px-4 text-sm font-normal" style={{ color: '#334155' }}>{qt.date}</td>
                          <td className="py-3 px-4 text-sm font-normal" style={{ color: '#334155' }}>{qt.expiration_date}</td>
                          <td className="py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Rp {qt.total.toLocaleString('id-ID')}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-normal ${getStatusColor(qt.status)}`}>
                              {qt.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center gap-2">
                              <Link 
                                href={`/apps/sales/quotations/edit/${qt.id}`}
                                className="p-1.5 hover:bg-blue-50 rounded transition-colors"
                                title="Edit"
                              >
                                <Edit className="h-4 w-4" style={{ color: '#2563eb' }} />
                              </Link>
                              <button 
                                className="p-1.5 hover:bg-red-50 rounded transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" style={{ color: '#ef4444' }} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
