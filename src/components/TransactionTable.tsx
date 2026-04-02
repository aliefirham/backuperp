interface TransactionTableProps {
  data: Array<{
    date: string;
    revenue: number;
    orders: number;
    source: string;
  }>;
}

export function TransactionTable({ data }: TransactionTableProps) {
  const formatCurrency = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case 'Shopify':
        return 'bg-green-100 text-green-800';
      case 'Manual Sales':
        return 'bg-blue-100 text-blue-800';
      case 'Quotations':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Revenue</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Orders</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Source</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4 text-sm text-gray-900">
                {new Date(item.date).toLocaleDateString('id-ID', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </td>
              <td className="py-3 px-4 text-sm font-medium text-gray-900">
                {formatCurrency(item.revenue)}
              </td>
              <td className="py-3 px-4 text-sm text-gray-600">
                {item.orders}
              </td>
              <td className="py-3 px-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSourceColor(item.source)}`}>
                  {item.source}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
