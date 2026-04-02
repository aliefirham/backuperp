/**
 * Helper function to add SalesNavigation to pages
 * Run this to update all Sales pages
 */

const fs = require('fs');
const path = require('path');

const salesPages = [
  'src/app/apps/sales/quotations/new/page.tsx',
  'src/app/apps/sales/quotations/list/page.tsx',
  'src/app/apps/sales/quotations/edit/[id]/page.tsx',
  'src/app/apps/sales/orders/page.tsx',
  'src/app/apps/sales/products/page.tsx',
  'src/app/apps/sales/reports/page.tsx',
  'src/app/apps/sales/reports/sales/page.tsx',
  'src/app/apps/sales/reports/salespersons/page.tsx',
  'src/app/apps/sales/reports/products/page.tsx',
  'src/app/apps/sales/reports/customers/page.tsx',
  'src/app/apps/sales/customers/new/page.tsx',
  'src/app/apps/sales/teams/page.tsx',
  'src/app/apps/sales/to-invoice/page.tsx',
  'src/app/apps/sales/upsell/page.tsx',
  'src/app/apps/sales/pricelists/page.tsx',
];

const importToAdd = "import SalesNavigation from '@/components/SalesNavigation';\n";
const navToAdd = `\n      {/* Sales Navigation with Dropdowns */}\n      <SalesNavigation />\n`;

salesPages.forEach(pagePath => {
  const fullPath = path.join(__dirname, '..', pagePath);
  
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Check if already has SalesNavigation
    if (!content.includes('SalesNavigation')) {
      // Add import
      if (content.includes("import { usePathname } from 'next/navigation';")) {
        content = content.replace(
          "import { usePathname } from 'next/navigation';",
          "import { usePathname } from 'next/navigation';\nimport SalesNavigation from '@/components/SalesNavigation';"
        );
      } else if (content.includes("import { useState } from 'react';")) {
        content = content.replace(
          "import { useState } from 'react';",
          "import { useState } from 'react';\nimport SalesNavigation from '@/components/SalesNavigation';"
        );
      } else if (content.includes('return (')) {
        // Add import at top
        content = importToAdd + content;
      }
      
      // Add navigation component after header/top-bar
      if (content.includes('</header>')) {
        content = content.replace('</header>', '</header>' + navToAdd);
      } else if (content.includes('sticky top-0 z-10">')) {
        // Find the closing div of top bar
        const regex = /(<div className="max-w-7xl mx-auto px-6 py-4">[\s\S]*?<\/div>\s*<\/div>)/;
        if (regex.test(content)) {
          content = content.replace(regex, '$1' + navToAdd);
        }
      }
      
      fs.writeFileSync(fullPath, content);
      console.log(`✅ Updated: ${pagePath}`);
    } else {
      console.log(`⏭️  Already has SalesNavigation: ${pagePath}`);
    }
  } else {
    console.log(`❌ File not found: ${pagePath}`);
  }
});

console.log('\n✅ Done updating all Sales pages!');
