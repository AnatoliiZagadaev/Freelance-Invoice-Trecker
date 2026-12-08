export type InvoiceStatus = 'paid' | 'pending' | 'overdue';

export interface InvoiceItem {
  id: string;
  description: string;
  hours: number;
  rate: number; //hourly rate in €
}

export interface Invoice {
  id: string;
  invoiceNumber: string; // e.g., INV-2026-001
  clientName: string;
  clientEmail: string;
  dueDate: string; //   
  status: InvoiceStatus;
  vatRate: number; // 0 or 20 (percent)
  items: InvoiceItem[];
}
