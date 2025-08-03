import type { Business, Account, Transaction, PLSummaryData } from '../types';

export const mockBusinesses: Business[] = [
  {
    id: "biz_001",
    name: "Clinton Ventures",
    accounts: ["acc_001", "acc_002"],
    totalBalance: 324300000.22,
    currency: "NGN"
  },
  {
    id: "biz_002",
    name: "Tech Solutions Ltd",
    accounts: ["acc_003", "acc_004"],
    totalBalance: 189750000.50,
    currency: "NGN"
  },
  {
    id: "biz_003",
    name: "E-commerce Hub",
    accounts: ["acc_005"],
    totalBalance: 456800000.75,
    currency: "NGN"
  }
];

export const mockAccounts: Account[] = [
  {
    id: "acc_001",
    businessId: "biz_001",
    bank: "GTBank",
    accountNumber: "****7890",
    currency: "NGN",
    balance: 165300000.44,
    transactions: ["txn_001", "txn_002", "txn_003"]
  },
  {
    id: "acc_002",
    businessId: "biz_001",
    bank: "Access Bank",
    accountNumber: "****5432",
    currency: "NGN",
    balance: 158999000.78,
    transactions: ["txn_004", "txn_005"]
  },
  {
    id: "acc_003",
    businessId: "biz_002",
    bank: "Zenith Bank",
    accountNumber: "****1234",
    currency: "NGN",
    balance: 95250000.25,
    transactions: ["txn_006", "txn_007"]
  },
  {
    id: "acc_004",
    businessId: "biz_002",
    bank: "First Bank",
    accountNumber: "****9876",
    currency: "NGN",
    balance: 94500000.25,
    transactions: ["txn_008"]
  },
  {
    id: "acc_005",
    businessId: "biz_003",
    bank: "UBA",
    accountNumber: "****6543",
    currency: "NGN",
    balance: 456800000.75,
    transactions: ["txn_009", "txn_010", "txn_011"]
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: "txn_001",
    accountId: "acc_001",
    date: "2025-01-15",
    description: "Enterprise Software License",
    amount: -15500000.00,
    type: "expense",
    tag: "Technology"
  },
  {
    id: "txn_002",
    accountId: "acc_001",
    date: "2025-01-14",
    description: "Client Payment - ABC Corp",
    amount: 125000000.00,
    type: "income",
    tag: "Revenue"
  },
  {
    id: "txn_003",
    accountId: "acc_001",
    date: "2025-01-13",
    description: "Corporate Real Estate",
    amount: -45000000.00,
    type: "expense",
    tag: "Operating Expenses"
  },
  {
    id: "txn_004",
    accountId: "acc_002",
    date: "2025-01-12",
    description: "Cloud Infrastructure",
    amount: -12500000.00,
    type: "expense",
    tag: "Technology"
  },
  {
    id: "txn_005",
    accountId: "acc_002",
    date: "2025-01-11",
    description: "Consulting Revenue",
    amount: 85000000.00,
    type: "income",
    tag: "Revenue"
  },
  {
    id: "txn_006",
    accountId: "acc_003",
    date: "2025-01-10",
    description: "Manufacturing Equipment",
    amount: -25000000.00,
    type: "expense",
    tag: "Assets"
  },
  {
    id: "txn_007",
    accountId: "acc_003",
    date: "2025-01-09",
    description: "Enterprise Contract",
    amount: 75000000.00,
    type: "income",
    tag: "Revenue"
  },
  {
    id: "txn_008",
    accountId: "acc_004",
    date: "2025-01-08",
    description: "Global Marketing Campaign",
    amount: -18000000.00,
    type: "expense",
    tag: "Marketing"
  },
  {
    id: "txn_009",
    accountId: "acc_005",
    date: "2025-01-07",
    description: "E-commerce Revenue",
    amount: 156000000.00,
    type: "income",
    tag: "Revenue"
  },
  {
    id: "txn_010",
    accountId: "acc_005",
    date: "2025-01-06",
    description: "Logistics & Distribution",
    amount: -8500000.00,
    type: "expense",
    tag: "Logistics"
  },
  {
    id: "txn_011",
    accountId: "acc_005",
    date: "2025-01-05",
    description: "Inventory Investment",
    amount: -32000000.00,
    type: "expense",
    tag: "Inventory"
  }
];

export const mockPLData: PLSummaryData[] = [
  { period: "Week 1", income: 285000000, expense: 95000000, profit: 190000000 },
  { period: "Week 2", income: 156000000, expense: 58500000, profit: 97500000 },
  { period: "Week 3", income: 215000000, expense: 72000000, profit: 143000000 },
  { period: "Week 4", income: 198000000, expense: 45000000, profit: 153000000 }
];

// Helper functions to get related data
export const getAccountsByBusinessId = (businessId: string): Account[] => {
  return mockAccounts.filter(account => account.businessId === businessId);
};

export const getTransactionsByAccountId = (accountId: string): Transaction[] => {
  return mockTransactions.filter(transaction => transaction.accountId === accountId);
};

export const getAllTransactionsForBusiness = (businessId: string): Transaction[] => {
  const accounts = getAccountsByBusinessId(businessId);
  const accountIds = accounts.map(acc => acc.id);
  return mockTransactions.filter(transaction => accountIds.includes(transaction.accountId));
};

export const formatCurrency = (amount: number, currency: string = 'NGN'): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2
  }).format(amount);
};
