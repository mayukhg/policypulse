import { useState } from 'react';
import { Cog6ToothIcon, UserIcon, BellIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', name: 'Profile', icon: UserIcon },
    { id: 'notifications', name: 'Notifications', icon: BellIcon },
    { id: 'security', name: 'Security', icon: ShieldCheckIcon },
    { id: 'integrations', name: 'Integrations', icon: Cog6ToothIcon },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Manage your account and application preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="mr-3 h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Profile Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Sarah Chen"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="sarah.chen@company.com"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <select className="input-field">
                    <option>Security Analyst</option>
                    <option>Security Engineer</option>
                    <option>Security Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    defaultValue="Cloud Security"
                    className="input-field"
                  />
                </div>
                <div className="pt-4">
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Policy Review Requests</h4>
                    <p className="text-sm text-gray-500">Get notified when policies need your review</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary-600" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Critical Threat Alerts</h4>
                    <p className="text-sm text-gray-500">Immediate notifications for critical security threats</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary-600" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Weekly Reports</h4>
                    <p className="text-sm text-gray-500">Receive weekly security policy summaries</p>
                  </div>
                  <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Service Approval Notifications</h4>
                    <p className="text-sm text-gray-500">When new cloud services are approved</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary-600" />
                </div>
                <div className="pt-4">
                  <button className="btn-primary">Save Preferences</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Security Settings</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Two-Factor Authentication</h4>
                  <p className="text-sm text-gray-500 mb-3">Add an extra layer of security to your account</p>
                  <button className="btn-primary">Enable 2FA</button>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Session Management</h4>
                  <p className="text-sm text-gray-500 mb-3">Manage your active sessions</p>
                  <button className="btn-secondary">View Active Sessions</button>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">API Keys</h4>
                  <p className="text-sm text-gray-500 mb-3">Manage API keys for integrations</p>
                  <button className="btn-secondary">Manage API Keys</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integrations</h3>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">GitHub Repository</h4>
                      <p className="text-sm text-gray-500">Connected to policy repository</p>
                    </div>
                    <span className="bg-success-100 text-success-800 px-2 py-1 rounded text-xs">Connected</span>
                  </div>
                  <div className="mt-3">
                    <button className="btn-secondary text-sm">Configure</button>
                    <button className="btn-danger text-sm ml-2">Disconnect</button>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">AWS CloudTrail</h4>
                      <p className="text-sm text-gray-500">Monitor AWS API calls and usage</p>
                    </div>
                    <span className="bg-success-100 text-success-800 px-2 py-1 rounded text-xs">Connected</span>
                  </div>
                  <div className="mt-3">
                    <button className="btn-secondary text-sm">Configure</button>
                    <button className="btn-danger text-sm ml-2">Disconnect</button>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">Slack Notifications</h4>
                      <p className="text-sm text-gray-500">Send alerts to Slack channels</p>
                    </div>
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">Not Connected</span>
                  </div>
                  <div className="mt-3">
                    <button className="btn-primary text-sm">Connect</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 