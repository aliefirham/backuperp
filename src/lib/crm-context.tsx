'use client';

import { createContext, useContext, useState, useEffect } from 'react';

interface CRMContextType {
  activeCompany: string;
  companyName: string;
  companyCode: string;
  // Status stages for pipeline
  statusStages: string[];
  addStatusStage: (stage: string) => void;
  removeStatusStage: (stage: string) => void;
  updateCustomerStatus: (customerId: number, newStatus: string) => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export function CRMProvider({ children }: { children: React.ReactNode }) {
  const [activeCompany, setActiveCompany] = useState<string>('ami');
  const [companyName, setCompanyName] = useState<string>('AMI Scientific');
  const [companyCode, setCompanyCode] = useState<string>('AMI');
  
  // Default status stages - customizable
  const [statusStages, setStatusStages] = useState<string[]>([
    'New',
    'Qualified', 
    'Proposition',
    'Won',
    'Lost'
  ]);

  // Load from localStorage if available
  useEffect(() => {
    const savedCompany = localStorage.getItem('activeCompany');
    if (savedCompany) {
      setActiveCompany(savedCompany);
      setCompanyName(savedCompany === 'ami' ? 'AMI Scientific' : 'Batari Energy');
      setCompanyCode(savedCompany === 'ami' ? 'AMI' : 'BAT');
    }
    
    const savedStages = localStorage.getItem('crmStatusStages');
    if (savedStages) {
      try {
        const stages = JSON.parse(savedStages);
        if (Array.isArray(stages)) {
          setStatusStages(stages);
        }
      } catch (e) {
        console.error('Error loading status stages:', e);
      }
    }
  }, []);

  const addStatusStage = (stage: string) => {
    const newStages = [...statusStages, stage];
    setStatusStages(newStages);
    localStorage.setItem('crmStatusStages', JSON.stringify(newStages));
  };

  const removeStatusStage = (stage: string) => {
    const newStages = statusStages.filter(s => s !== stage);
    setStatusStages(newStages);
    localStorage.setItem('crmStatusStages', JSON.stringify(newStages));
  };

  const updateCustomerStatus = (customerId: number, newStatus: string) => {
    // This would typically call an API endpoint
    console.log(`Updating customer ${customerId} status to ${newStatus}`);
    // In a real implementation, this would update the database
  };

  return (
    <CRMContext.Provider
      value={{
        activeCompany,
        companyName,
        companyCode,
        statusStages,
        addStatusStage,
        removeStatusStage,
        updateCustomerStatus
      }}
    >
      {children}
    </CRMContext.Provider>
  );
}

export function useCRM() {
  const context = useContext(CRMContext);
  if (context === undefined) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
}