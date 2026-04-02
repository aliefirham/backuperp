export function generateSampleData(days: number) {
  const data = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Generate revenue (higher on weekdays)
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    const baseRevenue = Math.floor(Math.random() * 45000000) + 5000000;
    const revenue = isWeekend ? baseRevenue : Math.floor(baseRevenue * 1.5);
    
    const sources = ['Shopify', 'Manual Sales', 'Quotations'] as const;
    const source = sources[Math.floor(Math.random() * sources.length)];
    
    data.push({
      date: date.toISOString().split('T')[0],
      revenue,
      orders: Math.floor(Math.random() * 45) + 5,
      source,
    });
  }
  
  return data;
}
