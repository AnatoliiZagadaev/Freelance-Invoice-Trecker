import type { Invoice } from '../types/invoice';

export const mockInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2026-001',
    clientName: 'Atelier Lumière SAS',
    clientEmail: 'compta@atelier-lumiere.fr',
    dueDate: '2026-11-15',
    status: 'paid',
    vatRate: 20,
    items: [
      { id: 'i1', description: 'React Architecture & Setup', hours: 10, rate: 75 },
      { id: 'i2', description: 'Design System Implementation', hours: 16, rate: 70 },
    ],
  },
  {
    id: '2',
    invoiceNumber: 'INV-2026-002',
    clientName: 'Nordic Tech GmbH',
    clientEmail: 'invoices@nordictech.de',
    dueDate: '2026-12-20',
    status: 'pending',
    vatRate: 0, // Reverse charge для B2B в межах ЄС
    items: [
      { id: 'i3', description: 'API Integration & State Management', hours: 20, rate: 80 },
    ],
  },
  {
    id: '3',
    invoiceNumber: 'INV-2026-003',
    clientName: 'Bistro Lyon Digital',
    clientEmail: 'contact@bistrolyon.fr',
    dueDate: '2026-11-28',
    status: 'overdue',
    vatRate: 20,
    items: [
      { id: 'i4', description: 'Landing Page Development', hours: 12, rate: 65 },
      { id: 'i5', description: 'SEO & Performance Optimization', hours: 4, rate: 65 },
    ],
  },
];
