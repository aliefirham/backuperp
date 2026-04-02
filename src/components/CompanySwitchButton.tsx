'use client';

import { useCompany } from '@/lib/company-context';
import { Building2, ChevronDown } from 'lucide-react';

interface CompanySwitchButtonProps {
  onClick: () => void;
}

export default function CompanySwitchButton({ onClick }: CompanySwitchButtonProps) {
  const { companyName, companyCode, theme } = useCompany();

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
      style={{ color: theme.primaryColor }}
    >
      <Building2 className="h-5 w-5" />
      <div className="text-left">
        <p className="text-xs text-gray-500">Company</p>
        <p className="text-sm font-bold">{companyName}</p>
      </div>
      <ChevronDown className="h-4 w-4 text-gray-400" />
    </button>
  );
}
