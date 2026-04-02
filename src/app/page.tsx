'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCompany } from '@/lib/company-context';
import CompanySwitchModal from '@/components/CompanySwitchModal';
import CompanySwitchButton from '@/components/CompanySwitchButton';
import { 
  ShoppingCart, 
  Package, 
  DollarSign, 
  Truck,
  Users,
  BarChart3,
  Settings,
  FileText,
  CreditCard,
  TrendingUp
} from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  bgColor: string;
  href: string;
  modules: string[];
  metrics: { label: string; value: string };
  isDemo: boolean;
}

export default function Dashboard() {
  const { theme, companyName, companyCode, showSwitchModal, setShowSwitchModal } = useCompany();
  const [showModal, setShowModal] = useState(false);

  const apps: MenuItem[] = [
    {
      id: 'sales',
      name: 'Sales',
      description: 'Quotations, orders, and customers',
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      href: '/apps/sales',
      modules: ['Quotations', 'Orders', 'Products', 'Customers', 'Reports'],
      metrics: { label: 'Open Quotes', value: '12' },
      isDemo: false,
    },
    {
      id: 'inventory',
      name: 'Inventory',
      description: 'Stock management and tracking',
      icon: Package,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      href: '/inventory',
      modules: ['Stock', 'Moves', 'Adjustments', 'Reports'],
      metrics: { label: 'Low Stock', value: '3' },
      isDemo: false,
    },
    {
      id: 'accounting',
      name: 'Accounting',
      description: 'Invoices, payments, and reports',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      href: '/apps/accounting',
      modules: ['Invoices', 'Payments', 'Journals', 'Reports'],
      metrics: { label: 'Pending', value: '8' },
      isDemo: false,
    },
    {
      id: 'purchase',
      name: 'Purchase',
      description: 'Purchase orders and vendors',
      icon: Truck,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      href: '/apps/purchase',
      modules: ['RFQ', 'Orders', 'Vendors', 'Reports'],
      metrics: { label: 'Open RFQ', value: '5' },
      isDemo: true,
    },
    {
      id: 'crm',
      name: 'CRM',
      description: 'Customer relationship management',
      icon: Users,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      href: '/apps/crm',
      modules: ['Pipeline', 'Leads', 'Customers', 'Meetings'],
      metrics: { label: 'Leads', value: '4' },
      isDemo: true,
    },
    {
      id: 'analytics',
      name: 'Analytics',
      description: 'Business intelligence and reports',
      icon: BarChart3,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      href: '/analytics',
      modules: ['Dashboard', 'Reports', 'Forecasts'],
      metrics: { label: 'Reports', value: '15' },
      isDemo: true,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="bg-white border-b-2 border-gray-300 sticky top-0 z-40">
        <div className="w-full px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-3xl">{theme.logoEmoji}</div>
              <div>
                <h1 className="text-3xl font-extrabold" style={{ color: theme.primaryColor }}>
                  {companyName}
                </h1>
                <p className="text-sm font-normal" style={{ color: '#64748b' }}>ERP Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CompanySwitchButton onClick={() => setShowModal(true)} />
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">Kindi AI</p>
                <p className="text-xs font-normal text-gray-500">Administrator</p>
              </div>
              <div className="h-12 w-12 rounded-full flex items-center justify-center" style={{ backgroundColor: theme.primaryColor }}>
                <span className="text-xl">🤖</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="w-full px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold mb-2" style={{ color: theme.primaryColor }}>
            Welcome to {companyName} ERP
          </h2>
          <p className="text-lg font-normal" style={{ color: '#64748b' }}>Select an application to get started</p>
        </div>

        {/* Apps Grid */}
        <div>
          <h3 className="text-xl font-extrabold mb-4" style={{ color: theme.primaryColor }}>Applications</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apps.map((app) => (
              <Link key={app.id} href={app.href}>
                <Card className="h-full hover:shadow-xl transition-all cursor-pointer border-2 hover:scale-[1.02] relative" style={{ borderColor: app.isDemo ? '#e5e7eb' : app.color.replace('text-', 'border-') }}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className={`p-3 rounded-lg ${app.bgColor}`}>
                        <app.icon className={`h-8 w-8 ${app.color}`} />
                      </div>
                      {app.metrics && (
                        <div className="text-right">
                          <div className="text-2xl font-extrabold" style={{ color: theme.primaryColor }}>{app.metrics.value}</div>
                          <div className="text-xs font-normal text-gray-500">{app.metrics.label}</div>
                        </div>
                      )}
                    </div>
                    <CardTitle className="mt-4 text-xl font-extrabold" style={{ color: app.isDemo ? '#6b7280' : '#111827' }}>{app.name}</CardTitle>
                    <CardDescription className="font-normal" style={{ color: app.isDemo ? '#9ca3af' : '#4b5563' }}>{app.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {app.modules.map((module, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
                          style={{
                            backgroundColor: app.isDemo ? '#f9fafb' : '#ffffff',
                            color: app.isDemo ? '#9ca3af' : '#374151',
                            borderColor: app.isDemo ? '#e5e7eb' : '#d1d5db',
                          }}
                        >
                          {module}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

      </main>

      {/* Company Switch Modal */}
      <CompanySwitchModal isOpen={showModal || showSwitchModal} onClose={() => { setShowModal(false); setShowSwitchModal(false); }} />
    </div>
  );
}
