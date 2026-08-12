"use client";

import type { Transaction } from "../../types";

type Props = {
  items: Transaction[];
  loading: boolean;
  sortBy: "timestamp" | "amount";
  sortOrder: "asc" | "desc";
  onSort: (column: "timestamp" | "amount") => void;
  onSelect: (transaction: Transaction) => void;
};

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

export default function TransactionTable({
  items,
  loading,
  sortBy,
  sortOrder,
  onSort,
  onSelect,
}: Props) {
  const sortIndicator = (column: "timestamp" | "amount") => {
    if (sortBy !== column) return "↕";
    return sortOrder === "asc" ? "↑" : "↓";
  };

  return (
    <div className="relative overflow-x-auto">
      {loading && (
        <div className="absolute inset-0 z-10 flex items-start justify-center bg-white/70 pt-16 text-sm font-medium text-slate-500">
          Loading transactions...
        </div>
      )}

      <table className="min-w-[900px] w-full border-collapse text-left text-sm">
        <thead className="sticky top-0 z-[1] bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-3">Merchant</th>
            <th className="px-5 py-3">Category</th>
            <th className="px-5 py-3">
              <button onClick={() => onSort("timestamp")} className="font-semibold">
                Date {sortIndicator("timestamp")}
              </button>
            </th>
            <th className="px-5 py-3">
              <button onClick={() => onSort("amount")} className="font-semibold">
                Amount {sortIndicator("amount")}
              </button>
            </th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">Payment</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {!loading && items.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-16 text-center text-slate-400">
                No transactions match your filters.
              </td>
            </tr>
          )}

          {items.map((transaction) => (
            <tr
              key={transaction.id}
              onClick={() => onSelect(transaction)}
              className="cursor-pointer transition hover:bg-slate-50 focus-within:bg-slate-50"
            >
              <td className="px-5 py-4">
                <p className="font-medium text-slate-900">{transaction.merchant}</p>
                <p className="mt-0.5 text-xs text-slate-400">{transaction.external_id}</p>
              </td>
              <td className="px-5 py-4 text-slate-600">{transaction.category}</td>
              <td className="px-5 py-4 text-slate-600">
                {new Date(transaction.timestamp).toLocaleDateString("en-IN")}
              </td>
              <td className="px-5 py-4 font-semibold text-slate-900">
                {money(transaction.amount)}
              </td>
              <td className="px-5 py-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    transaction.status === "SUCCESS"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {transaction.status}
                </span>
              </td>
              <td className="px-5 py-4 text-slate-600">{transaction.payment_method}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
