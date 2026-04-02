'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, DollarSign, User, Building2, Calendar, Percent, Plus, X, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';
import { useCompany } from '@/lib/company-context';

// Interface sesuai model Odoo crm.lead
interface CrmLead {
  id: number;
  name: string;
  type: 'lead' | 'opportunity';
  stage_id: number;
  stage_name: string;
  probability: number;
  expected_revenue: number;
  partner_id?: number;
  partner_name?: string;
  user_id?: number;
  user_name?: string;
  company_id: number;
  company_name: string;
  created_at: string;
  expected_closing: string;
}

// Interface sesuai model Odoo crm.stage
interface CrmStage {
  id: number;
  name: string;
  sequence: number;
  is_won: boolean;
  is_lost: boolean;
  team_id?: number;
}

// Default stages sesuai Odoo standard
const DEFAULT_STAGES: CrmStage[] = [
  { id: 1, name: 'New', sequence: 10, is_won: false, is_lost: false },
  { id: 2, name: 'Qualified', sequence: 20, is_won: false, is_lost: false },
  { id: 3, name: 'Proposition', sequence: 30, is_won: false, is_lost: false },
  { id: 4, name: 'Won', sequence: 40, is_won: true, is_lost: false },
  { id: 5, name: 'Lost', sequence: 50, is_won: false, is_lost: true }
];

export default function PipelineBoard() {
  const { activeCompany } = useCompany();
  const [stages, setStages] = useState<CrmStage[]>(DEFAULT_STAGES);
  const [leads, setLeads] = useState<CrmLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [draggedLead, setDraggedLead] = useState<CrmLead | null>(null);

  // Simulasi data leads sesuai struktur Odoo
  const mockLeads: CrmLead[] = [
    {
      id: 1,
      name: 'PT Solar Indonesia',
      type: 'lead',
      stage_id: 1,
      stage_name: 'New',
      probability: 10,
      expected_revenue: 250000000,
      partner_name: 'PT Solar Indonesia',
      user_name: 'Sales Team',
      company_id: 1,
      company_name: 'AMI Scientific',
      created_at: '2026-03-15',
      expected_closing: '2026-04-15'
    },
    {
      id: 2,
      name: 'CV Energy Solutions',
      type: 'opportunity',
      stage_id: 2,
      stage_name: 'Qualified',
      probability: 40,
      expected_revenue: 750000000,
      partner_name: 'CV Energy Solutions',
      user_name: 'Sales Team',
      company_id: 1,
      company_name: 'AMI Scientific',
      created_at: '2026-03-10',
      expected_closing: '2026-04-10'
    },
    {
      id: 3,
      name: 'PT Batari Energy',
      type: 'opportunity',
      stage_id: 3,
      stage_name: 'Proposition',
      probability: 70,
      expected_revenue: 1250000000,
      partner_name: 'PT Batari Energy',
      user_name: 'Sales Team',
      company_id: 2,
      company_name: 'Batari Energy',
      created_at: '2026-03-08',
      expected_closing: '2026-03-25'
    },
    {
      id: 4,
      name: 'PT Green Tech',
      type: 'opportunity',
      stage_id: 4,
      stage_name: 'Won',
      probability: 100,
      expected_revenue: 500000000,
      partner_name: 'PT Green Tech',
      user_name: 'Sales Team',
      company_id: 1,
      company_name: 'AMI Scientific',
      created_at: '2026-03-01',
      expected_closing: '2026-03-20'
    }
  ];

  // Filter leads berdasarkan perusahaan aktif
  const filteredLeads = mockLeads.filter(lead => 
    (activeCompany === 'ami' && lead.company_name === 'AMI Scientific') ||
    (activeCompany === 'batari' && lead.company_name === 'Batari Energy')
  );

  // Group leads by stage
  const leadsByStage = stages.map(stage => ({
    stage,
    leads: filteredLeads.filter(lead => lead.stage_id === stage.id)
  }));

  useEffect(() => {
    // Simulasi loading data
    setTimeout(() => {
      setLeads(filteredLeads);
      setLoading(false);
    }, 500);
  }, [activeCompany]);

  // Drag & Drop handlers
  const handleDragStart = (e: React.DragEvent, lead: CrmLead) => {
    setDraggedLead(lead);
    e.dataTransfer.setData('text/plain', lead.id.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStageId: number) => {
    e.preventDefault();
    if (draggedLead) {
      // Simulasi update stage
      const updatedLeads = leads.map(lead => 
        lead.id === draggedLead.id 
          ? { ...lead, stage_id: targetStageId, stage_name: stages.find(s => s.id === targetStageId)?.name || lead.stage_name }
          : lead
      );
      setLeads(updatedLeads);
      setDraggedLead(null);
      
      // TODO: Call API to update lead stage (currently using mock data)
      console.log(`Moved lead ${draggedLead.name} to stage ${targetStageId}`);
    }
  };

  // Render lead card sesuai struktur Odoo
  const renderLeadCard = (lead: CrmLead) => (
    <div 
      key={lead.id}
      draggable
      onDragStart={(e) => handleDragStart(e, lead)}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3 cursor-move hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-normal text-sm" style={{ color: '#0f172a' }}>
          {lead.name}
        </h3>
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-normal ${
          lead.type === 'lead' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
        }`}>
          {lead.type === 'lead' ? 'Lead' : 'Opportunity'}
        </span>
      </div>
      
      <div className="space-y-2 text-xs">
        {lead.partner_name && (
          <div className="flex items-center gap-2">
            <Building2 className="h-3 w-3" style={{ color: '#64748b' }} />
            <span className="font-normal" style={{ color: '#334155' }}>{lead.partner_name}</span>
          </div>
        )}
        
        {lead.user_name && (
          <div className="flex items-center gap-2">
            <User className="h-3 w-3" style={{ color: '#64748b' }} />
            <span className="font-normal" style={{ color: '#334155' }}>{lead.user_name}</span>
          </div>
        )}
        
        <div className="flex items-center gap-2">
          <Calendar className="h-3 w-3" style={{ color: '#64748b' }} />
          <span className="font-normal" style={{ color: '#334155' }}>Created: {lead.created_at}</span>
        </div>
        
        {lead.expected_closing && (
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3" style={{ color: '#64748b' }} />
            <span className="font-normal" style={{ color: '#334155' }}>Closing: {lead.expected_closing}</span>
          </div>
        )}
        
        <div className="flex items-center gap-2">
          <Percent className="h-3 w-3" style={{ color: '#64748b' }} />
          <span className="font-normal" style={{ color: '#334155' }}>Probability: {lead.probability}%</span>
        </div>
        
        <div className="flex items-center gap-2">
          <DollarSign className="h-3 w-3" style={{ color: '#64748b' }} />
          <span className="font-normal" style={{ color: '#0f172a' }}>
            Expected: Rp {lead.expected_revenue.toLocaleString('id-ID')}
          </span>
        </div>
      </div>
      
      {lead.stage_name && (
        <div className="mt-2 pt-2 border-t border-gray-100">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-normal bg-gray-100 text-gray-800">
            {lead.stage_name}
          </span>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="font-normal" style={{ color: '#334155' }}>Loading CRM pipeline...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Top Bar */}
      <header className="bg-white border-b-2 border-gray-300 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.history.back()}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ArrowRight className="h-6 w-6 rotate-180" style={{ color: '#0f172a' }} />
            </button>
            
            <div>
              <h1 className="text-3xl font-normal" style={{ color: '#0f172a' }}>👥 CRM Pipeline</h1>
              <p className="text-sm font-normal" style={{ color: '#334155' }}>Odoo-style customer relationship management</p>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="max-w-full overflow-x-auto">
          {/* Pipeline Header */}
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl font-normal" style={{ color: '#0f172a' }}>CRM Pipeline</h2>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-normal">
              <Plus className="h-5 w-5" />
              New Lead
            </button>
          </div>

          {/* Pipeline Board - Horizontal Layout */}
          <div className="flex space-x-6 min-w-max pb-6">
            {leadsByStage.map(({ stage, leads }) => (
              <div 
                key={stage.id}
                className="w-80 flex-shrink-0"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, stage.id)}
              >
                {/* Stage Header */}
                <div className={`p-4 rounded-t-lg ${
                  stage.is_won ? 'bg-green-500 text-white' : 
                  stage.is_lost ? 'bg-red-500 text-white' : 
                  'bg-blue-50 text-blue-900'
                }`}>
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg">{stage.name}</h3>
                    <span className="bg-white bg-opacity-20 rounded-full px-2 py-1 text-sm">
                      {leads.length}
                    </span>
                  </div>
                  
                  {stage.is_won && (
                    <div className="mt-2 flex items-center gap-1 text-white">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-xs">Won deals</span>
                    </div>
                  )}
                  
                  {stage.is_lost && (
                    <div className="mt-2 flex items-center gap-1 text-white">
                      <X className="h-4 w-4" />
                      <span className="text-xs">Lost opportunities</span>
                    </div>
                  )}
                </div>
                
                {/* Leads Container */}
                <div className="bg-white min-h-96 p-4 rounded-b-lg border border-gray-200">
                  {leads.length === 0 ? (
                    <div className="flex items-center justify-center h-32 text-gray-400">
                      <Users className="h-8 w-8 mr-2" />
                      <span className="text-sm font-normal">No leads</span>
                    </div>
                  ) : (
                    leads.map(renderLeadCard)
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}