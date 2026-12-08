import { type Invoice, type InvoiceItem } from '../types/invoice';

export const calculateSubtotal = (items: InvoiceItem[]): number => {
  return items.reduce((sum, item) => sum + item.hours * item.rate, 0);
};

export const calculateVat = (subtotal: number, vatRate: number): number => {
  return subtotal * (vatRate / 100);
};

export const calculateInvoiceTotal = (invoice: Pick<Invoice, 'items' | 'vatRate'>): number => {
  const subtotal = calculateSubtotal(invoice.items);
  return subtotal + calculateVat(subtotal, invoice.vatRate);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
};
