"use client";

import { useState } from "react";

import api from "../../lib/api";
import type { Reward } from "../../types";
import Card from "../ui/Card";
import Modal from "../ui/Modal";

type Props = {
  rewards: Reward[];
  balance: number;
  onRedeemed: (newBalance: number) => void;
};

type ApiErrorResponse = {
  response?: {
    data?: {
      detail?: string;
    };
  };
};

export default function RewardsCard({
  rewards,
  balance,
  onRedeemed,
}: Props) {
  const [selected, setSelected] = useState<Reward | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const redeem = async () => {
    if (!selected) return;

    setLoading(true);
    setMessage("");

    try {
      const response = await api.post("/api/rewards/redeem", {
        reward_id: selected.id,
      });

      onRedeemed(response.data.new_balance);
      setMessage("Reward redeemed successfully.");
      setSelected(null);
    } catch (error: unknown) {
      const apiError = error as ApiErrorResponse;

      setMessage(
        apiError.response?.data?.detail ||
          "Redemption failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card className="p-5">
        <div className="mb-5">
          <p className="text-sm font-medium text-slate-500">
            Rewards
          </p>

          <p className="mt-1 text-3xl font-bold text-slate-950">
            {balance.toLocaleString("en-IN")} 🪙
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Available coin balance
          </p>
        </div>

        <div className="space-y-3">
          {rewards.map((reward) => {
            const canRedeem = balance >= reward.coin_cost;

            return (
              <div
                key={reward.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {reward.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {reward.description}
                    </p>
                  </div>

                  <button
                    disabled={!canRedeem}
                    onClick={() => setSelected(reward)}
                    className="shrink-0 rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                  >
                    {reward.coin_cost} 🪙
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {message && (
          <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
            {message}
          </p>
        )}
      </Card>

      <Modal
        open={Boolean(selected)}
        title="Confirm redemption"
        onClose={() => !loading && setSelected(null)}
      >
        {selected && (
          <div>
            <p className="text-sm text-slate-500">
              {selected.description}
            </p>

            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <div className="flex justify-between">
                <span>{selected.name}</span>

                <strong>
                  {selected.coin_cost} 🪙
                </strong>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                disabled={loading}
                onClick={() => setSelected(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium"
              >
                Cancel
              </button>

              <button
                disabled={loading}
                onClick={redeem}
                className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {loading ? "Redeeming..." : "Confirm"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}