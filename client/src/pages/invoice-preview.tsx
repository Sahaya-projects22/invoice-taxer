import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InvoiceDownloadButtons } from "@/components/invoice-download-buttons";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Building2, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function InvoicePreview() {
  const invoiceData = {
    invoiceNumber: "INV-001",
    date: "2024-11-20",
    dueDate: "2024-12-20",
    clientName: "John Smith",
    clientCompany: "Acme Corporation",
    clientEmail: "john@acme.com",
    clientAddress: "123 Business St, Suite 100, New York, NY 10001",
    lineItems: [
      { description: "Web Development Services - Frontend Development", quantity: 40, price: 125 },
      { description: "UI/UX Design - Wireframes and Prototypes", quantity: 20, price: 150 },
      { description: "Consulting - Technical Architecture Review", quantity: 5, price: 200 },
    ],
    taxRate: 10,
    notes: "Payment is due within 30 days. Late payments may incur additional fees. Thank you for your business!",
    companyName: "FinanceFlow",
    companyEmail: "hello@financeflow.com",
    companyPhone: "+1 (555) 000-0000",
    companyAddress: "456 Business Ave, Suite 200, San Francisco, CA 94105",
  };

  const subtotal = invoiceData.lineItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  const tax = (subtotal * invoiceData.taxRate) / 100;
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
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <Link href="/invoices">
          <Button variant="ghost" size="sm" className="mb-4" data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Invoices
          </Button>
        </Link>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-semibold">Invoice Preview</h1>
            <p className="text-muted-foreground mt-1">
              Review and download invoice
            </p>
          </div>
          <InvoiceDownloadButtons invoiceData={invoiceData} />
        </div>
      </div>

      <Card>
        <CardHeader className="pb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="h-5 w-5 text-primary" />
                <CardTitle className="text-2xl">{invoiceData.companyName}</CardTitle>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-3 w-3" />
                  {invoiceData.companyEmail}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3" />
                  {invoiceData.companyPhone}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3" />
                  {invoiceData.companyAddress}
                </div>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-4xl font-bold">INVOICE</h2>
              <p className="text-lg text-muted-foreground mt-1">
                {invoiceData.invoiceNumber}
              </p>
              <Badge className="mt-2">Paid</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Bill To:</h3>
              <div className="space-y-1 text-sm">
                <p className="font-medium">{invoiceData.clientName}</p>
                <p>{invoiceData.clientCompany}</p>
                <p className="text-muted-foreground">{invoiceData.clientEmail}</p>
                <p className="text-muted-foreground text-xs">{invoiceData.clientAddress}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Invoice Date:</span>
                <span className="font-medium">{formatDate(invoiceData.date)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Due Date:</span>
                <span className="font-medium">{formatDate(invoiceData.dueDate)}</span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <div className="grid grid-cols-12 gap-4 font-semibold text-sm mb-3 pb-2 border-b">
              <div className="col-span-6">Description</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-2 text-right">Amount</div>
            </div>
            <div className="space-y-3">
              {invoiceData.lineItems.map((item, index) => (
                <div key={index} className="grid grid-cols-12 gap-4 text-sm">
                  <div className="col-span-6">{item.description}</div>
                  <div className="col-span-2 text-center tabular-nums">{item.quantity}</div>
                  <div className="col-span-2 text-right tabular-nums">
                    {formatCurrency(item.price)}
                  </div>
                  <div className="col-span-2 text-right font-semibold tabular-nums">
                    {formatCurrency(item.quantity * item.price)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="flex justify-end">
            <div className="w-full md:w-80 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold tabular-nums">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax ({invoiceData.taxRate}%)</span>
                <span className="font-semibold tabular-nums">{formatCurrency(tax)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="tabular-nums text-primary">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          {invoiceData.notes && (
            <>
              <Separator />
              <div className="bg-muted/50 rounded-md p-4">
                <h3 className="font-semibold text-sm mb-2">Notes</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {invoiceData.notes}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
