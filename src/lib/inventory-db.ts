/**
 * AMI Scientific Inventory Database
 * Format: Combined Odoo + Mekari Jurnal structure
 * 
 * Odoo Fields: product.template, product.product, stock.quant
 * Mekari Fields: accounting integration (cost, price, tax, category)
 */

export interface InventoryItem {
  // Odoo: product.template
  id: number;
  name: string;
  description: string;
  type: 'product' | 'service' | 'consumable';
  
  // Odoo: product.product
  sku: string;
  barcode: string;
  variant: string;
  
  // Mekari: Product Info
  category: string;
  subcategory: string;
  brand: string;
  supplier: string;
  
  // Odoo: stock.quant
  quantity: number;
  reservedQuantity: number;
  virtualQuantity: number; // quantity - reserved
  minStock: number;
  maxStock: number;
  location: string;
  
  // Mekari: Pricing & Accounting
  costPrice: number; // Modal (IDR)
  listPrice: number; // End User Price (IDR)
  salePrice: number; // Selling Price (IDR)
  currency: 'IDR' | 'USD' | 'EUR';
  taxId: string; // PPh/PPN reference
  hsCode: string; // HS Code for customs
  
  // Mekari: Profit Tracking
  profitMargin: number; // Percentage
  profitAmount: number; // IDR
  
  // Odoo: Supplier Info
  supplierCode: string;
  supplierPrice: number;
  leadTime: number; // days
  
  // Metadata
  status: 'active' | 'inactive' | 'need_confirmation' | 'discontinued';
  lastUpdated: string;
  lastCounted: string;
  reorderPoint: number;
}

// Real data from CORRTEST_PRICE_LIST_2026.csv
// Combined with Odoo + Mekari structure
export const inventoryDB: InventoryItem[] = [
  {
    id: 1,
    name: 'Corrtest CS2350M - Advanced Corrosion Monitoring System',
    description: 'High-end corrosion monitoring and testing equipment with advanced features',
    type: 'product',
    sku: 'CORR-CS2350M',
    barcode: '8991234567890',
    variant: 'Standard',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 5,
    reservedQuantity: 1,
    virtualQuantity: 4,
    minStock: 2,
    maxStock: 10,
    location: 'Warehouse A-01',
    costPrice: 147973950,
    listPrice: 196869690,
    salePrice: 196869690,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 48895740,
    supplierCode: 'CS2350M',
    supplierPrice: 7569,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-15',
    reorderPoint: 3,
  },
  {
    id: 2,
    name: 'Corrtest CS2150M - Portable Corrosion Tester',
    description: 'Portable corrosion testing equipment for field applications',
    type: 'product',
    sku: 'CORR-CS2150M',
    barcode: '8991234567891',
    variant: 'Standard',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 8,
    reservedQuantity: 2,
    virtualQuantity: 6,
    minStock: 3,
    maxStock: 15,
    location: 'Warehouse A-02',
    costPrice: 134894999,
    listPrice: 179469000,
    salePrice: 179469000,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 44574000,
    supplierCode: 'CS2150M',
    supplierPrice: 6900,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-15',
    reorderPoint: 4,
  },
  {
    id: 3,
    name: 'Corrtest CS350M - Compact Corrosion Monitor',
    description: 'Compact and efficient corrosion monitoring solution',
    type: 'product',
    sku: 'CORR-CS350M',
    barcode: '8991234567892',
    variant: 'Standard',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 6,
    reservedQuantity: 0,
    virtualQuantity: 6,
    minStock: 2,
    maxStock: 10,
    location: 'Warehouse A-03',
    costPrice: 124904950,
    listPrice: 166177890,
    salePrice: 166177890,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 41272940,
    supplierCode: 'CS350M',
    supplierPrice: 6389,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-14',
    reorderPoint: 3,
  },
  {
    id: 4,
    name: 'Corrtest CS310M - Standard Corrosion Tester',
    description: 'Standard corrosion testing equipment for general applications',
    type: 'product',
    sku: 'CORR-CS310M',
    barcode: '8991234567893',
    variant: 'Standard',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 10,
    reservedQuantity: 1,
    virtualQuantity: 9,
    minStock: 3,
    maxStock: 15,
    location: 'Warehouse A-04',
    costPrice: 95404000,
    listPrice: 126928800,
    salePrice: 126928800,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 31524800,
    supplierCode: 'CS310M',
    supplierPrice: 4880,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-16',
    reorderPoint: 4,
  },
  {
    id: 5,
    name: 'Corrtest CS300M - Basic Corrosion Monitor',
    description: 'Entry-level corrosion monitoring solution',
    type: 'product',
    sku: 'CORR-CS300M',
    barcode: '8991234567894',
    variant: 'Standard',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 12,
    reservedQuantity: 2,
    virtualQuantity: 10,
    minStock: 4,
    maxStock: 20,
    location: 'Warehouse A-05',
    costPrice: 78160900,
    listPrice: 103987980,
    salePrice: 103987980,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 25827080,
    supplierCode: 'CS300M',
    supplierPrice: 3998,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-16',
    reorderPoint: 5,
  },
  {
    id: 6,
    name: 'Corrtest CS150M - Portable Mini Tester',
    description: 'Compact portable corrosion tester (Price needs confirmation)',
    type: 'product',
    sku: 'CORR-CS150M',
    barcode: '8991234567895',
    variant: 'Standard',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 3,
    reservedQuantity: 0,
    virtualQuantity: 3,
    minStock: 2,
    maxStock: 8,
    location: 'Warehouse A-06',
    costPrice: 56401750,
    listPrice: 75038850,
    salePrice: 75038850,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 18637100,
    supplierCode: 'CS150M',
    supplierPrice: 2885,
    leadTime: 45,
    status: 'need_confirmation',
    lastUpdated: '2026-03-13',
    lastCounted: '2026-03-10',
    reorderPoint: 3,
  },
  {
    id: 7,
    name: 'Corrtest CS120M - Economy Tester',
    description: 'Economy corrosion testing solution (Price needs confirmation)',
    type: 'product',
    sku: 'CORR-CS120M',
    barcode: '8991234567896',
    variant: 'Standard',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 5,
    reservedQuantity: 1,
    virtualQuantity: 4,
    minStock: 2,
    maxStock: 10,
    location: 'Warehouse A-07',
    costPrice: 46920000,
    listPrice: 62424000,
    salePrice: 62424000,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 15504000,
    supplierCode: 'CS120M',
    supplierPrice: 2400,
    leadTime: 45,
    status: 'need_confirmation',
    lastUpdated: '2026-03-13',
    lastCounted: '2026-03-10',
    reorderPoint: 3,
  },
  {
    id: 8,
    name: 'Corrtest CS100E (with EIS) - Electrochemical Tester',
    description: 'Advanced electrochemical corrosion tester with EIS capability (Price needs confirmation)',
    type: 'product',
    sku: 'CORR-CS100E-EIS',
    barcode: '8991234567897',
    variant: 'With EIS',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 4,
    reservedQuantity: 0,
    virtualQuantity: 4,
    minStock: 2,
    maxStock: 8,
    location: 'Warehouse A-08',
    costPrice: 64417250,
    listPrice: 85702950,
    salePrice: 85702950,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 21285700,
    supplierCode: 'CS100E',
    supplierPrice: 3295,
    leadTime: 45,
    status: 'need_confirmation',
    lastUpdated: '2026-03-13',
    lastCounted: '2026-03-10',
    reorderPoint: 3,
  },
  {
    id: 9,
    name: 'Corrtest CS100 (without EIS) - Basic Electrochemical Tester',
    description: 'Basic electrochemical corrosion tester (Price needs confirmation)',
    type: 'product',
    sku: 'CORR-CS100',
    barcode: '8991234567898',
    variant: 'Without EIS',
    category: 'Equipment',
    subcategory: 'Corrosion Testing',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 6,
    reservedQuantity: 1,
    virtualQuantity: 5,
    minStock: 3,
    maxStock: 12,
    location: 'Warehouse A-09',
    costPrice: 40761750,
    listPrice: 54230850,
    salePrice: 54230850,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 13469100,
    supplierCode: 'CS100',
    supplierPrice: 2085,
    leadTime: 45,
    status: 'need_confirmation',
    lastUpdated: '2026-03-13',
    lastCounted: '2026-03-10',
    reorderPoint: 4,
  },
  {
    id: 10,
    name: 'Corrtest Option A - Premium Package',
    description: 'Premium corrosion testing package with full accessories',
    type: 'product',
    sku: 'CORR-OPT-A',
    barcode: '8991234567899',
    variant: 'Option A',
    category: 'Package',
    subcategory: 'Testing Packages',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 3,
    reservedQuantity: 0,
    virtualQuantity: 3,
    minStock: 1,
    maxStock: 5,
    location: 'Warehouse B-01',
    costPrice: 170867000,
    listPrice: 227327400,
    salePrice: 227327400,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 56460400,
    supplierCode: 'OPT-A',
    supplierPrice: 8740,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-15',
    reorderPoint: 2,
  },
  {
    id: 11,
    name: 'Corrtest Option B - Professional Package',
    description: 'Professional corrosion testing package',
    type: 'product',
    sku: 'CORR-OPT-B',
    barcode: '8991234567900',
    variant: 'Option B',
    category: 'Package',
    subcategory: 'Testing Packages',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 2,
    reservedQuantity: 0,
    virtualQuantity: 2,
    minStock: 1,
    maxStock: 5,
    location: 'Warehouse B-02',
    costPrice: 202968100,
    listPrice: 270035820,
    salePrice: 270035820,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 67067720,
    supplierCode: 'OPT-B',
    supplierPrice: 10382,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-15',
    reorderPoint: 2,
  },
  {
    id: 12,
    name: 'Corrtest Option C - Enterprise Package',
    description: 'Enterprise-grade corrosion testing solution',
    type: 'product',
    sku: 'CORR-OPT-C',
    barcode: '8991234567901',
    variant: 'Option C',
    category: 'Package',
    subcategory: 'Testing Packages',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 2,
    reservedQuantity: 1,
    virtualQuantity: 1,
    minStock: 1,
    maxStock: 4,
    location: 'Warehouse B-03',
    costPrice: 239350650,
    listPrice: 318440430,
    salePrice: 318440430,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 79089780,
    supplierCode: 'OPT-C',
    supplierPrice: 12243,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-15',
    reorderPoint: 2,
  },
  {
    id: 13,
    name: 'Corrtest Option D - Ultimate Package',
    description: 'Ultimate corrosion testing solution with all accessories',
    type: 'product',
    sku: 'CORR-OPT-D',
    barcode: '8991234567902',
    variant: 'Option D',
    category: 'Package',
    subcategory: 'Testing Packages',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 1,
    reservedQuantity: 0,
    virtualQuantity: 1,
    minStock: 1,
    maxStock: 3,
    location: 'Warehouse B-04',
    costPrice: 314266250,
    listPrice: 418110750,
    salePrice: 418110750,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.80.90',
    profitMargin: 24.8,
    profitAmount: 103844500,
    supplierCode: 'OPT-D',
    supplierPrice: 16075,
    leadTime: 45,
    status: 'active',
    lastUpdated: '2026-03-17',
    lastCounted: '2026-03-15',
    reorderPoint: 1,
  },
  {
    id: 14,
    name: 'Corrtest Additional Accessories',
    description: 'Additional accessories and spare parts (Price needs confirmation)',
    type: 'consumable',
    sku: 'CORR-ADD-ACC',
    barcode: '8991234567903',
    variant: 'Standard',
    category: 'Accessories',
    subcategory: 'Spare Parts',
    brand: 'Corrtest',
    supplier: 'Corrtest Instruments',
    quantity: 50,
    reservedQuantity: 5,
    virtualQuantity: 45,
    minStock: 10,
    maxStock: 100,
    location: 'Warehouse C-01',
    costPrice: 39100000,
    listPrice: 52020000,
    salePrice: 52020000,
    currency: 'IDR',
    taxId: 'PPN-11',
    hsCode: '9031.90.00',
    profitMargin: 24.8,
    profitAmount: 12920000,
    supplierCode: 'ADD-ACC',
    supplierPrice: 2000,
    leadTime: 30,
    status: 'need_confirmation',
    lastUpdated: '2026-03-13',
    lastCounted: '2026-03-10',
    reorderPoint: 15,
  },
];

// Helper functions
export function getAllItems(): InventoryItem[] {
  return inventoryDB;
}

export function getItemBySKU(sku: string): InventoryItem | undefined {
  return inventoryDB.find(item => item.sku === sku);
}

export function getItemById(id: number): InventoryItem | undefined {
  return inventoryDB.find(item => item.id === id);
}

export function getItemsByCategory(category: string): InventoryItem[] {
  return inventoryDB.filter(item => item.category === category);
}

export function getItemsByStatus(status: InventoryItem['status']): InventoryItem[] {
  return inventoryDB.filter(item => item.status === status);
}

export function getLowStockItems(): InventoryItem[] {
  return inventoryDB.filter(item => item.virtualQuantity < item.minStock);
}

export function getActiveItems(): InventoryItem[] {
  return inventoryDB.filter(item => item.status === 'active');
}

export function getInventorySummary() {
  const totalItems = inventoryDB.length;
  const totalValue = inventoryDB.reduce((sum, item) => sum + (item.quantity * item.costPrice), 0);
  const totalSaleValue = inventoryDB.reduce((sum, item) => sum + (item.quantity * item.salePrice), 0);
  const totalProfit = inventoryDB.reduce((sum, item) => sum + (item.profitAmount * item.quantity), 0);
  const lowStockCount = getLowStockItems().length;
  const needConfirmationCount = getItemsByStatus('need_confirmation').length;
  
  const byCategory = inventoryDB.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return {
    totalItems,
    totalValue,
    totalSaleValue,
    totalProfit,
    lowStockCount,
    needConfirmationCount,
    byCategory,
  };
}

export function searchInventory(query: string): InventoryItem[] {
  const lowerQuery = query.toLowerCase();
  return inventoryDB.filter(item => 
    item.name.toLowerCase().includes(lowerQuery) ||
    item.sku.toLowerCase().includes(lowerQuery) ||
    item.description.toLowerCase().includes(lowerQuery) ||
    item.brand.toLowerCase().includes(lowerQuery)
  );
}
