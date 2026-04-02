'use client';

import { useCompany } from '@/lib/company-context';
import { X, Building2 } from 'lucide-react';

interface CompanySwitchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CompanySwitchModal({ isOpen, onClose }: CompanySwitchModalProps) {
  const { activeCompany, setActiveCompany } = useCompany();

  if (!isOpen) return null;

  const companies = [
    {
      id: 'ami' as const,
      name: 'AMI Scientific',
      description: 'Scientific Equipment & Chemicals',
      emoji: '🔬',
      color: 'bg-blue-500',
      borderColor: 'border-blue-500',
      textColor: 'text-blue-600',
    },
    {
      id: 'batari' as const,
      name: 'Batari Energy',
      description: 'Energy & Power Solutions',
      emoji: '⚡',
      color: 'bg-green-500',
      borderColor: 'border-green-500',
      textColor: 'text-green-600',
    },
  ];

  const handleSwitch = (companyId: 'ami' | 'batari') => {
    if (companyId !== activeCompany) {
      setActiveCompany(companyId);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Switch Company</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-600">Select the company you want to access:</p>
          
          <div className="space-y-3">
            {companies.map((company) => (
              <button
                key={company.id}
                onClick={() => handleSwitch(company.id)}
                className={`w-full p-4 border-2 rounded-lg transition-all hover:shadow-md ${
                  activeCompany === company.id
                    ? `${company.borderColor} ${company.color} bg-opacity-10`
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`text-4xl ${activeCompany === company.id ? '' : 'grayscale'}`}>
                    {company.emoji}
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className={`text-lg font-bold ${activeCompany === company.id ? company.textColor : 'text-gray-900'}`}>
                      {company.name}
                    </h3>
                    <p className="text-sm text-gray-600">{company.description}</p>
                  </div>
                  {activeCompany === company.id && (
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${company.color} text-white`}>
                      Active
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start gap-3">
              <Building2 className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-blue-900">Currently Active:</p>
                <p className="text-sm text-blue-700">
                  {activeCompany === 'ami' ? 'AMI Scientific' : 'Batari Energy'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
