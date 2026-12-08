import React from 'react';
import type { Invoice } from '../types/invoice';
import { calculateInvoiceTotal, formatCurrency } from '../utils/invoiceCalculations';

interface SummaryCardsProps {
  invoices: Invoice[];
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ invoices }) => {
  const totalAmount = invoices.reduce(
    (sum, inv) => sum + calculateInvoiceTotal(inv),
    0
  );

  const paidTotal = invoices
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + calculateInvoiceTotal(inv), 0);

  const unpaidTotal = invoices
    .filter((inv) => inv.status === 'pending' || inv.status === 'overdue')
    .reduce((sum, inv) => sum + calculateInvoiceTotal(inv), 0);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
      {/* Загальна сума */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-slate-500">Total amount (incl. VAT)</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">
          {formatCurrency(totalAmount)}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Total invoices: {invoices.length}
        </p>
      </div>

      {/* Оплачено */}
      <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-6 shadow-sm">
        <p className="text-sm font-medium text-emerald-700">Paid</p>
        <p className="mt-2 text-2xl font-bold text-emerald-900">
          {formatCurrency(paidTotal)}
        </p>
        <p className="mt-1 text-xs text-emerald-600">Received funds</p>
      </div>

      {/* Очікує оплати */}
      <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">Pending + Overdue</p>
        <p className="mt-2 text-2xl font-bold text-amber-900">
          {formatCurrency(unpaidTotal)}
        </p>
        <p className="mt-1 text-xs text-amber-600">Pending + Overdue</p>
      </div>
    </div>
  );
};
