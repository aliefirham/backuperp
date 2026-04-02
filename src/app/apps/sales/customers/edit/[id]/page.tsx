'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCompany } from '@/lib/company-context';
import { Home, Save, X } from 'lucide-react';

interface CustomerFormData {
  name: string;
  company_type: 'person' | 'company';
  street: string;
  city: string;
  country_id: string;
  phone: string;
  email: string;
  website: string;
  user_id: string;
  property_payment_term_id: string;
  vat: string;
  customer_rank: number;
  industry: string;
}

export default function EditCustomerPage() {
  const router = useRouter();
  const params = useParams();
  const { activeCompany } = useCompany();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    company_type: 'company',
    street: '',
    city: '',
    country_id: 'ID',
    phone: '',
    email: '',
    website: '',
    user_id: '',
    property_payment_term_id: '',
    vat: '',
    customer_rank: 0,
    industry: '',
  });

  useEffect(() => {
    const fetchCustomer = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/customers/${params.id}?company=${activeCompany}`);
        const result = await response.json();
        
        if (result.success) {
          const customer = result.data;
          setFormData({
            name: customer.name || '',
            company_type: customer.is_company ? 'company' : 'person',
            street: customer.street || '',
            city: customer.city || '',
            country_id: customer.country || 'ID',
            phone: customer.phone || '',
            email: customer.email || '',
            website: customer.website || '',
            user_id: '',
            property_payment_term_id: '',
            vat: customer.vat || '',
            customer_rank: customer.customer_rank || 0,
            industry: '',
          });
        } else {
          setError('Failed to load customer');
        }
      } catch (err) {
        console.error('Error fetching customer:', err);
        setError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchCustomer();
    }
  }, [params.id, activeCompany]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const response = await fetch(`/api/customers/${params.id}?company=${activeCompany}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          is_company: formData.company_type === 'company',
        }),
      });

      const result = await response.json();

      if (result.success) {
        router.push('/apps/sales/customers');
      } else {
        setError(result.error || 'Failed to update customer');
      }
    } catch (err) {
      console.error('Error updating customer:', err);
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f1f5f9' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="font-normal" style={{ color: '#334155' }}>Loading customer...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Top Bar */}
      <div className="bg-white border-b-2 border-gray-300 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => router.back()} className="p-2 hover:bg-slate-100 rounded-full transition-colors inline-flex items-center gap-2">
                <X className="h-5 w-5" style={{ color: '#0f172a' }} />
                <span className="text-sm font-normal" style={{ color: '#0f172a' }}>Cancel</span>
              </button>
              <div>
                <h1 className="text-3xl font-normal" style={{ color: '#0f172a' }}>✏️ Edit Customer</h1>
                <p className="text-sm font-normal" style={{ color: '#334155' }}>Update customer information</p>
              </div>
            </div>
            <button 
              onClick={handleSubmit}
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-normal disabled:opacity-50"
            >
              <Save className="h-5 w-5" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          {error && (
            <Card className="mb-6 border-red-200 bg-red-50">
              <CardContent className="py-4">
                <p className="text-red-800 font-normal">{error}</p>
              </CardContent>
            </Card>
          )}

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Basic Information */}
              <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <CardTitle className="font-normal" style={{ color: '#0f172a' }}>Basic Information</CardTitle>
                  <CardDescription className="font-normal" style={{ color: '#334155' }}>Customer name and type</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                      style={{ color: '#0f172a' }}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Type
                    </label>
                    <select 
                      name="company_type"
                      value={formData.company_type}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                      style={{ color: '#0f172a' }}
                    >
                      <option value="company">Company</option>
                      <option value="person">Individual</option>
                    </select>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <CardTitle className="font-normal" style={{ color: '#0f172a' }}>Contact Information</CardTitle>
                  <CardDescription className="font-normal" style={{ color: '#334155' }}>Email, phone, and website</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                      style={{ color: '#0f172a' }}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                      style={{ color: '#0f172a' }}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Website
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                      style={{ color: '#0f172a' }}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Address */}
              <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <CardTitle className="font-normal" style={{ color: '#0f172a' }}>Address</CardTitle>
                  <CardDescription className="font-normal" style={{ color: '#334155' }}>Customer address</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                      style={{ color: '#0f172a' }}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                        style={{ color: '#0f172a' }}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                        Country
                      </label>
                      <input
                        type="text"
                        name="country_id"
                        value={formData.country_id}
                        onChange={handleInputChange}
                        className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500" 
                        style={{ color: '#0f172a' }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
