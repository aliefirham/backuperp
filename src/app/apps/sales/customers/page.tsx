'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCompany } from '@/lib/company-context';
import { Plus, Search, Filter, Edit, Trash2, Mail, Phone, MapPin, Building } from 'lucide-react';

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  mobile: string;
  website: string;
  address: string;
  street: string;
  street2: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  npwp: string;
  tax_id: string;
  vat: string;
  customer_rank: number;
  is_company: boolean;
  active: boolean;
  created_at: string;
}

export default function CustomersPage() {
  const { activeCompany } = useCompany();
  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/customers?company=${activeCompany}`);
        const result = await response.json();
        
        if (result.success) {
          setCustomers(result.data.customers);
        }
      } catch (error) {
        console.error('Error fetching customers:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, [activeCompany]);

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-normal" style={{ color: '#0f172a' }}>👥 Customers</h2>
          <Link 
            href="/apps/sales/customers/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-normal"
          >
            <Plus className="h-5 w-5" />
            Add Customer
          </Link>
        </div>

        {/* Search & Filter */}
        <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
          <CardHeader>
            <CardTitle className="font-normal" style={{ color: '#0f172a' }}>Search Customers</CardTitle>
            <CardDescription className="font-normal" style={{ color: '#334155' }}>Find customers by name, email, phone, or city</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                  <Search className="inline h-4 w-4 mr-1" />
                  Search
                </label>
                <input
                  type="text"
                  placeholder="Search by name, email, phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                  style={{ color: '#0f172a' }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customers List */}
        <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
          <CardHeader>
            <CardTitle className="font-normal" style={{ color: '#0f172a' }}>Customer List</CardTitle>
            <CardDescription className="font-normal" style={{ color: '#334155' }}>
              {loading ? 'Loading...' : `${filteredCustomers.length} customers found`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl font-normal mb-2" style={{ color: '#0f172a' }}>No Customers Found</p>
                <p className="font-normal" style={{ color: '#334155' }}>Add your first customer to get started</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCustomers.map((customer) => (
                  <Card key={customer.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center">
                            <Building className="h-6 w-6" style={{ color: '#2563eb' }} />
                          </div>
                          <div>
                            <h3 className="font-normal" style={{ color: '#0f172a' }}>{customer.name}</h3>
                            {customer.is_company && (
                              <span className="text-xs font-normal px-2 py-0.5 bg-blue-50 rounded" style={{ color: '#2563eb' }}>Company</span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Link href={`/apps/sales/customers/edit/${customer.id}`} className="p-1 hover:bg-slate-100 rounded transition-colors">
                            <Edit className="h-4 w-4" style={{ color: '#2563eb' }} />
                          </Link>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        {customer.email && (
                          <div className="flex items-center gap-2 text-sm font-normal" style={{ color: '#334155' }}>
                            <Mail className="h-4 w-4" style={{ color: '#64748b' }} />
                            {customer.email}
                          </div>
                        )}
                        {customer.phone && (
                          <div className="flex items-center gap-2 text-sm font-normal" style={{ color: '#334155' }}>
                            <Phone className="h-4 w-4" style={{ color: '#64748b' }} />
                            {customer.phone}
                          </div>
                        )}
                        {(customer.city || customer.address) && (
                          <div className="flex items-center gap-2 text-sm font-normal" style={{ color: '#334155' }}>
                            <MapPin className="h-4 w-4" style={{ color: '#64748b' }} />
                            {customer.city && <span>{customer.city}</span>}
                            {customer.address && <span>{customer.address}</span>}
                          </div>
                        )}
                        {customer.npwp && (
                          <div className="text-sm font-normal" style={{ color: '#334155' }}>
                            NPWP: {customer.npwp}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
