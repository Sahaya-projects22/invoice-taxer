import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

Font.register({
  family: "Inter",
  fonts: [
    { src: "https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2" },
    { src: "https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYAZ9hiA.woff2", fontWeight: 600 },
    { src: "https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hiA.woff2", fontWeight: 700 },
  ],
});

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Inter",
    fontSize: 10,
    color: "#1a1a1a",
  },
  header: {
    marginBottom: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  companyInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 24,
    fontWeight: 700,
    color: "#1e40af",
    marginBottom: 8,
  },
  companyDetails: {
    fontSize: 9,
    color: "#666",
    lineHeight: 1.4,
  },
  invoiceTitle: {
    fontSize: 32,
    fontWeight: 700,
    color: "#1a1a1a",
    textAlign: "right",
  },
  invoiceNumber: {
    fontSize: 10,
    color: "#666",
    textAlign: "right",
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 600,
    marginBottom: 8,
    color: "#1a1a1a",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  clientBox: {
    flex: 1,
    marginRight: 20,
  },
  datesBox: {
    flex: 1,
  },
  label: {
    fontSize: 9,
    color: "#666",
    marginBottom: 4,
  },
  value: {
    fontSize: 11,
    color: "#1a1a1a",
    marginBottom: 2,
  },
  table: {
    marginTop: 20,
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
    padding: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  tableRow: {
    flexDirection: "row",
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  tableColHeader: {
    fontSize: 9,
    fontWeight: 600,
    color: "#1a1a1a",
    textTransform: "uppercase",
  },
  tableCol: {
    fontSize: 10,
    color: "#1a1a1a",
  },
  descriptionCol: {
    flex: 3,
  },
  quantityCol: {
    flex: 1,
    textAlign: "center",
  },
  priceCol: {
    flex: 1,
    textAlign: "right",
  },
  amountCol: {
    flex: 1,
    textAlign: "right",
  },
  totalsSection: {
    marginTop: 20,
    alignItems: "flex-end",
  },
  totalsBox: {
    width: 250,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  totalLabel: {
    fontSize: 10,
    color: "#666",
  },
  totalValue: {
    fontSize: 10,
    fontWeight: 600,
    color: "#1a1a1a",
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 8,
    backgroundColor: "#f3f4f6",
    borderRadius: 4,
    marginTop: 4,
  },
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: 700,
    color: "#1a1a1a",
  },
  grandTotalValue: {
    fontSize: 12,
    fontWeight: 700,
    color: "#1e40af",
  },
  notesSection: {
    marginTop: 30,
    padding: 12,
    backgroundColor: "#f9fafb",
    borderRadius: 4,
  },
  notesTitle: {
    fontSize: 10,
    fontWeight: 600,
    marginBottom: 6,
    color: "#1a1a1a",
  },
  notesText: {
    fontSize: 9,
    color: "#666",
    lineHeight: 1.5,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 8,
    color: "#999",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    paddingTop: 10,
  },
});

export interface InvoicePDFData {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  clientAddress?: string;
  lineItems: Array<{
    description: string;
    quantity: number;
    price: number;
  }>;
  taxRate: number;
  notes?: string;
  companyName?: string;
  companyEmail?: string;
  companyPhone?: string;
  companyAddress?: string;
}

export function InvoicePDF({ data }: { data: InvoicePDFData }) {
  const subtotal = data.lineItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  const tax = (subtotal * data.taxRate) / 100;
  const total = subtotal + tax;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.companyInfo}>
            <Text style={styles.companyName}>
              {data.companyName || "FinanceFlow"}
            </Text>
            <Text style={styles.companyDetails}>
              {data.companyEmail || "hello@financeflow.com"}
            </Text>
            <Text style={styles.companyDetails}>
              {data.companyPhone || "+1 (555) 000-0000"}
            </Text>
            {data.companyAddress && (
              <Text style={styles.companyDetails}>{data.companyAddress}</Text>
            )}
          </View>
          <View>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <Text style={styles.invoiceNumber}>{data.invoiceNumber}</Text>
          </View>
        </View>

        {/* Client and Date Info */}
        <View style={styles.row}>
          <View style={styles.clientBox}>
            <Text style={styles.sectionTitle}>Bill To</Text>
            <Text style={styles.value}>{data.clientName}</Text>
            <Text style={styles.value}>{data.clientCompany}</Text>
            <Text style={styles.label}>{data.clientEmail}</Text>
            {data.clientAddress && (
              <Text style={styles.label}>{data.clientAddress}</Text>
            )}
          </View>
          <View style={styles.datesBox}>
            <View style={{ marginBottom: 12 }}>
              <Text style={styles.label}>Invoice Date</Text>
              <Text style={styles.value}>{formatDate(data.date)}</Text>
            </View>
            <View>
              <Text style={styles.label}>Due Date</Text>
              <Text style={styles.value}>{formatDate(data.dueDate)}</Text>
            </View>
          </View>
        </View>

        {/* Line Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableColHeader, styles.descriptionCol]}>
              Description
            </Text>
            <Text style={[styles.tableColHeader, styles.quantityCol]}>
              Quantity
            </Text>
            <Text style={[styles.tableColHeader, styles.priceCol]}>
              Price
            </Text>
            <Text style={[styles.tableColHeader, styles.amountCol]}>
              Amount
            </Text>
          </View>
          {data.lineItems.map((item, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCol, styles.descriptionCol]}>
                {item.description}
              </Text>
              <Text style={[styles.tableCol, styles.quantityCol]}>
                {item.quantity}
              </Text>
              <Text style={[styles.tableCol, styles.priceCol]}>
                {formatCurrency(item.price)}
              </Text>
              <Text style={[styles.tableCol, styles.amountCol]}>
                {formatCurrency(item.quantity * item.price)}
              </Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsSection}>
          <View style={styles.totalsBox}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>{formatCurrency(subtotal)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Tax ({data.taxRate}%)</Text>
              <Text style={styles.totalValue}>{formatCurrency(tax)}</Text>
            </View>
            <View style={styles.grandTotalRow}>
              <Text style={styles.grandTotalLabel}>Total</Text>
              <Text style={styles.grandTotalValue}>
                {formatCurrency(total)}
              </Text>
            </View>
          </View>
        </View>

        {/* Notes */}
        {data.notes && (
          <View style={styles.notesSection}>
            <Text style={styles.notesTitle}>Notes</Text>
            <Text style={styles.notesText}>{data.notes}</Text>
          </View>
        )}

        {/* Footer */}
        <Text style={styles.footer}>
          Thank you for your business! Payment is due by {formatDate(data.dueDate)}
        </Text>
      </Page>
    </Document>
  );
}
