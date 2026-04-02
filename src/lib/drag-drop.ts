'use client';

import { useState, useCallback } from 'react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: string;
  address: string;
  city: string;
  country: string;
  created_at: string;
  last_contact: string;
}

interface StatusStage {
  id: string;
  name: string;
  color: string;
}

export const useDragDrop = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [stages, setStages] = useState<StatusStage[]>([
    { id: 'lead', name: 'Lead', color: '#f59e0b' },
    { id: 'contacted', name: 'Contacted', color: '#3b82f6' },
    { id: 'qualified', name: 'Qualified', color: '#10b981' },
    { id: 'customer', name: 'Customer', color: '#8b5cf6' },
    { id: 'inactive', name: 'Inactive', color: '#ef4444' },
  ]);

  const handleDragStart = (e: React.DragEvent, customerId: string) => {
    e.dataTransfer.setData('customerId', customerId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStageId: string) => {
    e.preventDefault();
    const customerId = e.dataTransfer.getData('customerId');
    
    if (customerId) {
      setCustomers(prev => 
        prev.map(customer => 
          customer.id === customerId 
            ? { ...customer, status: targetStageId }
            : customer
        )
      );
    }
  };

  const addStatusStage = (name: string, color: string) => {
    setStages(prev => [
      ...prev,
      { id: name.toLowerCase().replace(/\s+/g, '-'), name, color }
    ]);
  };

  const removeStatusStage = (stageId: string) => {
    setStages(prev => prev.filter(stage => stage.id !== stageId));
    // Move customers to another stage
    setCustomers(prev => 
      prev.map(customer => 
        customer.status === stageId ? { ...customer, status: 'lead' } : customer
      )
    );
  };

  return {
    customers,
    stages,
    setCustomers,
    handleDragStart,
    handleDragOver,
    handleDrop,
    addStatusStage,
    removeStatusStage,
  };
};