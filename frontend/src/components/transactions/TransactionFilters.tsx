type Props = {
  search: string;
  category: string;
  status: string;
  minAmount: string;
  maxAmount: string;
  onSearch: (value: string) => void;
  onCategory: (value: string) => void;
  onStatus: (value: string) => void;
  onMinAmount: (value: string) => void;
  onMaxAmount: (value: string) => void;
  onReset: () => void;
};

export default function TransactionFilters(props: Props) {
  return (
    <div className="grid gap-3 border-b border-slate-200 p-5 md:grid-cols-2 xl:grid-cols-5">
      <input
        value={props.search}
        onChange={(e) => props.onSearch(e.target.value)}
        placeholder="Search merchant..."
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-slate-400"
      />

      <select
        value={props.category}
        onChange={(e) => props.onCategory(e.target.value)}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
      >
        <option value="ALL">All categories</option>
        <option value="Food & Dining">Food & Dining</option>
        <option value="Health">Health</option>
        <option value="Insurance">Insurance</option>
        <option value="Shopping">Shopping</option>
        <option value="Travel">Travel</option>
        <option value="Utilities">Utilities</option>
      </select>

      <select
        value={props.status}
        onChange={(e) => props.onStatus(e.target.value)}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
      >
        <option value="ALL">All statuses</option>
        <option value="SUCCESS">Success</option>
        <option value="FAILED">Failed</option>
      </select>

      <input
        value={props.minAmount}
        onChange={(e) => props.onMinAmount(e.target.value)}
        type="number"
        min="0"
        placeholder="Min ₹"
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
      />

      <div className="flex gap-2">
        <input
          value={props.maxAmount}
          onChange={(e) => props.onMaxAmount(e.target.value)}
          type="number"
          min="0"
          placeholder="Max ₹"
          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
        />
        <button
          onClick={props.onReset}
          className="rounded-xl border border-slate-200 px-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
