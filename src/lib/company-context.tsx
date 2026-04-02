'use client';

import { createContext, useContext, useState, useEffect } from 'react';

type Company = 'ami' | 'batari';

interface CompanyTheme {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  logoText: string;
  logoEmoji: string;
}

interface CompanyContextType {
  activeCompany: Company;
  setActiveCompany: (company: Company) => void;
  companyName: string;
  companyCode: string;
  theme: CompanyTheme;
  showSwitchModal: boolean;
  setShowSwitchModal: (show: boolean) => void;
}

const companyThemes: Record<Company, CompanyTheme> = {
  ami: {
    primaryColor: '#2563eb', // Blue
    secondaryColor: '#1e40af',
    backgroundColor: '#f1f5f9',
    logoText: 'AMI Scientific',
    logoEmoji: '🔬',
  },
  batari: {
    primaryColor: '#16a34a', // Green
    secondaryColor: '#15803d',
    backgroundColor: '#f0fdf4',
    logoText: 'Batari Energy',
    logoEmoji: '⚡',
  },
};

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export function CompanyProvider({ children }: { children: React.ReactNode }) {
  const [activeCompany, setActiveCompanyState] = useState<Company>('ami');
  const [showSwitchModal, setShowSwitchModal] = useState(false);

  // Load from localStorage on initial load
  useEffect(() => {
    const savedCompany = localStorage.getItem('activeCompany') as Company | null;
    if (savedCompany && (savedCompany === 'ami' || savedCompany === 'batari')) {
      setActiveCompanyState(savedCompany);
    }
  }, []);

  // Save to localStorage when company changes
  useEffect(() => {
    localStorage.setItem('activeCompany', activeCompany);
  }, [activeCompany]);

  const setActiveCompany = (company: Company) => {
    setActiveCompanyState(company);
    // Reload page to apply new theme
    window.location.reload();
  };

  const companyName = activeCompany === 'ami' ? 'AMI Scientific' : 'Batari Energy';
  const companyCode = activeCompany === 'ami' ? 'AMI' : 'BATARI';
  const theme = companyThemes[activeCompany];

  return (
    <CompanyContext.Provider 
      value={{ 
        activeCompany, 
        setActiveCompany, 
        companyName,
        companyCode,
        theme,
        showSwitchModal,
        setShowSwitchModal
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}

export function useCompany() {
  const context = useContext(CompanyContext);
  if (context === undefined) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
}
