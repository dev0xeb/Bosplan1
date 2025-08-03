export interface Business {
  id: string;
  name: string;
  accounts: string[];
  totalBalance: number;
  currency: string;
}

export interface Account {
  id: string;
  businessId: string;
  bank: string;
  accountNumber: string;
  currency: string;
  balance: number;
  transactions: string[];
}

export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  tag: string;
}

export interface PLSummaryData {
  period: string;
  income: number;
  expense: number;
  profit: number;
}

export interface DigestSettings {
  email: string;
  emailEnabled: boolean;
  whatsappEnabled: boolean;
  frequency: 'daily' | 'weekly';
}

export interface InvestorInvite {
  email: string;
  businessId: string;
  permissions: 'view-only';
}

export interface ExportOptions {
  format: 'csv' | 'pdf';
  dateRange: '7d' | '30d' | 'custom';
  startDate?: string;
  endDate?: string;
}
