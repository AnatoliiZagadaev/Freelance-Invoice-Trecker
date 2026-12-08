import React from 'react';
import type { Invoice } from '../types/invoice';
import { InvoiceCard } from './InvoiceCard';

interface InvoiceListProps {
  invoices: Invoice[];
  onMarkAsPaid: (id: string) => void;
  onDelete: (id: string) => void;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({
  invoices,
  onMarkAsPaid,
  onDelete,
}) => {
  if (invoices.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="text-sm font-medium text-slate-700">No invoices found</p>
        <p className="mt-1 text-xs text-slate-400">
          Try changing the status filter or search query
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {invoices.map((invoice) => (
        <InvoiceCard
          key={invoice.id}
          invoice={invoice}
          onMarkAsPaid={onMarkAsPaid}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
