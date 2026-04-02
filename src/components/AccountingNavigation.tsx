'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, FileText, DollarSign, BarChart3, Settings, TrendingUp, UsersRound } from 'lucide-react';

interface MenuItem {
  label: string;
  href: string;
  icon?: any;
}

interface MenuGroup {
  label: string;
  icon: any;
  items: MenuItem[];
}

const accountingMenu: MenuGroup[] = [
  {
    label: 'Invoicing',
    icon: FileText,
    items: [
      { label: 'Customer Invoices', href: '/apps/accounting/customer-invoices', icon: FileText },
      { label: 'Vendor Bills', href: '/apps/accounting/vendor-bills', icon: DollarSign },
    ],
  },
  {
    label: 'Accounting',
    icon: DollarSign,
    items: [
      { label: 'Journal Entries', href: '/apps/accounting/journal-entries', icon: FileText },
      { label: 'Chart of Accounts', href: '/apps/accounting/configuration/chart-of-accounts', icon: BarChart3 },
    ],
  },
  {
    label: 'Reporting',
    icon: BarChart3,
    items: [
      { label: 'Profit & Loss', href: '/apps/accounting/reports/profit-loss', icon: TrendingUp },
      { label: 'Balance Sheet', href: '/apps/accounting/reports/balance-sheet', icon: BarChart3 },
      { label: 'Cash Flow', href: '/apps/accounting/reports/cash-flow', icon: TrendingUp },
    ],
  },
  {
    label: 'Configuration',
    icon: Settings,
    items: [
      { label: 'Settings', href: '/apps/accounting/settings', icon: Settings },
      { label: 'Taxes', href: '/apps/accounting/config/taxes', icon: DollarSign },
    ],
  },
];

export default function AccountingNavigation() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-white border-b-2 border-gray-300 sticky top-[73px] z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2">
          {accountingMenu.map((group) => (
            <div 
              key={group.label}
              className="relative"
              onMouseEnter={() => setActiveDropdown(group.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-2 px-4 py-4 text-sm font-normal hover:bg-slate-50 transition-colors" style={{ color: '#0f172a' }}>
                <group.icon className="h-4 w-4" />
                <span>{group.label}</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              
              {/* Dropdown Menu */}
              {activeDropdown === group.label && (
                <div className="absolute top-full left-0 mt-0 w-56 bg-white border-2 border-gray-200 rounded-md shadow-lg py-2 z-50">
                  {group.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-2 text-sm font-normal hover:bg-slate-50 transition-colors"
                      style={{ color: '#0f172a' }}
                      onClick={() => setActiveDropdown(null)}
                    >
                      <item.icon className="h-4 w-4" style={{ color: '#64748b' }} />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
