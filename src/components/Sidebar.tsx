'use client';

import { Home, Package, ShoppingCart, DollarSign, Users, BarChart3, Settings, Truck } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar() {
  const pathname = usePathname();
  
  // Don't show sidebar on main dashboard
  if (pathname === '/') {
    return null;
  }
  
  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/', active: pathname === '/' },
    { icon: ShoppingCart, label: 'Sales', href: '/apps/sales', active: pathname?.startsWith('/apps/sales'), isDemo: false },
    { icon: Package, label: 'Inventory', href: '/inventory', active: pathname === '/inventory', isDemo: false },
    { icon: DollarSign, label: 'Accounting', href: '/apps/accounting', active: pathname?.startsWith('/apps/accounting'), isDemo: false },
    { icon: Truck, label: 'Purchase', href: '/apps/purchase', active: pathname?.startsWith('/apps/purchase'), isDemo: true },
    { icon: Users, label: 'Customers', href: '/apps/customers', active: pathname?.startsWith('/apps/customers'), isDemo: true },
    { icon: BarChart3, label: 'Analytics', href: '/apps/analytics', active: pathname?.startsWith('/apps/analytics'), isDemo: true },
    { icon: Settings, label: 'Settings', href: '/apps/settings', active: pathname?.startsWith('/apps/settings'), isDemo: true },
  ];

  return (
    <aside className="w-20 bg-slate-900 border-r border-slate-800 fixed left-0 top-0 h-full flex flex-col z-50">
      <div className="p-4 border-b border-slate-800 flex items-center justify-center">
        <Link href="/" className="text-2xl hover:opacity-80 transition-opacity" title="Back to Dashboard">
          <span>🏢</span>
        </Link>
      </div>
      
      <nav className="flex-1 p-2">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={`flex flex-col items-center justify-center p-3 rounded-lg mb-2 transition-all ${
              item.active
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
            title={item.label}
          >
            <item.icon className="h-6 w-6" />
            {item.isDemo && (
              <span className="text-xs mt-1">⚠️</span>
            )}
          </Link>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-800">
        <Link href="/" className="flex flex-col items-center justify-center p-2 text-slate-400 hover:text-white transition-colors" title="Dashboard">
          <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center mb-1">
            <span className="text-lg">🤖</span>
          </div>
          <span className="text-xs">Kindi</span>
        </Link>
      </div>
    </aside>
  );
}
