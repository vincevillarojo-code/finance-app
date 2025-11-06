export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string;
}

export interface Investment {
  id: string;
  name: string;
  category: 'Mutual Fund' | 'Stocks';
  value: number;
}

export interface CryptoHolding {
  id: string;
  coingeckoId: string;
  name: string;
  symbol: string;
  amount: number;
}

export interface CryptoPrice {
  [key: string]: {
    php: number;
  };
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
}

export type FinancialData = {
  income: Transaction[];
  expenses: Transaction[];
  investments: Investment[];
  crypto: CryptoHolding[];
  savings: number;
  budgets: Budget[];
};