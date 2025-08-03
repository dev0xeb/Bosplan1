import { useState } from 'react';
import NavBar from '../components/NavBar';
import SideBar from '../components/SideBar';
import BusinessCard from '../components/BusinessCard';
import AccountCard from '../components/AccountCard';
import TransactionTable from '../components/TransactionTable';
import PLSummary from '../components/PLSummary';
import DigestSettings from '../components/DigestSettings';
import ExportModal from '../components/ExportModal';
import InviteInvestor from '../components/InviteInvestor';
import {
  mockBusinesses,
  mockAccounts,
  mockTransactions,
  mockPLData,
  getAccountsByBusinessId,
  formatCurrency
} from '../data/mockData';
import type { ExportOptions, DigestSettings as DigestSettingsType, InvestorInvite } from '../types';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  // Calculate totals
  const totalBusinesses = mockBusinesses.length;
  const totalBalance = mockBusinesses.reduce((sum, business) => sum + business.totalBalance, 0);
  const totalAccounts = mockAccounts.length;

  // Get recent transactions (last 10)
  const recentTransactions = mockTransactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  const handleExport = (options: ExportOptions) => {
    console.log('Exporting with options:', options);
    // Simulate file download
    const filename = `bosplan-export-${Date.now()}.${options.format}`;
    alert(`Export started: ${filename}`);
  };

  const handleDigestSave = (settings: DigestSettingsType) => {
    console.log('Digest settings saved:', settings);
    alert('Digest settings saved successfully!');
  };

  const handleInvestorInvite = (invite: InvestorInvite) => {
    console.log('Investor invited:', invite);
    alert(`Invitation sent to ${invite.email}!`);
  };

  const renderMainContent = () => {
    switch (activeView) {
      case 'digest':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Digest Settings</h1>
              <p className="text-gray-600">Configure your financial summaries and notifications</p>
            </div>
            <DigestSettings onSave={handleDigestSave} />
          </div>
        );

      case 'export':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Export Data</h1>
                <p className="text-gray-600">Download your financial data and reports</p>
              </div>
              <button
                onClick={() => setExportModalOpen(true)}
                className="px-4 py-2 bg-brand-teal text-white rounded-lg hover:bg-brand-teal/90 flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>New Export</span>
              </button>
            </div>
            
            {/* Export History */}
            <div className="bg-white rounded-xl shadow-sm border border-surface-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Exports</h3>
              <div className="space-y-3">
                {[
                  { name: 'Transaction History - January 2025.csv', date: '2025-01-15', size: '2.1 MB' },
                  { name: 'P&L Summary - Q4 2024.pdf', date: '2025-01-10', size: '1.5 MB' },
                  { name: 'Account Statements - December 2024.csv', date: '2025-01-05', size: '3.2 MB' }
                ].map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-surface-100 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-surface-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{file.name}</p>
                        <p className="text-sm text-gray-500">{file.date} • {file.size}</p>
                      </div>
                    </div>
                    <button className="text-brand-teal hover:text-brand-teal/80">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'invite':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Invite Investors</h1>
              <p className="text-gray-600">Share read-only access to your financial data with investors</p>
            </div>
            <InviteInvestor businesses={mockBusinesses} onInvite={handleInvestorInvite} />
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
              <p className="text-gray-600">Manage your account and preferences</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-surface-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
              <p className="text-gray-600">Settings panel coming soon...</p>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            {/* Header Stats */}
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Financial Dashboard</h1>
              <p className="text-sm sm:text-base text-gray-600">Overview of your business accounts and performance</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-surface-200 p-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">Total Businesses</p>
                    <p className="text-2xl font-bold text-gray-900">{totalBusinesses}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-surface-200 p-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">Total Balance</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalBalance, 'NGN')}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-surface-200 p-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">Connected Accounts</p>
                    <p className="text-2xl font-bold text-gray-900">{totalAccounts}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-surface-200 p-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">This Month</p>
                    <p className="text-2xl font-bold text-green-600">+12.5%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Cards */}
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Your Businesses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {mockBusinesses.map((business) => (
                  <BusinessCard
                    key={business.id}
                    business={business}
                    accounts={getAccountsByBusinessId(business.id)}
                    onClick={() => console.log('Selected business:', business.id)}
                  />
                ))}
              </div>
            </div>

            {/* Accounts and Analytics */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Recent Accounts */}
              <div className="xl:col-span-1">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Accounts</h2>
                <div className="space-y-3">
                  {mockAccounts.slice(0, 4).map((account) => (
                    <AccountCard key={account.id} account={account} />
                  ))}
                </div>
              </div>

              {/* P&L Summary */}
              <div className="xl:col-span-2">
                <PLSummary data={mockPLData} />
              </div>
            </div>

            {/* Recent Transactions */}
            <TransactionTable transactions={recentTransactions} />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Navigation */}
      <NavBar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        {/* Sidebar */}
        <SideBar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onNavigate={setActiveView}
          activeView={activeView}
        />
        
        {/* Main Content */}
        <main className="flex-1 lg:ml-64 pt-16">
          <div className="p-4 sm:p-6">
            {renderMainContent()}
          </div>
        </main>
      </div>

      {/* Export Modal */}
      <ExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        onExport={handleExport}
      />
    </div>
  );
}
