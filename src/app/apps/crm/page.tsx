'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, Calendar, Mail, BarChart3, Plus, Home } from 'lucide-react';

export default function CRMApp() {
  const [activeTab, setActiveTab] = useState('pipeline');

  // Sample data
  const leads = [
    { id: 'LEAD-001', name: 'PT Teknologi Maju', contact: 'Budi Santoso', value: 50000000, stage: 'New', probability: 20 },
    { id: 'LEAD-002', name: 'CV Solusi Digital', contact: 'Siti Nurhaliza', value: 75000000, stage: 'Qualified', probability: 50 },
    { id: 'LEAD-003', name: 'UD Mitra Sejahtera', contact: 'Ahmad Wijaya', value: 30000000, stage: 'Proposal', probability: 70 },
    { id: 'LEAD-004', name: 'PT Inovasi Prima', contact: 'Dewi Lestari', value: 100000000, stage: 'Negotiation', probability: 85 },
  ];

  const opportunities = [
    { id: 'OPP-001', customer: 'PT Batari Energy', value: 150000000, closeDate: '2026-03-25', stage: 'Proposal', probability: 60 },
    { id: 'OPP-002', customer: 'CV Mitra Sejahtera', value: 85000000, closeDate: '2026-03-30', stage: 'Negotiation', probability: 80 },
  ];

  const getStageColor = (stage: string) => {
    switch(stage) {
      case 'New': return 'bg-blue-100 text-blue-800';
      case 'Qualified': return 'bg-green-100 text-green-800';
      case 'Proposal': return 'bg-yellow-100 text-yellow-800';
      case 'Negotiation': return 'bg-orange-100 text-orange-800';
      case 'Won': return 'bg-green-100 text-green-800';
      case 'Lost': return 'bg-red-100 text-red-800';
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
                  <button 
                    onClick={() => setActiveTab('pipeline')}
                    className={`border-b-2 py-3 px-4 text-sm font-bold transition-colors flex-shrink-0 ${
                      activeTab === 'pipeline' 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    style={{ color: activeTab === 'pipeline' ? '#2563eb' : '#64748b' }}
                  >
                    Pipeline
                  </button>
                  <Link href="/apps/crm/leads" className={`border-b-2 py-3 px-4 text-sm font-bold transition-colors flex-shrink-0 ${
                      activeTab === 'leads' 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    style={{ color: activeTab === 'leads' ? '#2563eb' : '#64748b' }}
                  >
                    Leads
                  </Link>
                  <Link href="/apps/crm/customers" className={`border-b-2 py-3 px-4 text-sm font-bold transition-colors flex-shrink-0 ${
                      activeTab === 'customers' 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    style={{ color: activeTab === 'customers' ? '#2563eb' : '#64748b' }}
                  >
                    Customers
                  </Link>
                  <button 
                    onClick={() => setActiveTab('opportunities')}
                    className={`border-b-2 py-3 px-4 text-sm font-bold transition-colors flex-shrink-0 ${
                      activeTab === 'opportunities' 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    style={{ color: activeTab === 'opportunities' ? '#2563eb' : '#64748b' }}
                  >
                    Opportunities
                  </button>
                  <button 
                    onClick={() => setActiveTab('meetings')}
                    className={`border-b-2 py-3 px-4 text-sm font-bold transition-colors flex-shrink-0 ${
                      activeTab === 'meetings' 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    style={{ color: activeTab === 'meetings' ? '#2563eb' : '#64748b' }}
                  >
                    Meetings
                  </button>
                  <button 
                    onClick={() => setActiveTab('activities')}
                    className={`border-b-2 py-3 px-4 text-sm font-bold transition-colors flex-shrink-0 ${
                      activeTab === 'activities' 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    style={{ color: activeTab === 'activities' ? '#2563eb' : '#64748b' }}
                  >
                    Activities
                  </button>
                </nav>
              </div>
            </div>

            {/* PIPELINE TAB */}
            {activeTab === 'pipeline' && (
              <div>
                <h2 className="text-2xl font-extrabold mb-6" style={{ color: '#0f172a' }}>Sales Pipeline</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-sm text-slate-900 bg-blue-50 p-2 rounded">New</h4>
                    {leads.filter(l => l.stage === 'New').map(lead => (
                      <Card key={lead.id} className="border border-gray-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-3">
                          <p className="font-bold text-slate-900 text-sm">{lead.name}</p>
                          <p className="text-xs text-slate-700">Rp {lead.value.toLocaleString('id-ID')}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-sm text-slate-900 bg-green-50 p-2 rounded">Qualified</h4>
                    {leads.filter(l => l.stage === 'Qualified').map(lead => (
                      <Card key={lead.id} className="border border-gray-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-3">
                          <p className="font-bold text-slate-900 text-sm">{lead.name}</p>
                          <p className="text-xs text-slate-700">Rp {lead.value.toLocaleString('id-ID')}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-sm text-slate-900 bg-yellow-50 p-2 rounded">Proposal</h4>
                    {leads.filter(l => l.stage === 'Proposal').map(lead => (
                      <Card key={lead.id} className="border border-gray-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-3">
                          <p className="font-bold text-slate-900 text-sm">{lead.name}</p>
                          <p className="text-xs text-slate-700">Rp {lead.value.toLocaleString('id-ID')}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-sm text-slate-900 bg-orange-50 p-2 rounded">Negotiation</h4>
                    {leads.filter(l => l.stage === 'Negotiation').map(lead => (
                      <Card key={lead.id} className="border border-gray-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-3">
                          <p className="font-bold text-slate-900 text-sm">{lead.name}</p>
                          <p className="text-xs text-slate-700">Rp {lead.value.toLocaleString('id-ID')}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* LEADS TAB */}
            {activeTab === 'leads' && (
              <div>
                <h2 className="text-2xl font-extrabold mb-6" style={{ color: '#0f172a' }}>Leads</h2>
                <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                  <CardHeader>
                    <CardTitle className="text-slate-900 font-extrabold">🎯 Leads Pipeline</CardTitle>
                    <CardDescription className="text-slate-700 font-bold">{leads.length} leads</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b-2 border-gray-300">
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Lead</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Contact</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Value</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Stage</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Probability</th>
                          </tr>
                        </thead>
                        <tbody>
                          {leads.map((lead, index) => (
                            <tr key={index} className="border-b border-gray-200 hover:bg-blue-50 cursor-pointer">
                              <td className="py-3 px-4 text-sm font-bold text-slate-900">{lead.name}</td>
                              <td className="py-3 px-4 text-sm font-bold text-slate-700">{lead.contact}</td>
                              <td className="py-3 px-4 text-sm font-extrabold text-slate-900">Rp {lead.value.toLocaleString('id-ID')}</td>
                              <td className="py-3 px-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold ${getStageColor(lead.stage)}`}>
                                  {lead.stage}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-sm font-bold text-slate-700">{lead.probability}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* OPPORTUNITIES TAB */}
            {activeTab === 'opportunities' && (
              <div>
                <h2 className="text-2xl font-extrabold mb-6" style={{ color: '#0f172a' }}>Opportunities</h2>
                <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                  <CardHeader>
                    <CardTitle className="text-slate-900 font-extrabold">💼 Opportunities</CardTitle>
                    <CardDescription className="text-slate-700 font-bold">{opportunities.length} opportunities</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b-2 border-gray-300">
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Opportunity</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Customer</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Value</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Close Date</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Stage</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Probability</th>
                          </tr>
                        </thead>
                        <tbody>
                          {opportunities.map((opp, index) => (
                            <tr key={index} className="border-b border-gray-200 hover:bg-blue-50 cursor-pointer">
                              <td className="py-3 px-4 text-sm font-bold text-slate-900">{opp.id}</td>
                              <td className="py-3 px-4 text-sm font-bold text-slate-900">{opp.customer}</td>
                              <td className="py-3 px-4 text-sm font-extrabold text-slate-900">Rp {opp.value.toLocaleString('id-ID')}</td>
                              <td className="py-3 px-4 text-sm font-bold text-slate-700">{opp.closeDate}</td>
                              <td className="py-3 px-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold ${getStageColor(opp.stage)}`}>
                                  {opp.stage}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-sm font-bold text-slate-700">{opp.probability}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* MEETINGS TAB */}
            {activeTab === 'meetings' && (
              <div>
                <h2 className="text-2xl font-extrabold mb-6" style={{ color: '#0f172a' }}>Meetings & Calls</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-extrabold" style={{ color: '#0f172a' }}>Today</CardTitle>
                      <Calendar className="h-5 w-5" style={{ color: '#2563eb' }} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>3</div>
                      <p className="text-xs font-bold" style={{ color: '#334155' }}>Meetings scheduled</p>
                    </CardContent>
                  </Card>
                  <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-extrabold" style={{ color: '#0f172a' }}>This Week</CardTitle>
                      <Calendar className="h-5 w-5" style={{ color: '#2563eb' }} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>12</div>
                      <p className="text-xs font-bold" style={{ color: '#334155' }}>Total meetings</p>
                    </CardContent>
                  </Card>
                  <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-extrabold" style={{ color: '#0f172a' }}>Pending</CardTitle>
                      <Mail className="h-5 w-5" style={{ color: '#2563eb' }} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>5</div>
                      <p className="text-xs font-bold" style={{ color: '#334155' }}>Awaiting confirmation</p>
                    </CardContent>
                  </Card>
                </div>
                <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                  <CardHeader>
                    <CardTitle className="text-slate-900 font-extrabold">📅 Upcoming Meetings</CardTitle>
                    <CardDescription className="text-slate-700 font-bold">Scheduled meetings and calls</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b-2 border-gray-300">
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Date</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Customer</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Type</th>
                            <th className="text-left py-3 px-4 text-sm font-extrabold text-slate-900">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-200 hover:bg-blue-50 cursor-pointer">
                            <td className="py-3 px-4 text-sm font-bold text-slate-900">2026-03-18 10:00</td>
                            <td className="py-3 px-4 text-sm font-bold text-slate-900">PT Batari Energy</td>
                            <td className="py-3 px-4 text-sm font-bold text-slate-700">Meeting</td>
                            <td className="py-3 px-4">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-green-100 text-green-800">Confirmed</span>
                            </td>
                          </tr>
                          <tr className="border-b border-gray-200 hover:bg-blue-50 cursor-pointer">
                            <td className="py-3 px-4 text-sm font-bold text-slate-900">2026-03-18 14:00</td>
                            <td className="py-3 px-4 text-sm font-bold text-slate-900">CV Mitra Sejahtera</td>
                            <td className="py-3 px-4 text-sm font-bold text-slate-700">Call</td>
                            <td className="py-3 px-4">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-yellow-100 text-yellow-800">Pending</span>
                            </td>
                          </tr>
                          <tr className="border-b border-gray-200 hover:bg-blue-50 cursor-pointer">
                            <td className="py-3 px-4 text-sm font-bold text-slate-900">2026-03-19 09:00</td>
                            <td className="py-3 px-4 text-sm font-bold text-slate-900">PT Industri Jaya</td>
                            <td className="py-3 px-4 text-sm font-bold text-slate-700">Meeting</td>
                            <td className="py-3 px-4">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-green-100 text-green-800">Confirmed</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* ACTIVITIES TAB */}
            {activeTab === 'activities' && (
              <div>
                <h2 className="text-2xl font-extrabold mb-6" style={{ color: '#0f172a' }}>Activities</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-extrabold" style={{ color: '#0f172a' }}>Emails</CardTitle>
                      <Mail className="h-5 w-5" style={{ color: '#2563eb' }} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>45</div>
                      <p className="text-xs font-bold" style={{ color: '#334155' }}>This week</p>
                    </CardContent>
                  </Card>
                  <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-extrabold" style={{ color: '#0f172a' }}>Calls</CardTitle>
                      <Users className="h-5 w-5" style={{ color: '#2563eb' }} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>23</div>
                      <p className="text-xs font-bold" style={{ color: '#334155' }}>This week</p>
                    </CardContent>
                  </Card>
                  <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-extrabold" style={{ color: '#0f172a' }}>Meetings</CardTitle>
                      <Calendar className="h-5 w-5" style={{ color: '#2563eb' }} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>12</div>
                      <p className="text-xs font-bold" style={{ color: '#334155' }}>This week</p>
                    </CardContent>
                  </Card>
                  <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-extrabold" style={{ color: '#0f172a' }}>Tasks</CardTitle>
                      <BarChart3 className="h-5 w-5" style={{ color: '#2563eb' }} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>8</div>
                      <p className="text-xs font-bold" style={{ color: '#334155' }}>Pending</p>
                    </CardContent>
                  </Card>
                </div>
                <Card className="border-2 border-gray-300 shadow-md bg-white" style={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}>
                  <CardHeader>
                    <CardTitle className="text-slate-900 font-extrabold">📋 Recent Activities</CardTitle>
                    <CardDescription className="text-slate-700 font-bold">Latest customer interactions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4 py-3 border-b">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <Mail className="h-5 w-5" style={{ color: '#2563eb' }} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-900">Email sent to PT Batari Energy</p>
                          <p className="text-xs text-slate-700 mt-1">Quotation #QT-2026-001 follow-up</p>
                          <p className="text-xs text-slate-500 mt-1">2 hours ago</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 py-3 border-b">
                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                          <Users className="h-5 w-5" style={{ color: '#16a34a' }} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-900">Call with CV Mitra Sejahtera</p>
                          <p className="text-xs text-slate-700 mt-1">Discussed pricing for bulk order</p>
                          <p className="text-xs text-slate-500 mt-1">5 hours ago</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 py-3 border-b">
                        <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                          <Calendar className="h-5 w-5" style={{ color: '#9333ea' }} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-900">Meeting with PT Industri Jaya</p>
                          <p className="text-xs text-slate-700 mt-1">Product demonstration scheduled</p>
                          <p className="text-xs text-slate-500 mt-1">Yesterday</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
    </div>
  );
}
