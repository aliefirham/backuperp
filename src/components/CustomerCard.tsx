'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, DollarSign, User, Building2, Calendar, Phone, Mail } from 'lucide-react';
import { format } from 'date-fns';

interface CustomerCardProps {
  id: number;
  name: string;
  type: 'lead' | 'opportunity';
  stage_id: number;
  probability: number;
  expected_revenue: number;
  partner_name?: string;
  user_name?: string;
  company_name?: string;
  phone?: string;
  email?: string;
  create_date?: string;
  onDragStart: (e: React.DragEvent, customerId: number) => void;
}

export function CustomerCard({
  id,
  name,
  type,
  stage_id,
  probability,
  expected_revenue,
  partner_name,
  user_name,
  company_name,
  phone,
  email,
  create_date,
  onDragStart
}: CustomerCardProps) {
  const [isDragging, setIsDragging] = useState(false);

  // Stage configuration based on Odoo standards
  const getStageInfo = (stageId: number) => {
    const stages = [
      { id: 1, name: 'New', color: 'bg-blue-100 text-blue-800', icon: Users },
      { id: 2, name: 'Qualified', color: 'bg-green-100 text-green-800', icon: TrendingUp },
      { id: 3, name: 'Proposition', color: 'bg-yellow-100 text-yellow-800', icon: DollarSign },
      { id: 4, name: 'Won', color: 'bg-purple-100 text-purple-800', icon: Building2 },
      { id: 5, name: 'Lost', color: 'bg-red-100 text-red-800', icon: Users }
    ];
    return stages.find(stage => stage.id === stageId) || stages[0];
  };

  const stageInfo = getStageInfo(stage_id);
  const StageIcon = stageInfo.icon;

  return (
    <div
      draggable
      onDragStart={(e) => {
        setIsDragging(true);
        onDragStart(e, id);
      }}
      onDragEnd={() => setIsDragging(false)}
      className={`mb-3 cursor-move transition-all duration-200 ${
        isDragging ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <Card 
        className="shadow-sm bg-white border-2 border-gray-200 hover:shadow-md transition-shadow"
        style={{ backgroundColor: '#ffffff' }}
      >
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between mb-2">
            <CardTitle className="text-base font-normal truncate" style={{ color: '#0f172a' }}>
              {name}
            </CardTitle>
            <div className={`px-2 py-1 rounded-full text-xs font-normal flex items-center gap-1 ${stageInfo.color}`}>
              <StageIcon className="h-3 w-3" />
              {stageInfo.name}
            </div>
          </div>
          
          {/* Type Badge */}
          <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-normal ${
            type === 'lead' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'
          }`}>
            {type === 'lead' ? 'Lead' : 'Opportunity'}
          </div>
        </CardHeader>
        
        <CardContent className="pt-2">
          {/* Probability and Revenue */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-normal" style={{ color: '#334155' }}>Probability</span>
              <span className="text-sm font-normal" style={{ color: '#0f172a' }}>{probability}%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-xs font-normal" style={{ color: '#334155' }}>Expected Revenue</span>
              <span className="text-sm font-normal" style={{ color: '#0f172a' }}>
                Rp {expected_revenue.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Assigned User */}
          {user_name && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <User className="h-3 w-3" style={{ color: '#64748b' }} />
                <span className="text-xs font-normal" style={{ color: '#334155' }}>{user_name}</span>
              </div>
            </div>
          )}

          {/* Partner/Company Info */}
          {(partner_name || company_name) && (
            <div className="mt-2">
              <div className="flex items-center gap-2">
                <Building2 className="h-3 w-3" style={{ color: '#64748b' }} />
                <span className="text-xs font-normal" style={{ color: '#334155' }}>
                  {partner_name || company_name}
                </span>
              </div>
            </div>
          )}

          {/* Contact Info */}
          {(phone || email) && (
            <div className="mt-2 space-y-1">
              {phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3" style={{ color: '#64748b' }} />
                  <span className="text-xs font-normal" style={{ color: '#334155' }}>{phone}</span>
                </div>
              )}
              {email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-3 w-3" style={{ color: '#64748b' }} />
                  <span className="text-xs font-normal" style={{ color: '#334155' }}>{email}</span>
                </div>
              )}
            </div>
          )}

          {/* Created Date */}
          {create_date && (
            <div className="mt-2 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <Calendar className="h-3 w-3" style={{ color: '#64748b' }} />
                <span className="text-xs font-normal" style={{ color: '#334155' }}>
                  {format(new Date(create_date), 'MMM dd, yyyy')}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}