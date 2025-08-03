import { useState } from 'react';
import type { PLSummaryData } from '../types';
import { formatCurrency } from '../data/mockData';

interface PLSummaryProps {
  data: PLSummaryData[];
  title?: string;
}

export default function PLSummary({ data, title = "Profit & Loss Summary" }: PLSummaryProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d'>('7d');

  // Calculate totals
  const totals = data.reduce(
    (acc, item) => ({
      income: acc.income + item.income,
      expense: acc.expense + item.expense,
      profit: acc.profit + item.profit,
    }),
    { income: 0, expense: 0, profit: 0 }
  );

  // Find the maximum value for scaling the bars
  const maxValue = Math.max(...data.map(item => Math.max(item.income, item.expense)));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-surface-200">
      {/* Header */}
      <div className="p-6 border-b border-surface-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          
          {/* Period Toggle */}
          <div className="flex rounded-lg border border-surface-200 overflow-hidden">
            <button
              onClick={() => setSelectedPeriod('7d')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                selectedPeriod === '7d'
                  ? 'bg-brand-teal text-white'
                  : 'text-gray-600 hover:bg-surface-50'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setSelectedPeriod('30d')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                selectedPeriod === '30d'
                  ? 'bg-brand-teal text-white'
                  : 'text-gray-600 hover:bg-surface-50'
              }`}
            >
              30 Days
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="p-4 sm:p-6 border-b border-surface-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Total Income */}
          <div className="bg-green-50 rounded-lg p-3 sm:p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
              </div>
              <div className="ml-3 min-w-0 flex-1">
                <p className="text-sm font-medium text-green-900">Total Income</p>
                <p className="text-base sm:text-lg font-semibold text-green-900 break-all">
                  {formatCurrency(totals.income, 'NGN')}
                </p>
              </div>
            </div>
          </div>

          {/* Total Expenses */}
          <div className="bg-red-50 rounded-lg p-3 sm:p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                  </svg>
                </div>
              </div>
              <div className="ml-3 min-w-0 flex-1">
                <p className="text-sm font-medium text-red-900">Total Expenses</p>
                <p className="text-base sm:text-lg font-semibold text-red-900 break-all">
                  {formatCurrency(totals.expense, 'NGN')}
                </p>
              </div>
            </div>
          </div>

          {/* Net Profit */}
          <div className={`${totals.profit >= 0 ? 'bg-blue-50' : 'bg-orange-50'} rounded-lg p-3 sm:p-4`}>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className={`w-8 h-8 ${totals.profit >= 0 ? 'bg-blue-500' : 'bg-orange-500'} rounded-lg flex items-center justify-center`}>
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-3 min-w-0 flex-1">
                <p className={`text-sm font-medium ${totals.profit >= 0 ? 'text-blue-900' : 'text-orange-900'}`}>
                  Net Profit
                </p>
                <p className={`text-base sm:text-lg font-semibold ${totals.profit >= 0 ? 'text-blue-900' : 'text-orange-900'} break-all`}>
                  {formatCurrency(totals.profit, 'NGN')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="p-4 sm:p-6">
        <div className="space-y-4">
          {data.map((item, index) => {
            const incomeWidth = (item.income / maxValue) * 100;
            const expenseWidth = (item.expense / maxValue) * 100;
            
            return (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">{item.period}</span>
                  <span className={`text-sm font-medium ${item.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(item.profit, 'NGN')}
                  </span>
                </div>
                
                <div className="relative h-16 bg-surface-100 rounded-lg overflow-hidden">
                  {/* Income bar */}
                  <div
                    className="absolute top-0 left-0 h-8 bg-green-500 rounded-sm flex items-center justify-end pr-2"
                    style={{ width: `${incomeWidth}%` }}
                  >
                    {incomeWidth > 20 && (
                      <span className="text-xs text-white font-medium">
                        {formatCurrency(item.income, 'NGN')}
                      </span>
                    )}
                  </div>
                  
                  {/* Expense bar */}
                  <div
                    className="absolute bottom-0 left-0 h-8 bg-red-500 rounded-sm flex items-center justify-end pr-2"
                    style={{ width: `${expenseWidth}%` }}
                  >
                    {expenseWidth > 20 && (
                      <span className="text-xs text-white font-medium">
                        {formatCurrency(item.expense, 'NGN')}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Legend for this period */}
                <div className="flex flex-col sm:flex-row sm:justify-between text-xs text-gray-500 space-y-2 sm:space-y-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-green-500 rounded-sm flex-shrink-0"></div>
                      <span className="break-all">Income: {formatCurrency(item.income, 'NGN')}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-red-500 rounded-sm flex-shrink-0"></div>
                      <span className="break-all">Expenses: {formatCurrency(item.expense, 'NGN')}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-surface-50 border-t border-surface-200 rounded-b-xl">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            Showing data for the last {selectedPeriod === '7d' ? '7 days' : '30 days'}
          </span>
          <button className="text-brand-teal hover:text-brand-teal/80 font-medium">
            View Detailed Report
          </button>
        </div>
      </div>
    </div>
  );
}
