import { useState } from 'react';
import type { DigestSettings as DigestSettingsType } from '../types';

interface DigestSettingsProps {
  onSave?: (settings: DigestSettingsType) => void;
}

export default function DigestSettings({ onSave }: DigestSettingsProps) {
  const [settings, setSettings] = useState<DigestSettingsType>({
    email: 'clinton@example.com',
    emailEnabled: true,
    whatsappEnabled: false,
    frequency: 'daily'
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      onSave?.(settings);
      // Show success message (could be replaced with a proper toast notification)
    } catch (error) {
      console.error('Failed to save settings:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-surface-200">
      {/* Header */}
      <div className="p-4 sm:p-6 border-b border-surface-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Digest Settings</h3>
            <p className="text-sm text-gray-500">Configure your daily and weekly summaries</p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
        {/* Email Settings */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-900">Email Notifications</h4>
          
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-700">Enable Email Digest</label>
                <p className="text-xs text-gray-500">Receive financial summaries via email</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.emailEnabled}
                  onChange={(e) => setSettings({ ...settings, emailEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-teal/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-teal"></div>
              </label>
            </div>

            {settings.emailEnabled && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full px-3 py-2 border border-surface-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
                  placeholder="Enter your email address"
                />
              </div>
            )}
          </div>
        </div>

        {/* WhatsApp Settings */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-900">WhatsApp Notifications</h4>
          
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-700">Enable WhatsApp Digest</label>
                <p className="text-xs text-gray-500">Receive financial summaries via WhatsApp</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.whatsappEnabled}
                  onChange={(e) => setSettings({ ...settings, whatsappEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-teal/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-teal"></div>
              </label>
            </div>

            {settings.whatsappEnabled && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-start space-y-3 sm:space-y-0 sm:space-x-3">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0 self-start">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.292z"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-sm font-medium text-green-900">WhatsApp Integration</h5>
                    <p className="text-xs text-green-700 mt-1">
                      To receive WhatsApp notifications, you'll need to connect your WhatsApp number.
                      Click the button below to start the verification process.
                    </p>
                    <button className="mt-2 px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors">
                      Connect WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Frequency Settings */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-900">Digest Frequency</h4>
          
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="frequency"
                value="daily"
                checked={settings.frequency === 'daily'}
                onChange={(e) => setSettings({ ...settings, frequency: e.target.value as 'daily' | 'weekly' })}
                className="w-4 h-4 text-brand-teal border-gray-300 focus:ring-brand-teal"
              />
              <span className="ml-2 text-sm text-gray-700">Daily digest</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="frequency"
                value="weekly"
                checked={settings.frequency === 'weekly'}
                onChange={(e) => setSettings({ ...settings, frequency: e.target.value as 'daily' | 'weekly' })}
                className="w-4 h-4 text-brand-teal border-gray-300 focus:ring-brand-teal"
              />
              <span className="ml-2 text-sm text-gray-700">Weekly digest</span>
            </label>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-surface-50 rounded-lg p-4">
          <h5 className="text-sm font-medium text-gray-900 mb-2">Digest Preview</h5>
          <div className="text-xs text-gray-600 space-y-1">
            <p>📊 Your {settings.frequency} BosPlan digest will include:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Total balance across all accounts</li>
              <li>Income and expense summary</li>
              <li>Top transactions</li>
              <li>Profit/loss overview</li>
              <li>Key financial insights</li>
            </ul>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4 border-t border-surface-200">
          <button
            onClick={handleSave}
            disabled={isSaving || (!settings.emailEnabled && !settings.whatsappEnabled)}
            className="px-6 py-2 bg-brand-teal text-white rounded-lg hover:bg-brand-teal/90 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isSaving && (
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
            <span>{isSaving ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
