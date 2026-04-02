'use client';

import { useState } from 'react';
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

export default function NewCustomer() {
  const { activeCompany } = useCompany();
  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    company_type: 'company',
    street: '',
    city: '',
    country_id: 'ID', // Indonesia default
    phone: '',
    email: '',
    website: '',
    user_id: '',
    property_payment_term_id: '',
    vat: '',
    customer_rank: 0,
    industry: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          company: activeCompany
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Redirect to customers list
        window.location.href = '/apps/sales/customers';
      } else {
        setError(result.error || 'Failed to create customer');
      }
    } catch (err) {
      console.error('Error creating customer:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Top Bar */}

      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
            <CardHeader>
              <CardTitle className="font-normal" style={{ color: '#0f172a' }}>Customer Information</CardTitle>
              <CardDescription className="font-normal" style={{ color: '#334155' }}>
                Fill in the customer details below
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-red-700 font-normal">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Customer Type */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Customer Type
                    </label>
                    <div className="flex space-x-4">
                      <label className="inline-flex items-center">
                        <input
                          type="radio"
                          name="company_type"
                          value="company"
                          checked={formData.company_type === 'company'}
                          onChange={handleInputChange}
                          className="mr-2"
                        />
                        <span className="font-normal" style={{ color: '#334155' }}>Company</span>
                      </label>
                      <label className="inline-flex items-center">
                        <input
                          type="radio"
                          name="company_type"
                          value="person"
                          checked={formData.company_type === 'person'}
                          onChange={handleInputChange}
                          className="mr-2"
                        />
                        <span className="font-normal" style={{ color: '#334155' }}>Individual</span>
                      </label>
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500"
                      style={{ color: '#0f172a' }}
                      placeholder="Enter customer name"
                    />
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Industry
                    </label>
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500"
                      style={{ color: '#0f172a' }}
                    >
                      <option value="">Select industry</option>
                      <option value="energy">Energy & Utilities</option>
                      <option value="manufacturing">Manufacturing</option>
                      <option value="construction">Construction</option>
                      <option value="technology">Technology</option>
                      <option value="retail">Retail</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="education">Education</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Address */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Address
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500"
                      style={{ color: '#0f172a' }}
                      placeholder="Street address"
                    />
                  </div>

                  {/* City */}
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
                      placeholder="City"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Country
                    </label>
                    <select
                      name="country_id"
                      value={formData.country_id}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500"
                      style={{ color: '#0f172a' }}
                    >
                      <option value="ID">Indonesia</option>
                      <option value="SG">Singapore</option>
                      <option value="MY">Malaysia</option>
                      <option value="TH">Thailand</option>
                      <option value="VN">Vietnam</option>
                      <option value="PH">Philippines</option>
                      <option value="US">United States</option>
                      <option value="GB">United Kingdom</option>
                    </select>
                  </div>

                  {/* Contact Information Section */}
                  <div className="md:col-span-2 mt-6 pt-6 border-t border-gray-200">
                    <h3 className="text-lg font-normal mb-4" style={{ color: '#0f172a' }}>Contact Information</h3>
                  </div>

                  {/* Phone */}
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
                      placeholder="Phone number"
                    />
                  </div>

                  {/* Email */}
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
                      placeholder="Email address"
                    />
                  </div>

                  {/* Website */}
                  <div className="md:col-span-2">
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
                      placeholder="https://example.com"
                    />
                  </div>

                  {/* Sales & Accounting Section */}
                  <div className="md:col-span-2 mt-6 pt-6 border-t border-gray-200">
                    <h3 className="text-lg font-normal mb-4" style={{ color: '#0f172a' }}>Sales & Accounting</h3>
                  </div>

                  {/* Salesperson */}
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Salesperson
                    </label>
                    <select
                      name="user_id"
                      value={formData.user_id}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500"
                      style={{ color: '#0f172a' }}
                    >
                      <option value="">Assign salesperson</option>
                      <option value="1">Alief Irham</option>
                      <option value="2">Bany</option>
                      <option value="3">System Admin</option>
                    </select>
                  </div>

                  {/* Payment Terms */}
                  <div>
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Payment Terms
                    </label>
                    <select
                      name="property_payment_term_id"
                      value={formData.property_payment_term_id}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500"
                      style={{ color: '#0f172a' }}
                    >
                      <option value="">Select payment terms</option>
                      <option value="1">Immediate Payment</option>
                      <option value="2">30 Days</option>
                      <option value="3">60 Days</option>
                      <option value="4">90 Days</option>
                    </select>
                  </div>

                  {/* Tax ID */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-normal mb-2" style={{ color: '#0f172a' }}>
                      Tax ID / VAT Number
                    </label>
                    <input
                      type="text"
                      name="vat"
                      value={formData.vat}
                      onChange={handleInputChange}
                      className="w-full border-2 border-gray-300 rounded-md px-3 py-2 font-normal focus:outline-none focus:border-blue-500"
                      style={{ color: '#0f172a' }}
                      placeholder="Tax identification number"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="md:col-span-2 flex justify-end space-x-4 mt-8">
                    <Link
                      href="/apps/crm/customers"
                      className="inline-flex items-center gap-2 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors font-normal"
                    >
                      <X className="h-5 w-5" />
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-normal disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-5 w-5" />
                          Save Customer
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}