import type { Business, Account } from '../types';
import { formatCurrency } from '../data/mockData';

interface BusinessCardProps {
  business: Business;
  accounts: Account[];
  onClick?: () => void;
}

export default function BusinessCard({ business, accounts, onClick }: BusinessCardProps) {
  const connectedAccountsCount = accounts.length;

  return (
    <div
      className="bg-white rounded-xl shadow-sm border border-surface-200 p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      {/* Business Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between space-y-3 sm:space-y-0 mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-brand-teal to-brand-blue rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-semibold text-lg">
              {business.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900 text-base sm:text-lg truncate">{business.name}</h3>
            <p className="text-sm text-gray-500">
              {connectedAccountsCount} account{connectedAccountsCount !== 1 ? 's' : ''} connected
            </p>
          </div>
        </div>
        
        {/* Status indicator */}
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs text-gray-500">Active</span>
        </div>
      </div>

      {/* Balance Information */}
      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-500 mb-1">Total Balance</p>
          <p className={`text-xl sm:text-2xl font-bold ${business.totalBalance >= 0 ? 'text-green-600' : 'text-red-600'} break-all sm:break-normal`}>
            {formatCurrency(business.totalBalance, business.currency)}
          </p>
        </div>

        {/* Account Summary */}
        <div className="pt-3 border-t border-surface-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 text-sm">
            <span className="text-gray-500">Accounts</span>
            <div className="flex flex-wrap gap-2">
              {accounts.slice(0, 3).map((account) => (
                <div
                  key={account.id}
                  className="px-2 py-1 bg-surface-100 rounded text-xs text-gray-600"
                >
                  {account.bank}
                </div>
              ))}
              {accounts.length > 3 && (
                <div className="px-2 py-1 bg-surface-100 rounded text-xs text-gray-600">
                  +{accounts.length - 3} more
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="pt-3 border-t border-surface-100">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <button className="flex-1 px-3 py-2 text-sm text-brand-teal border border-brand-teal rounded-lg hover:bg-brand-teal hover:text-white transition-colors">
              View Details
            </button>
            <button className="flex-1 sm:flex-initial px-3 py-2 text-sm text-gray-600 border border-surface-200 rounded-lg hover:bg-surface-50 transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
