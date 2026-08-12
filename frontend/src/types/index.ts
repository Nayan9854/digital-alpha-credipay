export type Transaction = {
  id: number;
  external_id: string;
  timestamp: string;
  merchant: string;
  category: string;
  amount: number;
  currency: string;
  status: string;
  payment_method: string;
  coins_earned: number;
};

export type TransactionResponse = {
  items: Transaction[];
  page: number;
  limit: number;
  total: number;
  total_pages: number;
};

export type Reward = {
  id: number;
  name: string;
  description: string;
  coin_cost: number;
  reward_type: string;
  active: boolean;
};

export type CategorySpend = {
  category: string;
  total: number;
};
