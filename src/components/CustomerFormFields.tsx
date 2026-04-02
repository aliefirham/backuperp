'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface CustomerFormFieldsProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function CustomerFormFields({ formData, setFormData }: CustomerFormFieldsProps) {
  const handleInputChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
        <CardContent className="p-6">
          <h3 className="text-lg font-normal mb-4" style={{ color: '#0f172a' }}>Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="font-normal" style={{ color: '#0f172a' }}>Customer Name *</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter customer name"
                className="font-normal"
                style={{ color: '#0f172a' }}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="company_type" className="font-normal" style={{ color: '#0f172a' }}>Type</Label>
              <Select 
                value={formData.company_type || 'company'}
                onValueChange={(value) => handleSelectChange('company_type', value)}
              >
                <SelectTrigger className="font-normal" style={{ color: '#0f172a' }}>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="company">Company</SelectItem>
                  <SelectItem value="person">Individual</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Address Information */}
      <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
        <CardContent className="p-6">
          <h3 className="text-lg font-normal mb-4" style={{ color: '#0f172a' }}>Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="street" className="font-normal" style={{ color: '#0f172a' }}>Street</Label>
              <Input
                id="street"
                value={formData.street || ''}
                onChange={(e) => handleInputChange('street', e.target.value)}
                placeholder="Street address"
                className="font-normal"
                style={{ color: '#0f172a' }}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="city" className="font-normal" style={{ color: '#0f172a' }}>City</Label>
              <Input
                id="city"
                value={formData.city || ''}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="City"
                className="font-normal"
                style={{ color: '#0f172a' }}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="country" className="font-normal" style={{ color: '#0f172a' }}>Country</Label>
              <Select 
                value={formData.country || 'ID'}
                onValueChange={(value) => handleSelectChange('country', value)}
              >
                <SelectTrigger className="font-normal" style={{ color: '#0f172a' }}>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ID">Indonesia</SelectItem>
                  <SelectItem value="SG">Singapore</SelectItem>
                  <SelectItem value="MY">Malaysia</SelectItem>
                  <SelectItem value="TH">Thailand</SelectItem>
                  <SelectItem value="VN">Vietnam</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
        <CardContent className="p-6">
          <h3 className="text-lg font-normal mb-4" style={{ color: '#0f172a' }}>Contact Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="font-normal" style={{ color: '#0f172a' }}>Phone</Label>
              <Input
                id="phone"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="Phone number"
                className="font-normal"
                style={{ color: '#0f172a' }}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="font-normal" style={{ color: '#0f172a' }}>Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Email address"
                className="font-normal"
                style={{ color: '#0f172a' }}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="website" className="font-normal" style={{ color: '#0f172a' }}>Website</Label>
              <Input
                id="website"
                value={formData.website || ''}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="Website URL"
                className="font-normal"
                style={{ color: '#0f172a' }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sales & Accounting Information */}
      <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
        <CardContent className="p-6">
          <h3 className="text-lg font-normal mb-4" style={{ color: '#0f172a' }}>Sales & Accounting</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="salesperson" className="font-normal" style={{ color: '#0f172a' }}>Salesperson</Label>
              <Select 
                value={formData.salesperson || ''}
                onValueChange={(value) => handleSelectChange('salesperson', value)}
              >
                <SelectTrigger className="font-normal" style={{ color: '#0f172a' }}>
                  <SelectValue placeholder="Select salesperson" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Alief Irham</SelectItem>
                  <SelectItem value="2">Bany</SelectItem>
                  <SelectItem value="3">Sales Team</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="payment_terms" className="font-normal" style={{ color: '#0f172a' }}>Payment Terms</Label>
              <Select 
                value={formData.payment_terms || 'net_30'}
                onValueChange={(value) => handleSelectChange('payment_terms', value)}
              >
                <SelectTrigger className="font-normal" style={{ color: '#0f172a' }}>
                  <SelectValue placeholder="Select payment terms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="net_30">Net 30 Days</SelectItem>
                  <SelectItem value="net_15">Net 15 Days</SelectItem>
                  <SelectItem value="cash">Cash on Delivery</SelectItem>
                  <SelectItem value="prepaid">Prepaid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="vat" className="font-normal" style={{ color: '#0f172a' }}>Tax ID / VAT</Label>
              <Input
                id="vat"
                value={formData.vat || ''}
                onChange={(e) => handleInputChange('vat', e.target.value)}
                placeholder="Tax identification number"
                className="font-normal"
                style={{ color: '#0f172a' }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}