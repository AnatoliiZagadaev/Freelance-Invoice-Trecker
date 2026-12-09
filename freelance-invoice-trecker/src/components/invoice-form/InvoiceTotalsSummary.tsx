import React from 'react';
import type{ InvoiceItem } from '../../types/invoice';
import {
  calculateSubtotal,
  calculateVat,
  formatCurrency,
} from '../../utils/invoiceCalculations';

interface InvoiceTotalsSummaryProps {
  items: InvoiceItem[];
  vatRate: number;
}

export const InvoiceTotalsSummary: React.FC<InvoiceTotalsSummaryProps> = ({
  items,
  vatRate,
}) => {
  const subtotal = calculateSubtotal(items);
  const vatAmount = calculateVat(subtotal, vatRate);
  const total = subtotal + vatAmount;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="space-y-1.5 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span className="font-medium">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>VAT ({vatRate}%)</span>
          <span className="font-medium">{formatCurrency(vatAmount)}</span>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
          <span>Total Due</span>
          <span className="text-indigo-600">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
};
