'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SalesApp() {
  const router = useRouter();
  
  useEffect(() => {
    // Redirect to Quotations page
    router.push('/apps/sales/quotations');
  }, [router]);
  
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f1f5f9' }}>
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="font-normal" style={{ color: '#334155' }}>Redirecting to Quotations...</p>
      </div>
    </div>
  );
}
