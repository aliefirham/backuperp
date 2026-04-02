'use client';

import Link from 'next/link';
import { Home } from 'lucide-react';

export default function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Top Bar */}

      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <p className="text-xl font-normal mb-2" style={{ color: '#0f172a' }}>Coming Soon</p>
            <p className="font-normal" style={{ color: '#334155' }}>This feature is under development</p>
          </div>
        </div>
      </div>
    </div>
  );
}
