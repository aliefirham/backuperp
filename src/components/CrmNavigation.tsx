'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Users, Target, BarChart3, Settings, Mail, Phone } from 'lucide-react';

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

const crmMenu: MenuGroup[] = [
  {
    label: 'Pipeline',
    icon: Target,
    items: [
      { label: 'My Pipeline', href: '/apps/crm/pipeline', icon: Target },
      { label: 'All Leads', href: '/apps/crm/leads', icon: Users },
      { label: 'All Opportunities', href: '/apps/crm/opportunities', icon: Target },
    ],
  },
  {
    label: 'Customers',
    icon: Users,
    items: [
      { label: 'Customers', href: '/apps/crm/customers', icon: Users },
      { label: 'Contacts', href: '/apps/crm/contacts', icon: Users },
    ],
  },
  {
    label: 'Activities',
    icon: Mail,
    items: [
      { label: 'Meetings', href: '/apps/crm/meetings', icon: Mail },
      { label: 'Calls', href: '/apps/crm/calls', icon: Phone },
      { label: 'Emails', href: '/apps/crm/emails', icon: Mail },
    ],
  },
  {
    label: 'Reporting',
    icon: BarChart3,
    items: [
      { label: 'Pipeline Analysis', href: '/apps/crm/reports/pipeline', icon: BarChart3 },
      { label: 'Sales Performance', href: '/apps/crm/reports/sales', icon: BarChart3 },
    ],
  },
  {
    label: 'Configuration',
    icon: Settings,
    items: [
      { label: 'Settings', href: '/apps/crm/settings', icon: Settings },
      { label: 'Stages', href: '/apps/crm/config/stages', icon: Settings },
    ],
  },
];

export default function CrmNavigation() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-white border-b-2 border-gray-300 sticky top-[73px] z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2">
          {crmMenu.map((group) => (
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
