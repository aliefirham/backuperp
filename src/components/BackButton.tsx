'use client';

import Link from 'next/link';
import { Home } from 'lucide-react';

interface BackButtonProps {
  to?: string;
  label?: string;
}

export default function BackButton({ 
  to = '/apps', 
  label = 'Back' 
}: BackButtonProps) {
  return (
    <Link 
      href={to} 
      className="p-2 hover:bg-slate-100 rounded-full transition-colors inline-flex items-center gap-2"
    >
      <Home className="h-5 w-5" style={{ color: '#0f172a' }} />
      <span className="text-sm font-normal" style={{ color: '#0f172a' }}>
        {label}
      </span>
    </Link>
  );
}
