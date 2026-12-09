import React from 'react';
import type { InvoiceItem } from '../../types/invoice';

interface LineItemsEditorProps {
  items: InvoiceItem[];
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
  onItemChange: (
    id: string,
    field: keyof Omit<InvoiceItem, 'id'>,
    value: string | number
  ) => void;
  error?: string;
}

export const LineItemsEditor: React.FC<LineItemsEditorProps> = ({
  items,
  onAddItem,
  onRemoveItem,
  onItemChange,
  error,
}) => {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Line Items
        </label>
        <button
          type="button"
          onClick={onAddItem}
          className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-100"
        >
          + Add Line Item
        </button>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-12 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/50 p-2.5"
          >
            <div className="col-span-12 sm:col-span-6">
              <input
                type="text"
                value={item.description}
                onChange={(e) =>
                  onItemChange(item.id, 'description', e.target.value)
                }
                placeholder="Service description..."
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="relative col-span-5 sm:col-span-2">
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={item.hours || ''}
                onChange={(e) =>
                  onItemChange(item.id, 'hours', parseFloat(e.target.value) || 0)
                }
                placeholder="Hrs"
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 pr-7 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                h
              </span>
            </div>

            <div className="relative col-span-5 sm:col-span-3">
              <input
                type="number"
                min="1"
                step="1"
                value={item.rate || ''}
                onChange={(e) =>
                  onItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)
                }
                placeholder="Rate"
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 pr-7 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                €
              </span>
            </div>

            <div className="col-span-2 flex justify-end sm:col-span-1">
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                disabled={items.length <= 1}
                title="Remove item"
                className={`rounded-lg p-1.5 text-xs transition-colors ${
                  items.length <= 1
                    ? 'cursor-not-allowed text-slate-300'
                    : 'text-slate-500 hover:bg-rose-50 hover:text-rose-600'
                }`}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
    </div>
  );
};
