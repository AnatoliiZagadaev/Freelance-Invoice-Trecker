import React from 'react';
import type { InvoiceStatus } from '../../types/invoice';

export interface ClientFormErrors {
  clientName?: string;
  clientEmail?: string;
  dueDate?: string;
}

interface ClientDetailsFieldsProps {
  clientName: string;
  onClientNameChange: (value: string) => void;
  clientEmail: string;
  onClientEmailChange: (value: string) => void;
  dueDate: string;
  onDueDateChange: (value: string) => void;
  status: Extract<InvoiceStatus, 'pending' | 'paid'>;
  onStatusChange: (value: Extract<InvoiceStatus, 'pending' | 'paid'>) => void;
  vatRate: number;
  onVatRateChange: (rate: number) => void;
  errors: ClientFormErrors;
}

export const ClientDetailsFields: React.FC<ClientDetailsFieldsProps> = ({
  clientName,
  onClientNameChange,
  clientEmail,
  onClientEmailChange,
  dueDate,
  onDueDateChange,
  status,
  onStatusChange,
  vatRate,
  onVatRateChange,
  errors,
}) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Client Name *
          </label>
          <input
            type="text"
            value={clientName}
            onChange={(e) => onClientNameChange(e.target.value)}
            placeholder="e.g. Atelier Lumière SAS"
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
              errors.clientName
                ? 'border-rose-400 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
            }`}
          />
          {errors.clientName && (
            <p className="mt-1 text-xs text-rose-600">{errors.clientName}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Client Email *
          </label>
          <input
            type="email"
            value={clientEmail}
            onChange={(e) => onClientEmailChange(e.target.value)}
            placeholder="billing@client.eu"
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
              errors.clientEmail
                ? 'border-rose-400 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
            }`}
          />
          {errors.clientEmail && (
            <p className="mt-1 text-xs text-rose-600">{errors.clientEmail}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Due Date *
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => onDueDateChange(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
              errors.dueDate
                ? 'border-rose-400 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
            }`}
          />
          {errors.dueDate && (
            <p className="mt-1 text-xs text-rose-600">{errors.dueDate}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Initial Status
          </label>
          <select
            value={status}
            onChange={(e) => onStatusChange(e.target.value as 'pending' | 'paid')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            VAT / TVA Rate
          </label>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
            {[0, 20].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => onVatRateChange(rate)}
                className={`rounded-md py-1.5 text-xs font-semibold transition-all ${
                  vatRate === rate
                    ? 'bg-white text-indigo-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {rate}% {rate === 0 ? '(EU B2B)' : ''}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};