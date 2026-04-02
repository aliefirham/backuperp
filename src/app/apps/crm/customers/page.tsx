'use client';

import { useCompany } from '@/lib/company-context';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Pagination } from '@/components/Pagination';
import { Users, Plus, Search, Filter, Home } from 'lucide-react';

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: string;
  type: string;
  address: string;
  city: string;
  country: string;
  created_at: string;
  last_contact: string;
}

interface CustomerStats {
  total: number;
  active: number;
  inactive: number;
  leads: number;
}

export default function Customers() {
  const { activeCompany } = useCompany();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [stats, setStats] = useState<CustomerStats | null>(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, totalPages: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Fetch data from PostgreSQL API
  const fetchCustomers = async (page: number = 1, limit: number = 50) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        company: activeCompany,
      });
      
      if (searchTerm) params.append('q', searchTerm);
      if (statusFilter) params.append('status', statusFilter);
      
      const response = await fetch(`/api/crm/customers?${params}`);
      const result = await response.json();
      
      if (result.success) {
        setCustomers(result.data.customers);
        setStats(result.data.stats);
        setPagination(result.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchCustomers();
  }, []);

  // Search/filter with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCustomers(1, pagination.limit);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [searchTerm, statusFilter]);

  // Handle pagination
  const handlePageChange = (page: number) => {
    fetchCustomers(page, pagination.limit);
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    fetchCustomers(1, itemsPerPage);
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
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`border-b-2 py-3 px-4 text-sm font-normal transition-colors flex-shrink-0 ${
                    activeTab === 'overview' 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  style={{ color: activeTab === 'overview' ? '#2563eb' : '#64748b' }}
                >
                  Overview
                </button>
                <button 
                  onClick={() => setActiveTab('list')}
                  className={`border-b-2 py-3 px-4 text-sm font-normal transition-colors flex-shrink-0 ${
                    activeTab === 'list' 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  style={{ color: activeTab === 'list' ? '#2563eb' : '#64748b' }}
                >
                  Customer List
                </button>
                <button 
                  onClick={() => setActiveTab('segments')}
                  className={`border-b-2 py-3 px-4 text-sm font-normal transition-colors flex-shrink-0 ${
                    activeTab === 'segments' 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  style={{ color: activeTab === 'segments' ? '#2563eb' : '#64748b' }}
                >
                  Segments
                </button>
                <button 
                  onClick={() => setActiveTab('reporting')}
                  className={`border-b-2 py-3 px-4 text-sm font-normal transition-colors flex-shrink-0 ${
                    activeTab === 'reporting' 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  style={{ color: activeTab === 'reporting' ? '#2563eb' : '#64748b' }}
                >
                  Reporting
                </button>
              </nav>
            </div>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-normal mb-6" style={{ color: '#0f172a' }}>Customer Overview</h2>
              
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="font-normal" style={{ color: '#334155' }}>Loading customer data...</p>
                  </div>
                </div>
              ) : stats && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 mb-6">
                    <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                      <CardContent className="py-4">
                        <p className="text-sm font-normal" style={{ color: '#334155' }}>Total Customers</p>
                        <p className="text-2xl font-normal" style={{ color: '#0f172a' }}>{stats.total.toLocaleString()}</p>
                      </CardContent>
                    </Card>

                    <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                      <CardContent className="py-4">
                        <p className="text-sm font-normal" style={{ color: '#334155' }}>Active</p>
                        <p className="text-2xl font-normal" style={{ color: '#0f172a' }}>{stats.active.toLocaleString()}</p>
                      </CardContent>
                    </Card>

                    <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                      <CardContent className="py-4">
                        <p className="text-sm font-normal" style={{ color: '#334155' }}>Inactive</p>
                        <p className="text-2xl font-normal" style={{ color: '#0f172a' }}>{stats.inactive.toLocaleString()}</p>
                      </CardContent>
                    </Card>

                    <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                      <CardContent className="py-4">
                        <p className="text-sm font-normal" style={{ color: '#334155' }}>Leads</p>
                        <p className="text-2xl font-normal" style={{ color: '#0f172a' }}>{stats.leads.toLocaleString()}</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                    <CardHeader>
                      <CardTitle className="font-normal" style={{ color: '#0f172a' }}>📊 Customer Summary</CardTitle>
                      <CardDescription className="font-normal" style={{ color: '#334155' }}>Customer database at a glance</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <p className="text-sm font-normal" style={{ color: '#334155' }}>Industries</p>
                          <p className="text-xl font-normal" style={{ color: '#0f172a' }}>5 sectors</p>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg">
                          <p className="text-sm font-normal" style={{ color: '#334155' }}>Countries</p>
                          <p className="text-xl font-normal" style={{ color: '#0f172a' }}>12 countries</p>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-lg">
                          <p className="text-sm font-normal" style={{ color: '#334155' }}>Avg. Deal Size</p>
                          <p className="text-xl font-normal" style={{ color: '#0f172a' }}>Rp 125M</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          )}

          {/* CUSTOMER LIST TAB */}
          {activeTab === 'list' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-normal" style={{ color: '#0f172a' }}>Customer List</h2>
                <button 
                  onClick={() => alert('New Customer form coming soon!')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-normal"
                >
                  <Plus className="h-5 w-5" />
                  New Customer
                </button>
              </div>
              
              {/* Filters */}
              <Card className="shadow-sm bg-white mb-6" style={{ backgroundColor: '#ffffff' }}>
                <CardContent className="py-4">
                  <div className="flex flex-wrap gap-4 items-end">
                    <div className="flex-1 min-w-[200px]">
                      <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                        <Search className="inline h-4 w-4 mr-1" />
                        Search
                      </label>
                      <input
                        type="text"
                        placeholder="Search by name or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal"
                        style={{ color: '#0f172a' }}
                      />
                    </div>
                    
                    <div className="min-w-[150px]">
                      <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                        <Filter className="inline h-4 w-4 mr-1" />
                        Status
                      </label>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="border-2 border-gray-300 rounded-md px-3 py-2 font-normal min-w-[150px]"
                        style={{ color: '#0f172a' }}
                      >
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="lead">Lead</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer List */}
              <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <CardTitle className="font-normal" style={{ color: '#0f172a' }}>📋 Customer Database</CardTitle>
                  <CardDescription className="font-normal" style={{ color: '#334155' }}>
                    {loading ? 'Loading...' : `${pagination.total.toLocaleString()} customers found`}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="flex items-center justify-center py-20">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                  ) : (
                    <>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Name</th>
                              <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Company</th>
                              <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Email</th>
                              <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Phone</th>
                              <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Status</th>
                              <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Last Contact</th>
                            </tr>
                          </thead>
                          <tbody>
                            {customers.map((customer) => (
                              <tr key={customer.id} className="border-b border-gray-100 hover:bg-slate-50 cursor-pointer">
                                <td className="py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>{customer.name}</td>
                                <td className="py-3 px-4 text-sm font-normal" style={{ color: '#334155' }}>{customer.company}</td>
                                <td className="py-3 px-4 text-sm font-normal" style={{ color: '#334155' }}>{customer.email}</td>
                                <td className="py-3 px-4 text-sm font-normal" style={{ color: '#334155' }}>{customer.phone}</td>
                                <td className="py-3 px-4">
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-normal ${
                                    customer.status === 'active' ? 'bg-green-100 text-green-900' : 
                                    customer.status === 'inactive' ? 'bg-red-100 text-red-900' : 'bg-orange-100 text-orange-900'
                                  }`}>
                                    {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-sm font-normal" style={{ color: '#334155' }}>{customer.last_contact}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Pagination */}
                      <Pagination
                        totalItems={pagination.total}
                        currentPage={pagination.page}
                        itemsPerPage={pagination.limit}
                        onPageChange={handlePageChange}
                        onItemsPerPageChange={handleItemsPerPageChange}
                      />
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* SEGMENTS TAB */}
          {activeTab === 'segments' && (
            <div>
              <h2 className="text-2xl font-normal mb-6" style={{ color: '#0f172a' }}>Customer Segments</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <Card className="shadow-sm bg-white cursor-pointer hover:shadow-lg transition-shadow" style={{ backgroundColor: '#ffffff' }}>
                  <CardHeader className="py-4 sm:py-6">
                    <Users className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4" style={{ color: '#2563eb' }} />
                    <CardTitle className="text-lg sm:text-xl font-normal" style={{ color: '#0f172a' }}>Enterprise</CardTitle>
                    <CardDescription className="text-sm sm:text-base font-normal" style={{ color: '#334155' }}>Large businesses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-normal" style={{ color: '#0f172a' }}>24 customers</p>
                  </CardContent>
                </Card>
                <Card className="shadow-sm bg-white cursor-pointer hover:shadow-lg transition-shadow" style={{ backgroundColor: '#ffffff' }}>
                  <CardHeader className="py-4 sm:py-6">
                    <Users className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4" style={{ color: '#2563eb' }} />
                    <CardTitle className="text-lg sm:text-xl font-normal" style={{ color: '#0f172a' }}>SMB</CardTitle>
                    <CardDescription className="text-sm sm:text-base font-normal" style={{ color: '#334155' }}>Small & medium businesses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-normal" style={{ color: '#0f172a' }}>87 customers</p>
                  </CardContent>
                </Card>
                <Card className="shadow-sm bg-white cursor-pointer hover:shadow-lg transition-shadow" style={{ backgroundColor: '#ffffff' }}>
                  <CardHeader className="py-4 sm:py-6">
                    <Users className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4" style={{ color: '#2563eb' }} />
                    <CardTitle className="text-lg sm:text-xl font-normal" style={{ color: '#0f172a' }}>Startups</CardTitle>
                    <CardDescription className="text-sm sm:text-base font-normal" style={{ color: '#334155' }}>Early stage companies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-normal" style={{ color: '#0f172a' }}>43 customers</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* REPORTING TAB */}
          {activeTab === 'reporting' && (
            <div>
              <h2 className="text-2xl font-normal mb-6" style={{ color: '#0f172a' }}>Customer Reporting</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                  <CardHeader>
                    <CardTitle className="font-normal" style={{ color: '#0f172a' }}>📈 Customer Growth</CardTitle>
                    <CardDescription className="font-normal" style={{ color: '#334155' }}>Monthly new customers</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center">
                      <p className="text-gray-500 font-normal">Chart visualization coming soon</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                  <CardHeader>
                    <CardTitle className="font-normal" style={{ color: '#0f172a' }}>💰 Revenue by Segment</CardTitle>
                    <CardDescription className="font-normal" style={{ color: '#334155' }}>Customer value analysis</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center">
                      <p className="text-gray-500 font-normal">Chart visualization coming soon</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}