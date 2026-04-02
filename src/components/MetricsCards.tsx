import { TrendingUp, ShoppingCart, Calendar, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface MetricsCardsProps {
  totalRevenue: number;
  totalOrders: number;
  dailyAvg: number;
  avgOrderValue: number;
  days: number;
}

export function MetricsCards({ totalRevenue, totalOrders, dailyAvg, avgOrderValue, days }: MetricsCardsProps) {
  const formatCurrency = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const metrics = [
    {
      title: '💰 Total Omset',
      value: formatCurrency(totalRevenue),
      delta: `${days} hari`,
      icon: TrendingUp,
      color: 'text-blue-600',
    },
    {
      title: '📦 Total Orders',
      value: totalOrders.toLocaleString('id-ID'),
      delta: `Avg ${(totalOrders / days).toFixed(1)}/hari`,
      icon: ShoppingCart,
      color: 'text-green-600',
    },
    {
      title: '📊 Rata-rata/Hari',
      value: formatCurrency(dailyAvg),
      delta: 'Daily Average',
      icon: Calendar,
      color: 'text-purple-600',
    },
    {
      title: '🎯 Avg Order Value',
      value: formatCurrency(avgOrderValue),
      delta: 'Per Order',
      icon: Tag,
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {metric.title}
            </CardTitle>
            <metric.icon className={`h-5 w-5 ${metric.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p className="text-xs text-gray-500 mt-1">{metric.delta}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
