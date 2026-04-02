'use client';

import Link from 'next/link';
import AccountingNavigation from '@/components/AccountingNavigation';
import { Home } from 'lucide-react';

export default function AccountingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Combined Header + Navigation - Sticky as one unit (z-50) */}
      <div className="sticky top-0 z-50 bg-white shadow-md">
        {/* Top Bar with Back Button */}
        <header className="bg-white border-b-2 border-gray-300">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center gap-4">
              <Link href="/" className="p-2 hover:bg-slate-100 rounded-full transition-colors inline-flex items-center gap-2">
                <Home className="h-6 w-6" style={{ color: '#0f172a' }} />
              </Link>
              <div>
                <h1 className="text-3xl font-normal" style={{ color: '#0f172a' }}>💰 Accounting</h1>
                <p className="text-sm font-normal" style={{ color: '#334155' }}>Invoices, payments, and financial reports</p>
              </div>
            </div>
          </div>
        </header>
        
        {/* Accounting Navigation with Dropdowns */}
        <AccountingNavigation />
      </div>
      
      {/* Page Content */}
      {children}
    </div>
  );
}
