import React from 'react';
import type { Invoice, InvoiceStatus } from '../types/invoice';
import { calculateInvoiceTotal, formatCurrency } from '../utils/invoiceCalculations';

interface InvoiceCardProps {
  invoice: Invoice;
  onMarkAsPaid: (id: string) => void;
  onDelete: (id: string) => void;
}

const STATUS_STYLES: Record<InvoiceStatus, { badge: string; dot: string; label: string }> = {
  paid: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
    label: 'Paid',
  },
  pending: {
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
    label: 'Pending',
  },
  overdue: {
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-500',
    label: 'Overdue',
  },
};

export const InvoiceCard: React.FC<InvoiceCardProps> = ({
  invoice,
  onMarkAsPaid,
  onDelete,
}) => {
  const total = calculateInvoiceTotal(invoice);
  const statusStyle = STATUS_STYLES[invoice.status];

  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center">
      {/* Left side: Number, client, meta-info */}
      <div className="space-y-1 text-left ">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-sm font-semibold text-indigo-600">
            {invoice.invoiceNumber}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyle.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
            {statusStyle.label}
          </span>
          <span className="text-xs text-slate-400">
            VAT {invoice.vatRate}%
          </span>
        </div>

        <h3 className="text-base font-semibold text-slate-900">
          {invoice.clientName}
        </h3>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span>Amount due: {invoice.dueDate}</span>
          <span>•</span>
          <span>Positions: {invoice.items.length}</span>
          <span>•</span>
          <span className="text-slate-400">{invoice.clientEmail}</span>
        </div>
      </div>

      {/* Right side: Total and action buttons */}
      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
        <div className="text-left sm:text-right">
          <p className="text-lg font-bold text-slate-900">
            {formatCurrency(total)}
          </p>
          <p className="text-xs text-slate-400">incl. VAT</p>
        </div>

        <div className="flex items-center gap-2">
          {invoice.status !== 'paid' && (
            <button
              onClick={() => onMarkAsPaid(invoice.id)}
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            >
              Mark as Paid
            </button>
          )}

          <button
            onClick={() => onDelete(invoice.id)}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
            title="Delete invoice"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
