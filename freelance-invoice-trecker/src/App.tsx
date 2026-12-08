import { useMemo, useState } from 'react';
import { mockInvoices } from './data/mockInvoices';
import type { Invoice } from './types/invoice';
import { SummaryCards } from './components/SummaryCards';
import { type FilterStatus, InvoiceFilters } from './components/InvoiceFilters';
import { InvoiceList } from './components/InvoiceList';
import './App.css'; 
export function App() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Фільтрація за статусом та пошуком
  const filteredInvoices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return invoices.filter((invoice) => {
      const matchesStatus =
        statusFilter === 'all' || invoice.status === statusFilter;

      const matchesSearch =
        !query ||
        invoice.clientName.toLowerCase().includes(query) ||
        invoice.invoiceNumber.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [invoices, statusFilter, searchQuery]);

  // Зміна статусу на Paid
  const handleMarkAsPaid = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status: 'paid' } : inv))
    );
  };

  // Видалення інвойсу
  const handleDeleteInvoice = (id: string) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Шапка */}
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
                I
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Invox
              </h1>
            </div>
            <p className="mt-1 text-sm text-slate-500">
             Tracking of client invoices and payment monitoring (EU VAT)
            </p>
          </div>

          {/* Кнопка-заглушка для Спринту 2 */}
          <button
            disabled
            title="Will be implemented in Sprint 2"
            className="cursor-not-allowed rounded-lg bg-indigo-600/50 px-4 py-2 text-sm font-medium text-white"
          >
            + New Invoice (Sprint 2)
          </button>
        </header>

        {/* Аналітика */}
        <SummaryCards invoices={invoices} />

        {/* Фільтри та пошук */}
        <InvoiceFilters
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Список інвойсів */}
        <InvoiceList
          invoices={filteredInvoices}
          onMarkAsPaid={handleMarkAsPaid}
          onDelete={handleDeleteInvoice}
        />
      </div>
    </div>
  );
}

export default App;
