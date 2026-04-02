import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface RevenueBySourceChartProps {
  data: Array<{
    source: string;
    revenue: number;
  }>;
}

export function RevenueBySourceChart({ data }: RevenueBySourceChartProps) {
  const sourceData = data.reduce((acc, item) => {
    acc[item.source] = (acc[item.source] || 0) + item.revenue;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(sourceData).map(([name, value]) => ({
    name,
    value,
  }));

  const COLORS = ['#2563eb', '#16a34a', '#dc2626', '#9333ea'];

  return (
    <div className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <XAxis dataKey="name" />
          <YAxis 
            tickFormatter={(value) => `Rp ${(value / 1000000).toFixed(1)}M`}
          />
          <Tooltip 
            formatter={(value) => [`Rp ${Number(value).toLocaleString('id-ID')}`, 'Revenue']}
          />
          <Bar dataKey="value" fill="#2563eb">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
