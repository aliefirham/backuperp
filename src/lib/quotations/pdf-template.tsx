import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';

interface QuotationPDFProps {
  quotation: any;
}

const styles = StyleSheet.create({
  document: {
    fontSize: 10,
    fontFamily: 'Helvetica',
  },
  page: {
    padding: 30,
  },
  header: {
    marginBottom: 20,
    borderBottom: 2,
    borderColor: '#2563eb',
    paddingBottom: 10,
  },
  companyInfo: {
    marginBottom: 10,
  },
  companyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  companyAddress: {
    fontSize: 9,
    color: '#64748b',
  },
  quotationInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  infoBox: {
    width: '48%',
  },
  infoTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 9,
    color: '#334155',
    marginBottom: 2,
  },
  customerSection: {
    marginBottom: 20,
  },
  table: {
    marginTop: 20,
    border: 1,
    borderColor: '#e2e8f0',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    padding: 8,
    borderBottom: 1,
    borderColor: '#e2e8f0',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 8,
    borderBottom: 1,
    borderColor: '#e2e8f0',
  },
  tableCell: {
    fontSize: 9,
    color: '#334155',
  },
  tableCellBold: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  col1: { width: '5%' },
  col2: { width: '35%' },
  col3: { width: '10%', textAlign: 'right' as const },
  col4: { width: '10%', textAlign: 'right' as const },
  col5: { width: '10%', textAlign: 'right' as const },
  col6: { width: '15%', textAlign: 'right' as const },
  col7: { width: '15%', textAlign: 'right' as const },
  totals: {
    marginTop: 10,
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    padding: 5,
  },
  totalLabel: {
    width: '60%',
    textAlign: 'right' as const,
    fontSize: 9,
    color: '#334155',
    paddingRight: 10,
  },
  totalValue: {
    width: '20%',
    textAlign: 'right' as const,
    fontSize: 9,
    color: '#0f172a',
  },
  grandTotal: {
    backgroundColor: '#f1f5f9',
    padding: 8,
    marginTop: 5,
  },
  grandTotalLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  grandTotalValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  notes: {
    marginTop: 20,
    borderTop: 1,
    borderColor: '#e2e8f0',
    paddingTop: 10,
  },
  notesTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 5,
  },
  notesText: {
    fontSize: 9,
    color: '#64748b',
    lineHeight: 1.4,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    borderTop: 1,
    borderColor: '#e2e8f0',
    paddingTop: 10,
    textAlign: 'center' as const,
    fontSize: 8,
    color: '#94a3b8',
  },
});

const formatCurrency = (amount: number) => {
  return `Rp ${amount.toLocaleString('id-ID')}`;
};

const QuotationPDF: React.FC<QuotationPDFProps> = ({ quotation }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.companyInfo}>
          <Text style={styles.companyName}>
            {quotation.company === 'batari' ? '⚡ BATARI ENERGY' : '🏢 AMI SCIENTIFIC'}
          </Text>
          <Text style={styles.companyAddress}>
            {quotation.company === 'batari' 
              ? 'Batari Energy - Jl. Energy No. 1, Jakarta'
              : 'AMI Scientific - Jl. Scientific No. 123, Jakarta'
            }
          </Text>
          <Text style={styles.companyAddress}>
            {quotation.company === 'batari'
              ? 'Phone: +62 21 9876543 | Email: info@batari.com'
              : 'Phone: +62 21 1234567 | Email: info@amiscientific.com'
            }
          </Text>
        </View>
        
        <View style={styles.quotationInfo}>
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Quotation To:</Text>
            <Text style={styles.infoText}>{quotation.customer_name || 'Customer'}</Text>
            {quotation.customer_email && (
              <Text style={styles.infoText}>{quotation.customer_email}</Text>
            )}
            {quotation.customer_phone && (
              <Text style={styles.infoText}>{quotation.customer_phone}</Text>
            )}
            {quotation.customer_address && (
              <Text style={styles.infoText}>{quotation.customer_address}</Text>
            )}
          </View>
          
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Quotation Details:</Text>
            <Text style={styles.infoText}>Number: {quotation.name}</Text>
            <Text style={styles.infoText}>Date: {quotation.date}</Text>
            <Text style={styles.infoText}>
              Expiration: {quotation.expiration_date || 'N/A'}
            </Text>
            <Text style={styles.infoText}>Status: {quotation.status}</Text>
          </View>
        </View>
      </View>

      {/* Products Table */}
      <View style={styles.table}>
        {/* Header */}
        <View style={styles.tableHeader}>
          <Text style={[styles.tableCellBold, styles.col1]}>No</Text>
          <Text style={[styles.tableCellBold, styles.col2]}>Description</Text>
          <Text style={[styles.tableCellBold, styles.col3]}>Qty</Text>
          <Text style={[styles.tableCellBold, styles.col4]}>Price</Text>
          <Text style={[styles.tableCellBold, styles.col5]}>Disc</Text>
          <Text style={[styles.tableCellBold, styles.col6]}>Subtotal</Text>
          <Text style={[styles.tableCellBold, styles.col7]}>Total</Text>
        </View>
        
        {/* Lines */}
        {quotation.lines && quotation.lines.map((line: any, index: number) => (
          <View key={line.id} style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.col1]}>{index + 1}</Text>
            <Text style={[styles.tableCell, styles.col2]}>
              {line.product_name}
              {line.product_code && `\n(${line.product_code})`}
            </Text>
            <Text style={[styles.tableCell, styles.col3]}>{line.product_uom_qty}</Text>
            <Text style={[styles.tableCell, styles.col4]}>
              {formatCurrency(line.price_unit)}
            </Text>
            <Text style={[styles.tableCell, styles.col5]}>
              {line.discount ? `${line.discount}%` : '-'}
            </Text>
            <Text style={[styles.tableCell, styles.col6]}>
              {formatCurrency(line.price_subtotal)}
            </Text>
            <Text style={[styles.tableCellBold, styles.col7]}>
              {formatCurrency(line.price_total)}
            </Text>
          </View>
        ))}
      </View>

      {/* Totals */}
      <View style={styles.totals}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal:</Text>
          <Text style={styles.totalValue}>{formatCurrency(quotation.amount_untaxed)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tax (11%):</Text>
          <Text style={styles.totalValue}>{formatCurrency(quotation.amount_tax)}</Text>
        </View>
        {quotation.amount_total && quotation.amount_untaxed && (
          <View style={[styles.totalRow, styles.grandTotal]}>
            <Text style={[styles.totalLabel, styles.grandTotalLabel]}>TOTAL:</Text>
            <Text style={[styles.totalValue, styles.grandTotalValue]}>
              {formatCurrency(quotation.amount_total)}
            </Text>
          </View>
        )}
      </View>

      {/* Notes */}
      {quotation.note && (
        <View style={styles.notes}>
          <Text style={styles.notesTitle}>Terms & Conditions:</Text>
          <Text style={styles.notesText}>{quotation.note}</Text>
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text>
          This quotation is valid until {quotation.expiration_date || 'the specified date'}. 
          Generated on {new Date().toLocaleDateString('id-ID')}.
        </Text>
        <Text>Thank you for your business!</Text>
      </View>
    </Page>
  </Document>
);

export default QuotationPDF;
