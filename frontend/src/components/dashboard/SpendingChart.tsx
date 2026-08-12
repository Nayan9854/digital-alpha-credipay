"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import Card from "../ui/Card";
import type { CategorySpend } from "../../types";

type Props = {
  data: CategorySpend[];
  onCategoryClick: (category: string) => void;
};

const COLORS = ["#111827", "#334155", "#475569", "#64748b", "#94a3b8", "#cbd5e1"];

export default function SpendingChart({ data, onCategoryClick }: Props) {
  return (
    <Card className="p-5">
      <div className="mb-3">
        <h2 className="text-lg font-semibold text-slate-900">Spending by category</h2>
        <p className="text-sm text-slate-500">Click a segment to filter transactions.</p>
      </div>

      <div className="h-72">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No analytics data available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="total"
                nameKey="category"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={105}
                paddingAngle={2}
                onClick={(_, index) => {
                 const category = data[index]?.category;

                 if (category) {
                  onCategoryClick(category);
                 }
                }}
              >
                {data.map((entry, index) => (
                  <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString("en-IN", {
                    maximumFractionDigits: 0,
                  })}`
                }
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
        {data.slice(0, 6).map((item, index) => (
          <button
            key={item.category}
            onClick={() => onCategoryClick(item.category)}
            className="flex items-center gap-2 rounded-lg p-2 text-left hover:bg-slate-50"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: COLORS[index % COLORS.length] }}
            />
            <span className="truncate text-slate-600">{item.category}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
