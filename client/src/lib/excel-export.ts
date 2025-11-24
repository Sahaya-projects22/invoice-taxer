import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export interface InvoiceExcelData {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  lineItems: Array<{
    description: string;
    quantity: number;
    price: number;
  }>;
  taxRate: number;
  notes?: string;
}

export function exportInvoiceToExcel(data: InvoiceExcelData) {
  const workbook = XLSX.utils.book_new();

  // Calculate totals
  const subtotal = data.lineItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  const tax = (subtotal * data.taxRate) / 100;
  const total = subtotal + tax;

  // Create invoice header data
  const headerData = [
    ["INVOICE"],
    [],
    ["Invoice Number:", data.invoiceNumber],
    ["Date:", new Date(data.date).toLocaleDateString()],
    ["Due Date:", new Date(data.dueDate).toLocaleDateString()],
    [],
    ["BILL TO:"],
    ["Client:", data.clientName],
    ["Company:", data.clientCompany],
    ["Email:", data.clientEmail],
    [],
    [],
  ];

  // Create line items table
  const lineItemsHeader = [["Description", "Quantity", "Price", "Amount"]];
  const lineItemsData = data.lineItems.map((item) => [
    item.description,
    item.quantity,
    item.price,
    item.quantity * item.price,
  ]);

  // Create totals section
  const totalsData = [
    [],
    ["", "", "Subtotal:", subtotal],
    ["", "", `Tax (${data.taxRate}%):`, tax],
    ["", "", "Total:", total],
  ];

  // Add notes if present
  const notesData = data.notes
    ? [[], [], ["NOTES:"], [data.notes]]
    : [];

  // Combine all data
  const worksheetData = [
    ...headerData,
    ...lineItemsHeader,
    ...lineItemsData,
    ...totalsData,
    ...notesData,
  ];

  // Create worksheet
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  // Set column widths
  worksheet["!cols"] = [
    { wch: 40 }, // Description
    { wch: 12 }, // Quantity
    { wch: 12 }, // Price
    { wch: 12 }, // Amount
  ];

  // Style the invoice title (A1)
  if (worksheet["A1"]) {
    worksheet["A1"].s = {
      font: { bold: true, sz: 18 },
      alignment: { horizontal: "left" },
    };
  }

  // Add worksheet to workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Invoice");

  // Generate buffer and save
  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });
  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  saveAs(blob, `${data.invoiceNumber}.xlsx`);
}

export interface InvoicesListExcelData {
  invoices: Array<{
    number: string;
    client: string;
    date: string;
    dueDate: string;
    amount: number;
    status: string;
  }>;
}

export function exportInvoicesListToExcel(data: InvoicesListExcelData) {
  const workbook = XLSX.utils.book_new();

  // Create header row
  const worksheetData = [
    ["Invoice Number", "Client", "Invoice Date", "Due Date", "Amount", "Status"],
    ...data.invoices.map((invoice) => [
      invoice.number,
      invoice.client,
      new Date(invoice.date).toLocaleDateString(),
      new Date(invoice.dueDate).toLocaleDateString(),
      invoice.amount,
      invoice.status.toUpperCase(),
    ]),
  ];

  // Create worksheet
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  // Set column widths
  worksheet["!cols"] = [
    { wch: 18 }, // Invoice Number
    { wch: 25 }, // Client
    { wch: 15 }, // Invoice Date
    { wch: 15 }, // Due Date
    { wch: 15 }, // Amount
    { wch: 12 }, // Status
  ];

  // Add worksheet to workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Invoices");

  // Generate buffer and save
  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });
  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  saveAs(blob, `invoices-${new Date().toISOString().split("T")[0]}.xlsx`);
}

export interface ClientsListExcelData {
  clients: Array<{
    name: string;
    company: string;
    email: string;
    phone: string;
    totalInvoices: number;
    totalAmount: number;
  }>;
}

export function exportClientsToExcel(data: ClientsListExcelData) {
  const workbook = XLSX.utils.book_new();

  // Create header row
  const worksheetData = [
    ["Name", "Company", "Email", "Phone", "Total Invoices", "Total Amount"],
    ...data.clients.map((client) => [
      client.name,
      client.company,
      client.email,
      client.phone,
      client.totalInvoices,
      client.totalAmount,
    ]),
  ];

  // Create worksheet
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  // Set column widths
  worksheet["!cols"] = [
    { wch: 20 }, // Name
    { wch: 25 }, // Company
    { wch: 30 }, // Email
    { wch: 18 }, // Phone
    { wch: 15 }, // Total Invoices
    { wch: 15 }, // Total Amount
  ];

  // Add worksheet to workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Clients");

  // Generate buffer and save
  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });
  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  saveAs(blob, `clients-${new Date().toISOString().split("T")[0]}.xlsx`);
}
