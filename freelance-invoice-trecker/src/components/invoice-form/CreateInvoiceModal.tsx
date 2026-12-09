import React, { useState } from 'react';
import type{ Invoice, InvoiceItem, InvoiceStatus } from '../../types/invoice';
import { ClientDetailsFields, type ClientFormErrors } from './ClientDetailsFields';
import { LineItemsEditor } from './LineItemsEditor';
import { InvoiceTotalsSummary } from './InvoiceTotalsSummary';

interface CreateInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (newInvoice: Invoice) => void;
  existingInvoices: Invoice[];
}

interface FormErrors extends ClientFormErrors {
  items?: string;
}

const createEmptyItem = (): InvoiceItem => ({
  id: crypto.randomUUID(),
  description: '',
  hours: 1,
  rate: 70,
});

const getDefaultDueDate = (): string => {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return date.toISOString().split('T')[0];
};

export const CreateInvoiceModal: React.FC<CreateInvoiceModalProps> = ({
  isOpen,
  onClose,
  onCreate,
  existingInvoices,
}) => {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [dueDate, setDueDate] = useState(getDefaultDueDate);
  const [status, setStatus] = useState<Extract<InvoiceStatus, 'pending' | 'paid'>>('pending');
  const [vatRate, setVatRate] = useState<number>(20);
  const [items, setItems] = useState<InvoiceItem[]>([createEmptyItem()]);
  const [errors, setErrors] = useState<FormErrors>({});

  if (!isOpen) return null;

  const generateNextInvoiceNumber = (): string => {
    const year = new Date().getFullYear();
    const maxNum = existingInvoices.reduce((max, inv) => {
      const match = inv.invoiceNumber.match(/INV-\d{4}-(\d+)/);
      const num = match ? parseInt(match[1], 10) : 0;
      return num > max ? num : max;
    }, 0);
    return `INV-${year}-${String(maxNum + 1).padStart(3, '0')}`;
  };

  const handleAddItem = () => setItems((prev) => [...prev, createEmptyItem()]);

  const handleRemoveItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleItemChange = (
    id: string,
    field: keyof Omit<InvoiceItem, 'id'>,
    value: string | number
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (clientName.trim().length < 2) {
      newErrors.clientName = 'Client name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(clientEmail.trim())) {
      newErrors.clientEmail = 'Please enter a valid email address.';
    }

    if (!dueDate) {
      newErrors.dueDate = 'Due date is required.';
    }

    const hasInvalidItem = items.some(
      (item) => !item.description.trim() || item.hours <= 0 || item.rate <= 0
    );
    if (hasInvalidItem) {
      newErrors.items =
        'All line items must have a description, hours > 0, and rate > 0.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetAndClose = () => {
    setClientName('');
    setClientEmail('');
    setDueDate(getDefaultDueDate());
    setStatus('pending');
    setVatRate(20);
    setItems([createEmptyItem()]);
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onCreate({
      id: crypto.randomUUID(),
      invoiceNumber: generateNextInvoiceNumber(),
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      dueDate,
      status,
      vatRate,
      items: items.map((item) => ({
        ...item,
        description: item.description.trim(),
      })),
    });

    resetAndClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 text-left shadow-xl sm:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Create New Invoice</h2>
            <p className="text-xs text-slate-500">
              Number will be assigned automatically ({generateNextInvoiceNumber()})
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <ClientDetailsFields
            clientName={clientName}
            onClientNameChange={setClientName}
            clientEmail={clientEmail}
            onClientEmailChange={setClientEmail}
            dueDate={dueDate}
            onDueDateChange={setDueDate}
            status={status}
            onStatusChange={setStatus}
            vatRate={vatRate}
            onVatRateChange={setVatRate}
            errors={errors}
          />

          <LineItemsEditor
            items={items}
            onAddItem={handleAddItem}
            onRemoveItem={handleRemoveItem}
            onItemChange={handleItemChange}
            error={errors.items}
          />

          <InvoiceTotalsSummary items={items} vatRate={vatRate} />

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={resetAndClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              Create Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

