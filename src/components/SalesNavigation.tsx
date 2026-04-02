'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, FileText, ShoppingCart, Users, Tag, DollarSign, BarChart3, Settings, Package, TrendingUp, UsersRound } from 'lucide-react';
import { useState } from 'react';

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

const salesMenu: MenuGroup[] = [
  {
    label: 'Orders',
    icon: FileText,
    items: [
      { label: 'Quotations', href: '/apps/sales/quotations', icon: FileText },
      { label: 'Orders', href: '/apps/sales/orders', icon: ShoppingCart },
      { label: 'Customers', href: '/apps/sales/customers', icon: Users },
      { label: 'Sales Teams', href: '/apps/sales/teams', icon: UsersRound },
    ],
  },
  {
    label: 'To Invoice',
    icon: DollarSign,
    items: [
      { label: 'Orders to Invoice', href: '/apps/sales/to-invoice', icon: DollarSign },
      { label: 'Orders to Upsell', href: '/apps/sales/upsell', icon: TrendingUp },
    ],
  },
  {
    label: 'Products',
    icon: Package,
    items: [
      { label: 'Products', href: '/apps/sales/products', icon: Tag },
      { label: 'Pricelists', href: '/apps/sales/pricelists', icon: DollarSign },
    ],
  },
  {
    label: 'Reporting',
    icon: BarChart3,
    items: [
      { label: 'Sales', href: '/apps/sales/reports/sales', icon: BarChart3 },
      { label: 'Salespersons', href: '/apps/sales/reports/salespersons', icon: Users },
      { label: 'Products', href: '/apps/sales/reports/products', icon: Tag },
      { label: 'Customers', href: '/apps/sales/reports/customers', icon: Users },
    ],
  },
  {
    label: 'Configuration',
    icon: Settings,
    items: [
      { label: 'Settings', href: '/apps/sales/settings', icon: Settings },
      { label: 'Sales Teams', href: '/apps/sales/config/teams', icon: UsersRound },
      { label: 'Product Categories', href: '/apps/sales/config/categories', icon: Tag },
    ],
  },
];

export default function SalesNavigation({ title }: { title?: string }) {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Check if current path is within a menu group
  const getCurrentGroup = () => {
    for (const group of salesMenu) {
      if (pathname === group.items.find(item => pathname.startsWith(item.href))?.href || 
          pathname.startsWith(group.items.find(item => pathname.startsWith(item.href))?.href || '')) {
        return group.label;
      }
    }
    return null;
  };

  const currentGroup = getCurrentGroup();

  return (
    <nav className="bg-white border-b-2 border-gray-300 sticky top-[73px] z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2">
          {salesMenu.map((group) => (
            <div 
              key={group.label}
              className="relative"
              onMouseEnter={() => setActiveDropdown(group.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                className={`flex items-center gap-2 px-4 py-4 text-sm font-normal transition-colors ${
                  currentGroup === group.label ? 'bg-blue-50 text-blue-600' : 'hover:bg-slate-50'
                }`} 
                style={{ color: currentGroup === group.label ? '#2563eb' : '#0f172a' }}
              >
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
