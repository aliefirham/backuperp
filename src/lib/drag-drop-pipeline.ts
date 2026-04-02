'use client';

import { useState, useEffect } from 'react';

interface PipelineItem {
  id: string;
  title: string;
  company: string;
  status: string;
  value: number;
  probability: number;
}

interface PipelineColumn {
  id: string;
  title: string;
  items: PipelineItem[];
}

// Default pipeline structure (Odoo-style)
export const DEFAULT_PIPELINE: PipelineColumn[] = [
  {
    id: 'leads',
    title: 'Leads',
    items: [
      {
        id: 'lead-1',
        title: 'PT Solar Indonesia',
        company: 'PT Solar Indonesia',
        status: 'leads',
        value: 250000000,
        probability: 30
      },
      {
        id: 'lead-2', 
        title: 'CV Energy Solutions',
        company: 'CV Energy Solutions',
        status: 'leads',
        value: 180000000,
        probability: 25
      }
    ]
  },
  {
    id: 'qualified',
    title: 'Qualified',
    items: [
      {
        id: 'qualified-1',
        title: 'PT Battery Tech',
        company: 'PT Battery Tech', 
        status: 'qualified',
        value: 450000000,
        probability: 60
      }
    ]
  },
  {
    id: 'customer',
    title: 'Customer',
    items: [
      {
        id: 'customer-1',
        title: 'PT AMI Scientific',
        company: 'PT AMI Scientific',
        status: 'customer',
        value: 1250000000,
        probability: 90
      }
    ]
  },
  {
    id: 'won',
    title: 'Won',
    items: []
  },
  {
    id: 'lost',
    title: 'Lost',
    items: []
  }
];

// Pipeline state management
export function usePipeline(initialData: PipelineColumn[] = DEFAULT_PIPELINE) {
  const [pipeline, setPipeline] = useState<PipelineColumn[]>(initialData);
  const [draggedItem, setDraggedItem] = useState<PipelineItem | null>(null);

  // Handle drag start
  const handleDragStart = (item: PipelineItem) => {
    setDraggedItem(item);
  };

  // Handle drag over
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Handle drop
  const handleDrop = (columnId: string) => {
    if (!draggedItem) return;

    // Update item status
    const updatedItem = { ...draggedItem, status: columnId };
    
    // Remove item from current column
    const updatedPipeline = pipeline.map(column => ({
      ...column,
      items: column.items.filter(item => item.id !== draggedItem.id)
    }));

    // Add item to target column
    const finalPipeline = updatedPipeline.map(column => 
      column.id === columnId 
        ? { ...column, items: [...column.items, updatedItem] }
        : column
    );

    setPipeline(finalPipeline);
    setDraggedItem(null);
  };

  // Add new column
  const addColumn = (title: string) => {
    const newColumn: PipelineColumn = {
      id: `custom-${Date.now()}`,
      title,
      items: []
    };
    setPipeline([...pipeline, newColumn]);
  };

  // Remove column
  const removeColumn = (columnId: string) => {
    if (pipeline.length <= 1) return;
    setPipeline(pipeline.filter(column => column.id !== columnId));
  };

  return {
    pipeline,
    draggedItem,
    handleDragStart,
    handleDragOver,
    handleDrop,
    addColumn,
    removeColumn
  };
}