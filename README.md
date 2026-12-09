# Invox — Freelance Invoice & Payment Tracker 💶

A clean, modular, and responsive **React + TypeScript** application designed for freelancers and independent contractors to manage client invoices, track payment statuses, and automatically calculate EU VAT / TVA totals.

> **Live Demo / Preview:** *(Add a screenshot of the dashboard and modal here, e.g. `![Invox App Screenshot](./screenshot.png)`)*

## ✨ Key Features
<img width="826" height="957" alt="Invoice" src="https://github.com/user-attachments/assets/55a2d12d-b3e8-4506-b409-06417e1e0f0a" />
<img width="824" height="936" alt="invoice-modal" src="https://github.com/user-attachments/assets/a2954c6c-73ab-4f2b-8072-eade6f29701a" />


- **Real-Time Financial Dashboard:** Dynamic summary cards displaying Total Amount (incl. VAT), Paid Total, and Pending + Overdue balances.
- **Status Filtering & Instant Search:** Filter invoices by status (`All`, `Paid`, `Pending`, `Overdue`) combined with real-time search by client name or invoice number (`INV-2026-00X`).
- **Modular Invoice Creation Modal:**
  - Dedicated sub-components for client details, dynamic line items, and live financial totals.
  - Automatic sequential invoice numbering (`INV-2026-00X`).
  - Configurable EU VAT / TVA rate toggle (`0%` or `20%`).
  - Dynamic line items editor (`+ Add Line Item` / remove row) with live `Subtotal`, `VAT`, and `Total Due` calculation.
  - Client-side form validation with clear error feedback.
- **Status Management & Persistence:** One-click status updates (`Mark as Paid`), invoice deletion, and full state persistence via `localStorage` using a custom generic hook (`useLocalStorage<T>`), plus a demo data reset option.

## 🏗️ Project Architecture

The codebase follows React's Single Responsibility Principle by decomposing complex UI features (such as the invoice creation modal) into focused, reusable sub-components alongside strictly typed business logic:

```text
src/
├── components/
│   ├── invoice-form/                   # Modular invoice creation form components
│   │   ├── ClientDetailsFields.tsx     # Client info, due date, status & VAT inputs
│   │   ├── CreateInvoiceModal.tsx      # Modal container, state & form submission
│   │   ├── CreateInvoiceModalProps.tsx # Component prop types/interfaces
│   │   ├── InvoiceTotalsSummary.tsx    # Live subtotal, VAT & total due breakdown
│   │   └── LineItemsEditor.tsx         # Dynamic service rows editor
│   ├── InvoiceCard.tsx                 # Individual invoice item with status actions
│   ├── InvoiceFilters.tsx              # Status filter tabs and search bar
│   ├── InvoiceList.tsx                 # Filtered list container & empty state
│   └── SummaryCards.tsx                # Top-level financial overview cards
├── data/
│   └── mockInvoices.ts                 # Realistic initial European freelance dataset
├── hooks/
│   └── useLocalStorage.ts              # Generic typed localStorage persistence hook
├── types/
│   └── invoice.ts                      # TypeScript interfaces & union types
├── utils/
│   └── invoiceCalculations.ts          # Pure functions for VAT & totals calculation
├── App.tsx                             # Main application state & composition
├── App.css                             # Component & layout styles
├── index.css                           # Global resets & base typography
└── main.tsx                            # Application entry point
```

## 🛠️ Tech Stack

- **React 18+** (Component Composition, Hooks)
- **TypeScript** (Strict interfaces, union types, and generics)
- **Vite** (Fast development & bundling)<img width="826" height="957" alt="Invoice" src="https://github.com/user-attachments/assets/d559541d-88f4-4fec-aa60-1e0235c0667c" />

- **CSS3** (Custom responsive SaaS-inspired styling)

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AnatoliiZagadaev/freelance-invoice-trecker.git
   cd freelance-invoice-trecker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open the local URL provided in your terminal (e.g., `http://localhost:5173`).

## 📄 Changelog

See [CHANGELOG.md](./CHANGELOG.md) for a history of features and architectural updates.
