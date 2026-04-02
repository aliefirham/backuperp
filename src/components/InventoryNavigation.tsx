'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Package, BarChart3, Settings, TrendingUp, AlertTriangle, Truck } from 'lucide-react';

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

const inventoryMenu: MenuGroup[] = [
  {
    label: 'Products',
    icon: Package,
    items: [
      { label: 'Products', href: '/inventory/products', icon: Package },
      { label: 'Categories', href: '/inventory/categories', icon: Package },
      { label: 'Variants', href: '/inventory/variants', icon: Package },
    ],
  },
  {
    label: 'Operations',
    icon: Truck,
    items: [
      { label: 'Transfers', href: '/inventory/transfers', icon: Truck },
      { label: 'Receipts', href: '/inventory/receipts', icon: Truck },
      { label: 'Delivery Orders', href: '/inventory/delivery-orders', icon: Truck },
      { label: 'Adjustments', href: '/inventory/adjustments', icon: AlertTriangle },
    ],
  },
  {
    label: 'Reporting',
    icon: BarChart3,
    items: [
      { label: 'Stock Levels', href: '/inventory/reports/stock-levels', icon: BarChart3 },
      { label: 'Moves History', href: '/inventory/reports/moves', icon: Truck },
      { label: 'Valuation', href: '/inventory/reports/valuation', icon: TrendingUp },
    ],
  },
  {
    label: 'Configuration',
    icon: Settings,
    items: [
      { label: 'Settings', href: '/inventory/settings', icon: Settings },
      { label: 'Warehouses', href: '/inventory/config/warehouses', icon: Package },
      { label: 'Locations', href: '/inventory/config/locations', icon: Package },
    ],
  },
];

export default function InventoryNavigation() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-white border-b-2 border-gray-300 sticky top-[73px] z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2">
          {inventoryMenu.map((group) => (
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
