'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCompany } from '@/lib/company-context';
import { Package, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';

interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  min_stock: number;
  sale_price: string;
  status: string;
  unit: string;
}

interface InventoryStats {
  total: number;
  inStock: number;
  outOfStock: number;
  lowStock: number;
  totalValue: number;
}

export default function Inventory() {
  const { activeCompany } = useCompany();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<InventoryStats | null>(null);

  useEffect(() => {
    const fetchInventory = async () => {
      setLoading(true);
      try {
        // Use unified products API
        const response = await fetch(`/api/products?company=${activeCompany}&limit=50`);
        const result = await response.json();
        
        if (result.success) {
          setProducts(result.data.products);
          setStats(result.data.stats);
        } else {
          console.error('Failed to fetch products:', result.error);
          setProducts([]);
          setStats({ total: 0, inStock: 0, outOfStock: 0, lowStock: 0, totalValue: 0 });
        }
      } catch (error) {
        console.error('Error fetching inventory:', error);
        setProducts([]);
        setStats({ total: 0, inStock: 0, outOfStock: 0, lowStock: 0, totalValue: 0 });
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, [activeCompany]);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-normal" style={{ color: '#0f172a' }}>Total Products</CardTitle>
              <Package className="h-5 w-5" style={{ color: '#2563eb' }} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>{stats?.total || 0}</div>
              <p className="text-xs font-normal" style={{ color: '#334155' }}>SKU tracked</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-normal" style={{ color: '#0f172a' }}>In Stock</CardTitle>
              <Package className="h-5 w-5" style={{ color: '#16a34a' }} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>{stats?.inStock || 0}</div>
              <p className="text-xs font-normal" style={{ color: '#334155' }}>Available</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-normal" style={{ color: '#0f172a' }}>Out of Stock</CardTitle>
              <AlertTriangle className="h-5 w-5" style={{ color: '#dc2626' }} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>{stats?.outOfStock || 0}</div>
              <p className="text-xs font-normal" style={{ color: '#334155' }}>To reorder</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-normal" style={{ color: '#0f172a' }}>Low Stock</CardTitle>
              <AlertTriangle className="h-5 w-5" style={{ color: '#f59e0b' }} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold" style={{ color: '#0f172a' }}>{stats?.lowStock || 0}</div>
              <p className="text-xs font-normal" style={{ color: '#334155' }}>Need attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Products Table */}
        <Card className="shadow-sm bg-white" style={{ backgroundColor: '#ffffff' }}>
          <CardHeader>
            <CardTitle className="font-normal" style={{ color: '#0f172a' }}>📦 Products</CardTitle>
            <CardDescription className="font-normal" style={{ color: '#334155' }}>
              {loading ? 'Loading...' : `${products.length} products found`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl font-normal mb-2" style={{ color: '#0f172a' }}>No Products Found</p>
                <p className="font-normal" style={{ color: '#334155' }}>Add products to get started</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>SKU</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Name</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Category</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Stock</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Price</th>
                      <th className="text-left py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-gray-100 hover:bg-slate-50 cursor-pointer">
                        <td className="py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>{product.sku}</td>
                        <td className="py-3 px-4 text-sm font-normal" style={{ color: '#0f172a' }}>{product.name}</td>
                        <td className="py-3 px-4 text-sm font-normal" style={{ color: '#334155' }}>{product.category}</td>
                        <td className="py-3 px-4 text-sm font-normal">
                          <span className={product.quantity <= 0 ? 'text-red-600' : product.quantity <= product.min_stock ? 'text-orange-600' : 'text-green-600'}>
                            {product.quantity} {product.unit}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm font-extrabold" style={{ color: '#0f172a' }}>Rp {parseFloat(product.sale_price).toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-normal ${
                            product.status === 'active' ? 'bg-green-100 text-green-800' :
                            product.status === 'low_stock' ? 'bg-orange-100 text-orange-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {product.status === 'active' ? '✓ Active' : product.status === 'low_stock' ? '⚠️ Low' : '✗ Out'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
