import type { Account } from '../types';
import { formatCurrency } from '../data/mockData';

interface AccountCardProps {
  account: Account;
  onClick?: () => void;
}

// Bank logo/icon mapping
const getBankIcon = (bankName: string) => {
  const bankIcons: { [key: string]: string } = {
    'GTBank': '🏦',
    'Access Bank': '🏧',
    'Zenith Bank': '🏛️',
    'First Bank': '🏪',
    'UBA': '🏢',
  };
  return bankIcons[bankName] || '🏦';
};

const getBankColor = (bankName: string) => {
  const bankColors: { [key: string]: string } = {
    'GTBank': 'from-orange-500 to-orange-600',
    'Access Bank': 'from-blue-500 to-blue-600',
    'Zenith Bank': 'from-red-500 to-red-600',
    'First Bank': 'from-green-500 to-green-600',
    'UBA': 'from-purple-500 to-purple-600',
  };
  return bankColors[bankName] || 'from-gray-500 to-gray-600';
};

export default function AccountCard({ account, onClick }: AccountCardProps) {
  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-surface-200 p-3 sm:p-4 hover:shadow-md transition-all cursor-pointer group"
      onClick={onClick}
    >
      {/* Account Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3 min-w-0 flex-1">
          <div className={`w-10 h-10 bg-gradient-to-br ${getBankColor(account.bank)} rounded-lg flex items-center justify-center text-white font-semibold flex-shrink-0`}>
            {getBankIcon(account.bank)}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-medium text-gray-900 truncate">{account.bank}</h4>
            <p className="text-sm text-gray-500">{account.accountNumber}</p>
          </div>
        </div>
        
        {/* Account status */}
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs text-gray-500">Connected</span>
        </div>
      </div>

      {/* Balance */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-1">Available Balance</p>
        <p className={`text-lg sm:text-xl font-bold ${account.balance >= 0 ? 'text-gray-900' : 'text-red-600'} break-all sm:break-normal`}>
          {formatCurrency(account.balance, account.currency)}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="flex justify-between items-center pt-3 border-t border-surface-100">
        <div className="text-center flex-1">
          <p className="text-xs text-gray-500">Last Updated</p>
          <p className="text-xs font-medium text-gray-700">2 min ago</p>
        </div>
        <div className="text-center flex-1">
          <p className="text-xs text-gray-500">Type</p>
          <p className="text-xs font-medium text-gray-700">Current</p>
        </div>
        <button className="text-brand-teal hover:text-brand-teal/80 transition-colors group-hover:scale-105 transform duration-200 flex-shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
