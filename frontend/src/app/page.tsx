"use client";

import { useEffect, useMemo, useState } from "react";

import api from "../lib/api";
import type { CategorySpend, Reward, Transaction, TransactionResponse } from "../types";
import Card from "../components/ui/Card";
import RewardsCard from "../components/rewards/RewardsCard";
import SpendingChart from "../components/dashboard/SpendingChart";
import StatsCards from "../components/dashboard/StatsCards";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionTable from "../components/transactions/TransactionTable";
import Modal from "../components/ui/Modal";

export default function HomePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<CategorySpend[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [coinBalance, setCoinBalance] = useState(0);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [sortBy, setSortBy] = useState<"timestamp" | "amount">("timestamp");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTransactions();
    }, 250);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, category, status, minAmount, maxAmount, sortBy, sortOrder]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadTransactions() {
    setLoading(true);
    setError("");

    try {
      const response = await api.get<TransactionResponse>("/api/transactions", {
        params: {
          page,
          limit: 50,
          search: search || undefined,
          category,
          status,
          min_amount: minAmount || undefined,
          max_amount: maxAmount || undefined,
          sort_by: sortBy,
          sort_order: sortOrder,
        },
      });

      setTransactions(response.data.items);
      setTotal(response.data.total);
      setTotalPages(response.data.total_pages);
    } catch {
      setError("Unable to load transactions. Check that the API is running.");
    } finally {
      setLoading(false);
    }
  }

  async function loadDashboardData() {
    try {
      const [categoryResponse, rewardsResponse, balanceResponse] =
        await Promise.all([
          api.get<CategorySpend[]>("/api/analytics/category"),
          api.get<Reward[]>("/api/rewards"),
          api.get<{ balance: number }>("/api/rewards/balance"),
        ]);

      setCategories(categoryResponse.data);
      setRewards(rewardsResponse.data);
      setCoinBalance(balanceResponse.data.balance);
    } catch {
      setError("Unable to load dashboard data.");
    }
  }

  const totalSpend = useMemo(
    () => transactions.reduce((sum, item) => sum + item.amount, 0),
    [transactions]
  );

  const successfulSpend = useMemo(
    () =>
      transactions
        .filter((item) => item.status === "SUCCESS")
        .reduce((sum, item) => sum + item.amount, 0),
    [transactions]
  );

  const resetFilters = () => {
    setSearch("");
    setCategory("ALL");
    setStatus("ALL");
    setMinAmount("");
    setMaxAmount("");
    setPage(1);
  };

  const handleCategoryClick = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  const handleSort = (column: "timestamp" | "amount") => {
    if (sortBy === column) {
      setSortOrder((current) => (current === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(column);
      setSortOrder("desc");
    }
    setPage(1);
  };

  return (
    <main className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xl font-bold tracking-tight text-slate-950">CrediPay</p>
            <p className="text-xs text-slate-500">Payments · Spending · Rewards</p>
          </div>

          <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
            🪙 {coinBalance.toLocaleString("en-IN")}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {error && (
          <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <span>{error}</span>
            <button
              onClick={() => {
                setError("");
                loadTransactions();
                loadDashboardData();
              }}
              className="font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        <div>
          <p className="text-sm font-medium text-slate-500">Overview</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
            Your spending dashboard
          </h1>
        </div>

        <StatsCards
          totalSpend={totalSpend}
          successfulSpend={successfulSpend}
          transactionCount={total}
          coinBalance={coinBalance}
        />

        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <SpendingChart
            data={categories}
            onCategoryClick={handleCategoryClick}
          />
          <RewardsCard
            rewards={rewards}
            balance={coinBalance}
            onRedeemed={setCoinBalance}
          />
        </div>

        <Card className="overflow-hidden">
          <div className="p-5 pb-2">
            <h2 className="text-lg font-semibold text-slate-900">Transactions</h2>
            <p className="mt-1 text-sm text-slate-500">
              Search, filter and sort the full transaction dataset.
            </p>
          </div>

          <TransactionFilters
            search={search}
            category={category}
            status={status}
            minAmount={minAmount}
            maxAmount={maxAmount}
            onSearch={(value) => {
              setSearch(value);
              setPage(1);
            }}
            onCategory={(value) => {
              setCategory(value);
              setPage(1);
            }}
            onStatus={(value) => {
              setStatus(value);
              setPage(1);
            }}
            onMinAmount={(value) => {
              setMinAmount(value);
              setPage(1);
            }}
            onMaxAmount={(value) => {
              setMaxAmount(value);
              setPage(1);
            }}
            onReset={resetFilters}
          />

          <TransactionTable
            items={transactions}
            loading={loading}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onSelect={setSelectedTransaction}
          />

          <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
            <span className="text-slate-500">
              Page {page} of {totalPages || 1} · {total.toLocaleString("en-IN")} results
            </span>

            <div className="flex gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((value) => value - 1)}
                className="rounded-lg border border-slate-200 px-3 py-2 font-medium disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((value) => value + 1)}
                className="rounded-lg border border-slate-200 px-3 py-2 font-medium disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </Card>
      </div>

      <Modal
        open={Boolean(selectedTransaction)}
        title="Transaction details"
        onClose={() => setSelectedTransaction(null)}
      >
        {selectedTransaction && (
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-xs text-slate-400">Merchant</p>
              <p className="font-semibold text-slate-900">
                {selectedTransaction.merchant}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-400">Amount</p>
                <p className="font-semibold">
                  ₹{selectedTransaction.amount.toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Status</p>
                <p className="font-semibold">{selectedTransaction.status}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Category</p>
                <p>{selectedTransaction.category}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Payment</p>
                <p>{selectedTransaction.payment_method}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-400">Transaction ID</p>
              <p className="break-all font-mono text-xs">
                {selectedTransaction.external_id}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Date</p>
              <p>{new Date(selectedTransaction.timestamp).toLocaleString("en-IN")}</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">Coins earned</p>
              <p className="mt-1 font-semibold">
                {selectedTransaction.coins_earned} 🪙
              </p>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
