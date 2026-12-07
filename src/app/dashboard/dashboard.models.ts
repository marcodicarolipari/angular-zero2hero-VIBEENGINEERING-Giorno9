export interface Account {
  id: string;
  balance: number;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
}

export interface DashboardData {
  account: Account;
  transactions: Transaction[];
}
