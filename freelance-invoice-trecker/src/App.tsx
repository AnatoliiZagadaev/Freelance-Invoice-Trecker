import './App.css';
import { useMemo, useState } from 'react';
import { mockInvoices } from './data/mockInvoices';
import type{ Invoice } from './types/invoice';
import { useLocalStorage } from './hooks/useLocalStorage';
import { SummaryCards } from './components/SummaryCards';
import {  type FilterStatus, InvoiceFilters } from './components/InvoiceFilters';
import { InvoiceList } from './components/InvoiceList';
import { CreateInvoiceModal } from './components/invoice-form/createInvoiceModal';

const STORAGE_KEY = 'invox_invoices_v1';

export function App() {
  const [invoices, setInvoices] = useLocalStorage<Invoice[]>(
    STORAGE_KEY,
    mockInvoices
  );
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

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

  // Додавання нового інвойсу на початок списку
  const handleCreateInvoice = (newInvoice: Invoice) => {
    setInvoices((prev) => [newInvoice, ...prev]);
  };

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

  // Скидання до демо-даних
  const handleResetDemoData = () => {
    setInvoices(mockInvoices);
    setStatusFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Шапка */}
        <header className="mb-8 flex flex-col justify-between gap-4 text-left sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
                I
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Invox
              </h1>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Client invoice tracking & payment control (EU VAT)
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          >
            + New Invoice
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

        {/* Футер із кнопкою скидання демо-даних */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>Invox • Freelance Invoice & VAT Tracker</p>
          <button
            type="button"
            onClick={handleResetDemoData}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
          >
            Reset Demo Data
          </button>
        </footer>
      </div>

      {/* Модальне вікно створення інвойсу */}
      <CreateInvoiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateInvoice}
        existingInvoices={invoices}
      />
    </div>
  );
}

export default App;
