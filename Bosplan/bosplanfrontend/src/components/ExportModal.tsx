import { useState } from 'react';
import type { ExportOptions } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport?: (options: ExportOptions) => void;
}

export default function ExportModal({ isOpen, onClose, onExport }: ExportModalProps) {
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: 'csv',
    dateRange: '30d',
    startDate: '',
    endDate: ''
  });

  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate export process
      onExport?.(exportOptions);
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-sm sm:max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-surface-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 min-w-0 flex-1">
              <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Export Data</h3>
                <p className="text-sm text-gray-500 hidden sm:block">Download your financial data</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Export Format */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Export Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="relative">
                <input
                  type="radio"
                  name="format"
                  value="csv"
                  checked={exportOptions.format === 'csv'}
                  onChange={(e) => setExportOptions({ ...exportOptions, format: e.target.value as 'csv' | 'pdf' })}
                  className="sr-only peer"
                />
                <div className="border border-surface-200 rounded-lg p-3 sm:p-4 cursor-pointer peer-checked:border-brand-teal peer-checked:bg-brand-teal/5 hover:border-surface-300 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-medium text-gray-900">CSV</h4>
                      <p className="text-xs text-gray-500">Transaction data</p>
                    </div>
                  </div>
                </div>
              </label>

              <label className="relative">
                <input
                  type="radio"
                  name="format"
                  value="pdf"
                  checked={exportOptions.format === 'pdf'}
                  onChange={(e) => setExportOptions({ ...exportOptions, format: e.target.value as 'csv' | 'pdf' })}
                  className="sr-only peer"
                />
                <div className="border border-surface-200 rounded-lg p-3 sm:p-4 cursor-pointer peer-checked:border-brand-teal peer-checked:bg-brand-teal/5 hover:border-surface-300 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-medium text-gray-900">PDF</h4>
                      <p className="text-xs text-gray-500">P&L summary</p>
                    </div>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Date Range
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="dateRange"
                  value="7d"
                  checked={exportOptions.dateRange === '7d'}
                  onChange={(e) => setExportOptions({ ...exportOptions, dateRange: e.target.value as '7d' | '30d' | 'custom' })}
                  className="w-4 h-4 text-brand-teal border-gray-300 focus:ring-brand-teal"
                />
                <span className="ml-2 text-sm text-gray-700">Last 7 days</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="dateRange"
                  value="30d"
                  checked={exportOptions.dateRange === '30d'}
                  onChange={(e) => setExportOptions({ ...exportOptions, dateRange: e.target.value as '7d' | '30d' | 'custom' })}
                  className="w-4 h-4 text-brand-teal border-gray-300 focus:ring-brand-teal"
                />
                <span className="ml-2 text-sm text-gray-700">Last 30 days</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="dateRange"
                  value="custom"
                  checked={exportOptions.dateRange === 'custom'}
                  onChange={(e) => setExportOptions({ ...exportOptions, dateRange: e.target.value as '7d' | '30d' | 'custom' })}
                  className="w-4 h-4 text-brand-teal border-gray-300 focus:ring-brand-teal"
                />
                <span className="ml-2 text-sm text-gray-700">Custom range</span>
              </label>
            </div>

            {/* Custom Date Inputs */}
            {exportOptions.dateRange === 'custom' && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={exportOptions.startDate}
                    onChange={(e) => setExportOptions({ ...exportOptions, startDate: e.target.value })}
                    max={today}
                    className="w-full px-3 py-2 border border-surface-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={exportOptions.endDate}
                    onChange={(e) => setExportOptions({ ...exportOptions, endDate: e.target.value })}
                    max={today}
                    min={exportOptions.startDate}
                    className="w-full px-3 py-2 border border-surface-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Export Preview */}
          <div className="bg-surface-50 rounded-lg p-4">
            <h5 className="text-sm font-medium text-gray-900 mb-2">Export Preview</h5>
            <div className="text-xs text-gray-600 space-y-1">
              <p>📁 Format: <strong>{exportOptions.format.toUpperCase()}</strong></p>
              <p>📅 Range: <strong>
                {exportOptions.dateRange === '7d' ? 'Last 7 days' :
                 exportOptions.dateRange === '30d' ? 'Last 30 days' :
                 `${exportOptions.startDate || 'Start'} to ${exportOptions.endDate || 'End'}`}
              </strong></p>
              <p>📊 Content: <strong>
                {exportOptions.format === 'csv' 
                  ? 'Full transaction history with amounts, dates, descriptions, and tags'
                  : 'Profit & Loss summary with charts and key financial metrics'}
              </strong></p>
            </div>
          </div>

          {/* Export Button */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 border border-surface-200 rounded-lg hover:bg-surface-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              disabled={isExporting || (exportOptions.dateRange === 'custom' && (!exportOptions.startDate || !exportOptions.endDate))}
              className="flex-1 px-4 py-2 bg-brand-teal text-white rounded-lg hover:bg-brand-teal/90 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isExporting && (
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>{isExporting ? 'Exporting...' : 'Export Data'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
