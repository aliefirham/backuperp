'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, FileText, Users, Building2, PieChart, TrendingUp, AlertCircle, CheckCircle, Clock, Settings, ChevronDown, Package, CreditCard } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AccountingDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Mock data - nanti connect ke API
  const salesData = {
    invoices: 45,
    validate: 38,
    unpaid: 7,
    late: 2,
    chart: [12000, 15000, 18000, 22000, 19000, 25000],
  };

  const purchaseData = {
    bills: 28,
    validate: 22,
    toPay: 6,
    late: 1,
    chart: [8000, 10000, 12000, 15000, 13000, 17000],
  };

  const bankData = {
    transactions: 156,
    reconcile: 12,
    balance: 285000000,
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Header */}
      <header className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Home className="h-5 w-5" style={{ color: '#0f172a' }} />
              </Link>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: '#0f172a' }}>
                  💰 Accounting
                </h1>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  Invoices, payments, and financial reports
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex space-x-6 overflow-x-auto whitespace-nowrap">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: PieChart },
              { id: 'configuration', label: 'Configuration', icon: Settings, dropdown: [
                { label: 'Chart of Accounts', link: '/apps/accounting/configuration/chart-of-accounts' },
              ]},
              { id: 'reports', label: 'Reports', icon: TrendingUp, dropdown: [
                { label: 'Laba Rugi', link: '/apps/accounting/reports/laba-rugi' },
              ]},
              { id: 'invoices', label: 'Invoices', icon: FileText },
              { id: 'bills', label: 'Bills', icon: FileText },
            ].map((item) => (
              <div key={item.id} className="relative">
                {item.dropdown ? (
                  <Link
                    href={item.dropdown[0].link}
                    className="border-b-2 py-3 px-4 font-bold flex-shrink-0 transition-colors flex items-center gap-2"
                    style={{
                      borderBottomColor: 'transparent',
                      backgroundColor: 'transparent',
                      color: '#64748b',
                    }}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </Link>
                ) : (
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className="border-b-2 py-3 px-4 font-bold flex-shrink-0 transition-colors flex items-center gap-2"
                    style={{
                      borderBottomColor: activeTab === item.id ? '#2563eb' : 'transparent',
                      backgroundColor: activeTab === item.id ? '#eff6ff' : 'transparent',
                      color: activeTab === item.id ? '#2563eb' : '#64748b',
                    }}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-[1920px] mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Accounting Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-2 border-gray-300 shadow-md bg-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-bold text-gray-900">Today's Revenue</CardTitle>
                  <TrendingUp className="h-5 w-5" style={{ color: '#2563eb' }} />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold text-gray-900">Rp 45.2M</div>
                  <p className="text-xs font-normal text-green-600">↑ 12% from yesterday</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-300 shadow-md bg-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-bold text-gray-900">Open Orders</CardTitle>
                  <FileText className="h-5 w-5" style={{ color: '#2563eb' }} />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold text-gray-900">23</div>
                  <p className="text-xs font-normal text-gray-500">5 pending approval</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-300 shadow-md bg-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-bold text-gray-900">Inventory Value</CardTitle>
                  <Package className="h-5 w-5" style={{ color: '#2563eb' }} />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold text-gray-900">Rp 1.2B</div>
                  <p className="text-xs font-normal text-gray-500">3 items low stock</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-300 shadow-md bg-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-bold text-gray-900">Pending Invoices</CardTitle>
                  <CreditCard className="h-5 w-5" style={{ color: '#2563eb' }} />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold text-gray-900">8</div>
                  <p className="text-xs font-normal text-orange-600">Rp 125M outstanding</p>
                </CardContent>
              </Card>
            </div>

            {/* Sales Card */}
            <div
              className="shadow-sm rounded-lg overflow-hidden"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2
                    className="text-lg font-bold"
                    style={{ color: '#0f172a' }}
                  >
                    Sales
                  </h2>
                  <span style={{ color: '#64748b' }}>
                    {salesData.invoices} invoices
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#eff6ff' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#1e40af' }}
                    >
                      Total Invoices
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#1e3a8a' }}
                    >
                      {salesData.invoices}
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#f0fdf4' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#166534' }}
                    >
                      Validated
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#14532d' }}
                    >
                      {salesData.validate}
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#fef9c3' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#854d0e' }}
                    >
                      Unpaid
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#713f12' }}
                    >
                      {salesData.unpaid}
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#fee2e2' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#991b1b' }}
                    >
                      Late
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#7f1d1d' }}
                    >
                      {salesData.late}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Card */}
            <div
              className="shadow-sm rounded-lg overflow-hidden"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2
                    className="text-lg font-bold"
                    style={{ color: '#0f172a' }}
                  >
                    Purchase
                  </h2>
                  <span style={{ color: '#64748b' }}>
                    {purchaseData.bills} bills
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#eff6ff' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#1e40af' }}
                    >
                      Total Bills
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#1e3a8a' }}
                    >
                      {purchaseData.bills}
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#f0fdf4' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#166534' }}
                    >
                      Validated
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#14532d' }}
                    >
                      {purchaseData.validate}
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#fef9c3' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#854d0e' }}
                    >
                      To Pay
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#713f12' }}
                    >
                      {purchaseData.toPay}
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#fee2e2' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#991b1b' }}
                    >
                      Late
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#7f1d1d' }}
                    >
                      {purchaseData.late}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bank Card */}
            <div
              className="shadow-sm rounded-lg overflow-hidden"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2
                    className="text-lg font-bold"
                    style={{ color: '#0f172a' }}
                  >
                    Bank
                  </h2>
                  <span style={{ color: '#64748b' }}>
                    {bankData.transactions} transactions
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#eff6ff' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#1e40af' }}
                    >
                      Transactions
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#1e3a8a' }}
                    >
                      {bankData.transactions}
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#fef9c3' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#854d0e' }}
                    >
                      To Reconcile
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#713f12' }}
                    >
                      {bankData.reconcile}
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: '#f0fdf4' }}
                  >
                    <div
                      className="text-sm font-bold mb-1"
                      style={{ color: '#166534' }}
                    >
                      Balance
                    </div>
                    <div
                      className="text-2xl font-bold"
                      style={{ color: '#14532d' }}
                    >
                      Rp {(bankData.balance / 1000000).toFixed(1)}M
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'configuration' && (
          <div
            className="shadow-sm rounded-lg overflow-hidden"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <h2
                className="text-lg font-bold mb-4"
                style={{ color: '#0f172a' }}
              >
                Configuration
              </h2>
              <p style={{ color: '#64748b' }}>
                Configuration component (coming soon)
              </p>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div
            className="shadow-sm rounded-lg overflow-hidden"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <h2
                className="text-lg font-bold mb-4"
                style={{ color: '#0f172a' }}
              >
                Accounting Reports
              </h2>
              <p style={{ color: '#64748b' }}>
                Reports component (coming soon)
              </p>
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div
            className="shadow-sm rounded-lg overflow-hidden"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <h2
                className="text-lg font-bold mb-4"
                style={{ color: '#0f172a' }}
              >
                Customer Invoices
              </h2>
              <p style={{ color: '#64748b' }}>
                Invoices component (coming soon)
              </p>
            </div>
          </div>
        )}

        {activeTab === 'bills' && (
          <div
            className="shadow-sm rounded-lg overflow-hidden"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <h2
                className="text-lg font-bold mb-4"
                style={{ color: '#0f172a' }}
              >
                Vendor Bills
              </h2>
              <p style={{ color: '#64748b' }}>
                Bills component (coming soon)
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
