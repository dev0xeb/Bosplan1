import { useState } from 'react';
import type { InvestorInvite, Business } from '../types';

interface InviteInvestorProps {
  businesses: Business[];
  onInvite?: (invite: InvestorInvite) => void;
}

export default function InviteInvestor({ businesses, onInvite }: InviteInvestorProps) {
  const [invite, setInvite] = useState<InvestorInvite>({
    email: '',
    businessId: businesses[0]?.id || '',
    permissions: 'view-only'
  });

  const [invitedInvestors, setInvitedInvestors] = useState([
    {
      id: 'inv_001',
      email: 'investor1@example.com',
      businessName: 'Clinton Ventures',
      status: 'active',
      invitedDate: '2025-01-10'
    },
    {
      id: 'inv_002',
      email: 'investor2@example.com',
      businessName: 'Tech Solutions Ltd',
      status: 'pending',
      invitedDate: '2025-01-12'
    }
  ]);

  const [isSending, setIsSending] = useState(false);

  const handleInvite = async () => {
    if (!invite.email || !invite.businessId) return;

    setIsSending(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
      
      // Add to invited investors list
      const business = businesses.find(b => b.id === invite.businessId);
      const newInvite = {
        id: `inv_${Date.now()}`,
        email: invite.email,
        businessName: business?.name || '',
        status: 'pending',
        invitedDate: new Date().toISOString().split('T')[0]
      };
      
      setInvitedInvestors([...invitedInvestors, newInvite]);
      onInvite?.(invite);
      
      // Reset form
      setInvite({
        email: '',
        businessId: businesses[0]?.id || '',
        permissions: 'view-only'
      });
    } catch (error) {
      console.error('Failed to send invite:', error);
    } finally {
      setIsSending(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Send Invitation */}
      <div className="bg-white rounded-xl shadow-sm border border-surface-200">
        <div className="p-4 sm:p-6 border-b border-surface-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Invite Investor</h3>
              <p className="text-sm text-gray-500">Grant read-only access to your financial data</p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Investor Email Address
            </label>
            <input
              type="email"
              value={invite.email}
              onChange={(e) => setInvite({ ...invite, email: e.target.value })}
              placeholder="investor@example.com"
              className="w-full px-3 py-2 border border-surface-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
            />
          </div>

          {/* Business Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Business
            </label>
            <select
              value={invite.businessId}
              onChange={(e) => setInvite({ ...invite, businessId: e.target.value })}
              className="w-full px-3 py-2 border border-surface-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
            >
              {businesses.map((business) => (
                <option key={business.id} value={business.id}>
                  {business.name}
                </option>
              ))}
            </select>
          </div>

          {/* Permissions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Access Level
            </label>
            <div className="bg-surface-50 border border-surface-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">View-Only Access</h4>
                    <p className="text-xs text-gray-500">Can view balances, transactions, and reports. Cannot make changes.</p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-brand-teal rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Access Details */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h5 className="text-sm font-medium text-blue-900 mb-2">What investors can access:</h5>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• View account balances and transaction history</li>
              <li>• Access profit & loss summaries and reports</li>
              <li>• Export financial data (CSV/PDF)</li>
              <li>• Receive digest notifications (if enabled)</li>
            </ul>
            <h5 className="text-sm font-medium text-blue-900 mt-3 mb-2">What investors cannot do:</h5>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• Make transactions or transfers</li>
              <li>• Modify account settings</li>
              <li>• Invite other users</li>
              <li>• Access sensitive account details</li>
            </ul>
          </div>

          {/* Send Button */}
          <button
            onClick={handleInvite}
            disabled={!invite.email || !invite.businessId || isSending}
            className="w-full px-4 py-2 bg-brand-teal text-white rounded-lg hover:bg-brand-teal/90 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSending && (
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{isSending ? 'Sending Invitation...' : 'Send Invitation'}</span>
          </button>
        </div>
      </div>

      {/* Invited Investors List */}
      <div className="bg-white rounded-xl shadow-sm border border-surface-200">
        <div className="p-4 sm:p-6 border-b border-surface-200">
          <h3 className="text-lg font-semibold text-gray-900">Invited Investors</h3>
          <p className="text-sm text-gray-500">Manage investor access to your businesses</p>
        </div>

        <div className="divide-y divide-surface-200">
          {invitedInvestors.map((investor) => (
            <div key={investor.id} className="p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 font-medium text-sm">
                    {investor.email.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{investor.email}</p>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>{investor.businessName}</span>
                    <span>•</span>
                    <span>Invited {new Date(investor.invitedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(investor.status)}`}>
                  {investor.status}
                </span>
                <button className="text-gray-400 hover:text-red-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {invitedInvestors.length === 0 && (
          <div className="p-12 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No investors invited</h3>
            <p className="mt-1 text-sm text-gray-500">
              Start by inviting investors to share access to your financial data.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
