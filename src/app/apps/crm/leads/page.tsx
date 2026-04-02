'use client';

import { useCompany } from '@/lib/company-context';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, Plus, Search, Filter, BarChart3, Users, TrendingUp, Calendar, Phone, Mail, MessageSquare, Settings } from 'lucide-react';

interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  source: string;
  status: string;
  value: number;
  assignedTo: string;
  createdAt: string;
}

export default function CRMLeads() {
  const { activeCompany } = useCompany();
  const [activeTab, setActiveTab] = useState('overview');
  const [leads] = useState<Lead[]>([
    {
      id: 1,
      name: "John Doe",
      company: "Tech Corp",
      email: "john@techcorp.com",
      phone: "+628123456789",
      source: "Website",
      status: "New",
      value: 50000000,
      assignedTo: "Sales Team",
      createdAt: "2026-03-15"
    },
    {
      id: 2,
      name: "Jane Smith",
      company: "Innovate Ltd",
      email: "jane@innovate.com",
      phone: "+628129876543",
      source: "Referral",
      status: "Qualified",
      value: 75000000,
      assignedTo: "Marketing Team",
      createdAt: "2026-03-16"
    }
  ]);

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
                  className={`border-b-2 py-3 px-4 text-sm font-medium transition-colors flex-shrink-0 ${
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
                  className={`border-b-2 py-3 px-4 text-sm font-medium transition-colors flex-shrink-0 ${
                    activeTab === 'list' 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  style={{ color: activeTab === 'list' ? '#2563eb' : '#64748b' }}
                >
                  Leads List
                </button>
                <button 
                  onClick={() => setActiveTab('pipeline')}
                  className={`border-b-2 py-3 px-4 text-sm font-medium transition-colors flex-shrink-0 ${
                    activeTab === 'pipeline' 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  style={{ color: activeTab === 'pipeline' ? '#2563eb' : '#64748b' }}
                >
                  Pipeline
                </button>
                <button 
                  onClick={() => setActiveTab('configuration')}
                  className={`border-b-2 py-3 px-4 text-sm font-medium transition-colors flex-shrink-0 ${
                    activeTab === 'configuration' 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  style={{ color: activeTab === 'configuration' ? '#2563eb' : '#64748b' }}
                >
                  Configuration
                </button>
              </nav>
            </div>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div>
              <h2 style={{ color: '#0f172a', fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Leads Overview</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 mb-6">
                <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                  <CardContent className="py-4">
                    <p style={{ color: '#334155', fontSize: '0.875rem', fontWeight: '500' }}>Total Leads</p>
                    <p style={{ color: '#0f172a', fontSize: '1.875rem', fontWeight: '600' }}>24</p>
                    <p style={{ color: '#334155', fontSize: '0.75rem', fontWeight: '500' }}>This month</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                  <CardContent className="py-4">
                    <p style={{ color: '#334155', fontSize: '0.875rem', fontWeight: '500' }}>New Leads</p>
                    <p style={{ color: '#0f172a', fontSize: '1.875rem', fontWeight: '600' }}>8</p>
                    <p style={{ color: '#334155', fontSize: '0.75rem', fontWeight: '500' }}>This week</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                  <CardContent className="py-4">
                    <p style={{ color: '#334155', fontSize: '0.875rem', fontWeight: '500' }}>Qualified</p>
                    <p style={{ color: '#0f172a', fontSize: '1.875rem', fontWeight: '600' }}>12</p>
                    <p style={{ color: '#334155', fontSize: '0.75rem', fontWeight: '500' }}>Ready to convert</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                  <CardContent className="py-4">
                    <p style={{ color: '#334155', fontSize: '0.875rem', fontWeight: '500' }}>Conversion Rate</p>
                    <p style={{ color: '#0f172a', fontSize: '1.875rem', fontWeight: '600' }}>35%</p>
                    <p style={{ color: '#334155', fontSize: '0.75rem', fontWeight: '500' }}>Last 30 days</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <CardTitle style={{ color: '#0f172a', fontWeight: '600' }}>📊 Recent Leads</CardTitle>
                  <CardDescription style={{ color: '#334155', fontWeight: '500' }}>Latest leads added to your pipeline</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leads.map((lead) => (
                      <div key={lead.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-slate-50">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="h-5 w-5" style={{ color: '#2563eb' }} />
                          </div>
                          <div>
                            <p style={{ color: '#0f172a', fontWeight: '600' }}>{lead.name}</p>
                            <p style={{ color: '#334155', fontWeight: '500' }}>{lead.company}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p style={{ color: '#0f172a', fontWeight: '600' }}>Rp {(lead.value / 1000000).toFixed(1)}M</p>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                            lead.status === 'New' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {lead.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* LEADS LIST TAB */}
          {activeTab === 'list' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 style={{ color: '#0f172a', fontSize: '1.5rem', fontWeight: '600' }}>Leads List</h2>
                <button 
                  onClick={() => alert('New Lead form coming soon!')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  style={{ fontWeight: '500' }}
                >
                  <Plus className="h-5 w-5" />
                  New Lead
                </button>
              </div>
              
              {/* Filters */}
              <Card className="shadow-sm bg-white mb-6" style={{ backgroundColor: '#ffffff' }}>
                <CardContent className="py-4">
                  <div className="flex flex-wrap gap-4 items-end">
                    <div className="flex-1 min-w-[200px]">
                      <label className="block text-sm mb-2" style={{ color: '#0f172a', fontWeight: '500' }}>
                        <Search className="inline h-4 w-4 mr-1" />
                        Search
                      </label>
                      <input
                        type="text"
                        placeholder="Search by name or company..."
                        className="w-full border-2 border-gray-300 rounded-md px-3 py-2"
                        style={{ color: '#0f172a' }}
                      />
                    </div>
                    
                    <div className="min-w-[150px]">
                      <label className="block text-sm mb-2" style={{ color: '#0f172a', fontWeight: '500' }}>
                        <Filter className="inline h-4 w-4 mr-1" />
                        Status
                      </label>
                      <select
                        className="border-2 border-gray-300 rounded-md px-3 py-2 min-w-[150px]"
                        style={{ color: '#0f172a' }}
                      >
                        <option>All Status</option>
                        <option>New</option>
                        <option>Qualified</option>
                        <option>Converted</option>
                      </select>
                    </div>

                    <div className="min-w-[150px]">
                      <label className="block text-sm mb-2" style={{ color: '#0f172a', fontWeight: '500' }}>
                        <Filter className="inline h-4 w-4 mr-1" />
                        Source
                      </label>
                      <select
                        className="border-2 border-gray-300 rounded-md px-3 py-2 min-w-[150px]"
                        style={{ color: '#0f172a' }}
                      >
                        <option>All Sources</option>
                        <option>Website</option>
                        <option>Referral</option>
                        <option>Social Media</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Leads Table */}
              <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <CardTitle style={{ color: '#0f172a', fontWeight: '600' }}>📋 All Leads</CardTitle>
                  <CardDescription style={{ color: '#334155', fontWeight: '500' }}>Complete list of your sales leads</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 text-sm" style={{ color: '#0f172a', fontWeight: '600' }}>Name</th>
                          <th className="text-left py-3 px-4 text-sm" style={{ color: '#0f172a', fontWeight: '600' }}>Company</th>
                          <th className="text-left py-3 px-4 text-sm" style={{ color: '#0f172a', fontWeight: '600' }}>Email</th>
                          <th className="text-left py-3 px-4 text-sm" style={{ color: '#0f172a', fontWeight: '600' }}>Phone</th>
                          <th className="text-left py-3 px-4 text-sm" style={{ color: '#0f172a', fontWeight: '600' }}>Source</th>
                          <th className="text-left py-3 px-4 text-sm" style={{ color: '#0f172a', fontWeight: '600' }}>Status</th>
                          <th className="text-left py-3 px-4 text-sm" style={{ color: '#0f172a', fontWeight: '600' }}>Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leads.map((lead) => (
                          <tr key={lead.id} className="border-b border-gray-100 hover:bg-slate-50 cursor-pointer">
                            <td className="py-3 px-4" style={{ color: '#0f172a', fontWeight: '600' }}>{lead.name}</td>
                            <td className="py-3 px-4" style={{ color: '#334155', fontWeight: '500' }}>{lead.company}</td>
                            <td className="py-3 px-4" style={{ color: '#334155', fontWeight: '500' }}>{lead.email}</td>
                            <td className="py-3 px-4" style={{ color: '#334155', fontWeight: '500' }}>{lead.phone}</td>
                            <td className="py-3 px-4" style={{ color: '#334155', fontWeight: '500' }}>{lead.source}</td>
                            <td className="py-3 px-4">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                                lead.status === 'New' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'
                              }`}>
                                {lead.status}
                              </span>
                            </td>
                            <td className="py-3 px-4" style={{ color: '#0f172a', fontWeight: '600' }}>Rp {(lead.value / 1000000).toFixed(1)}M</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* PIPELINE TAB */}
          {activeTab === 'pipeline' && (
            <div>
              <h2 style={{ color: '#0f172a', fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Sales Pipeline</h2>
              <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <CardTitle style={{ color: '#0f172a', fontWeight: '600' }}>📈 Visual Pipeline</CardTitle>
                  <CardDescription style={{ color: '#334155', fontWeight: '500' }}>Track your leads through the sales funnel</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-start p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <TrendingUp className="h-8 w-8" style={{ color: '#f97316' }} />
                      </div>
                      <h3 style={{ color: '#0f172a', fontWeight: '600', fontSize: '1.125rem' }}>New</h3>
                      <p style={{ color: '#334155', fontWeight: '500' }}>8 leads</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Phone className="h-8 w-8" style={{ color: '#3b82f6' }} />
                      </div>
                      <h3 style={{ color: '#0f172a', fontWeight: '600', fontSize: '1.125rem' }}>Contacted</h3>
                      <p style={{ color: '#334155', fontWeight: '500' }}>6 leads</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Calendar className="h-8 w-8" style={{ color: '#8b5cf6' }} />
                      </div>
                      <h3 style={{ color: '#0f172a', fontWeight: '600', fontSize: '1.125rem' }}>Meeting</h3>
                      <p style={{ color: '#334155', fontWeight: '500' }}>4 leads</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <BarChart3 className="h-8 w-8" style={{ color: '#10b981' }} />
                      </div>
                      <h3 style={{ color: '#0f172a', fontWeight: '600', fontSize: '1.125rem' }}>Proposal</h3>
                      <p style={{ color: '#334155', fontWeight: '500' }}>3 leads</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Users className="h-8 w-8" style={{ color: '#059669' }} />
                      </div>
                      <h3 style={{ color: '#0f172a', fontWeight: '600', fontSize: '1.125rem' }}>Won</h3>
                      <p style={{ color: '#334155', fontWeight: '500' }}>2 leads</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* CONFIGURATION TAB */}
          {activeTab === 'configuration' && (
            <div>
              <h2 style={{ color: '#0f172a', fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Leads Configuration</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <Card className="shadow-sm bg-white cursor-pointer hover:shadow-lg transition-shadow" style={{ backgroundColor: '#ffffff' }}>
                  <CardHeader className="py-4 sm:py-6">
                    <Filter className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4" style={{ color: '#2563eb' }} />
                    <CardTitle style={{ color: '#0f172a', fontSize: '1.25rem', fontWeight: '600' }}>Lead Sources</CardTitle>
                    <CardDescription style={{ color: '#334155', fontSize: '1rem', fontWeight: '500' }}>Manage lead sources</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="shadow-sm bg-white cursor-pointer hover:shadow-lg transition-shadow" style={{ backgroundColor: '#ffffff' }}>
                  <CardHeader className="py-4 sm:py-6">
                    <Users className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4" style={{ color: '#2563eb' }} />
                    <CardTitle style={{ color: '#0f172a', fontSize: '1.25rem', fontWeight: '600' }}>Lead Stages</CardTitle>
                    <CardDescription style={{ color: '#334155', fontSize: '1rem', fontWeight: '500' }}>Configure pipeline stages</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="shadow-sm bg-white cursor-pointer hover:shadow-lg transition-shadow" style={{ backgroundColor: '#ffffff' }}>
                  <CardHeader className="py-4 sm:py-6">
                    <Settings className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4" style={{ color: '#2563eb' }} />
                    <CardTitle style={{ color: '#0f172a', fontSize: '1.25rem', fontWeight: '600' }}>Scoring Rules</CardTitle>
                    <CardDescription style={{ color: '#334155', fontSize: '1rem', fontWeight: '500' }}>Lead scoring configuration</CardDescription>
                  </CardHeader>
                </Card>
              </div>
              <p style={{ color: '#334155', fontWeight: '500', marginTop: '1.5rem' }}>Configuration module coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}