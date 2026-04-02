'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, Settings, PieChart, FileText, Wallet, CreditCard, TrendingUp, DollarSign, Building2, ChevronRight } from 'lucide-react';

export default function AccountingConfiguration() {
  const [activeSection, setActiveSection] = useState('all');

  const configItems = [
    {
      category: 'accounts',
      title: 'Chart of Accounts',
      description: 'Manage all account codes and types',
      icon: PieChart,
      link: '/apps/accounting/configuration/chart-of-accounts',
      color: '#2563eb',
    },
    {
      category: 'accounts',
      title: 'Account Types',
      description: 'Define account type categories',
      icon: Building2,
      link: '#',
      color: '#16a34a',
    },
    {
      category: 'tax',
      title: 'Tax Configuration',
      description: 'Setup tax rates and rules',
      icon: CreditCard,
      link: '#',
      color: '#dc2626',
    },
    {
      category: 'tax',
      title: 'Tax Groups',
      description: 'Group tax configurations',
      icon: CreditCard,
      link: '#',
      color: '#dc2626',
    },
    {
      category: 'reports',
      title: 'Report Templates',
      description: 'Customize financial reports',
      icon: FileText,
      link: '/apps/accounting/reports/laba-rugi',
      color: '#059669',
    },
    {
      category: 'reports',
      title: 'Financial Reports',
      description: 'View all financial reports',
      icon: TrendingUp,
      link: '/apps/accounting/reports',
      color: '#059669',
    },
    {
      category: 'settings',
      title: 'Fiscal Year',
      description: 'Manage fiscal year periods',
      icon: Settings,
      link: '#',
      color: '#64748b',
    },
    {
      category: 'settings',
      title: 'Journal Settings',
      description: 'Configure journals',
      icon: Settings,
      link: '#',
      color: '#64748b',
    },
  ];

  const filteredItems = activeSection === 'all' 
    ? configItems 
    : configItems.filter(item => item.category === activeSection);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Header */}

      {/* Navigation */}
      <nav className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex space-x-4 overflow-x-auto whitespace-nowrap py-4">
            <button
              onClick={() => setActiveSection('all')}
              className="border-b-2 py-2 px-4 font-bold flex-shrink-0 transition-colors"
              style={{
                borderBottomColor: activeSection === 'all' ? '#2563eb' : 'transparent',
                backgroundColor: activeSection === 'all' ? '#eff6ff' : 'transparent',
                color: activeSection === 'all' ? '#2563eb' : '#64748b',
              }}
            >
              All Settings
            </button>
            <button
              onClick={() => setActiveSection('accounts')}
              className="border-b-2 py-2 px-4 font-bold flex-shrink-0 transition-colors flex items-center gap-2"
              style={{
                borderBottomColor: activeSection === 'accounts' ? '#2563eb' : 'transparent',
                backgroundColor: activeSection === 'accounts' ? '#eff6ff' : 'transparent',
                color: activeSection === 'accounts' ? '#2563eb' : '#64748b',
              }}
            >
              <Wallet className="h-4 w-4" />
              Accounts
            </button>
            <button
              onClick={() => setActiveSection('tax')}
              className="border-b-2 py-2 px-4 font-bold flex-shrink-0 transition-colors flex items-center gap-2"
              style={{
                borderBottomColor: activeSection === 'tax' ? '#2563eb' : 'transparent',
                backgroundColor: activeSection === 'tax' ? '#eff6ff' : 'transparent',
                color: activeSection === 'tax' ? '#2563eb' : '#64748b',
              }}
            >
              <CreditCard className="h-4 w-4" />
              Tax
            </button>
            <button
              onClick={() => setActiveSection('reports')}
              className="border-b-2 py-2 px-4 font-bold flex-shrink-0 transition-colors flex items-center gap-2"
              style={{
                borderBottomColor: activeSection === 'reports' ? '#2563eb' : 'transparent',
                backgroundColor: activeSection === 'reports' ? '#eff6ff' : 'transparent',
                color: activeSection === 'reports' ? '#2563eb' : '#64748b',
              }}
            >
              <FileText className="h-4 w-4" />
              Reports
            </button>
            <button
              onClick={() => setActiveSection('settings')}
              className="border-b-2 py-2 px-4 font-bold flex-shrink-0 transition-colors flex items-center gap-2"
              style={{
                borderBottomColor: activeSection === 'settings' ? '#2563eb' : 'transparent',
                backgroundColor: activeSection === 'settings' ? '#eff6ff' : 'transparent',
                color: activeSection === 'settings' ? '#2563eb' : '#64748b',
              }}
            >
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-[1920px] mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              className="shadow-sm rounded-lg overflow-hidden transition-shadow hover:shadow-md"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="h-6 w-6" style={{ color: item.color }} />
                  </div>
                  <ChevronRight className="h-5 w-5" style={{ color: '#94a3b8' }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#0f172a' }}>
                  {item.title}
                </h3>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
