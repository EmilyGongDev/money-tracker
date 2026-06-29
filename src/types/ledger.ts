export interface SubAccount {
  id: string;
  accountName: string;
  balance: number;
  rate: number;
  createdAt: string;
}

export interface LedgerEntry {
  id: string;
  subAccountId: string;
  accountName: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  postedAt: string;
}

// 🟢 NEW TYPE: Global Interest Rate adjustments history tracking
export interface RateChangeLog {
  id: string;
  previousRate: number;
  newRate: number;
  updatedAt: string;
  operator: string;
}
