'use client';

import { useCompany } from '@/lib/company-context';

export default function CompanySwitcher() {
  const { activeCompany, setActiveCompany, companyName } = useCompany();
  
  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
      <label className="text-sm font-bold" style={{ color: '#334155' }}>
        🏢 Perusahaan:
      </label>
      <select
        value={activeCompany}
        onChange={(e) => setActiveCompany(e.target.value as 'ami' | 'batari')}
        className="text-sm font-bold px-3 py-1.5 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        style={{ 
          color: '#0f172a',
          backgroundColor: '#ffffff',
          minWidth: '180px'
        }}
      >
        <option value="ami" style={{ color: '#0f172a' }}>
          AMI Scientific
        </option>
        <option value="batari" style={{ color: '#0f172a' }}>
          Batari Energy
        </option>
      </select>
      <div className="text-xs font-bold px-2 py-1 rounded" style={{ 
        backgroundColor: activeCompany === 'ami' ? '#dbeafe' : '#dcfce7',
        color: activeCompany === 'ami' ? '#1e40af' : '#166534'
      }}>
        {activeCompany === 'ami' ? '🏢 AMI' : '⚡ BATARI'}
      </div>
    </div>
  );
}
