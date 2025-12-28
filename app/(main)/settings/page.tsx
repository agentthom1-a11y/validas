'use client';

import React from 'react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import Divider from '../../components/ui/Divider';

export default function SettingsPage() {
  const menuItems = [
    {
      section: 'Account',
      items: [
        { label: 'Workspace settings', href: '/settings/workspace' },
        { label: 'Team members', href: '/settings/team' },
        { label: 'Billing', href: '/settings/billing' },
      ],
    },
    {
      section: 'Configuration',
      items: [
        { label: 'Integrations', href: '/settings/integrations' },
        { label: 'Privacy & data', href: '/settings/privacy' },
        { label: 'Notifications', href: '/settings/notifications' },
      ],
    },
    {
      section: 'Support',
      items: [
        { label: 'Help center', href: '#' },
        { label: 'Contact support', href: '#' },
        { label: 'Feature requests', href: '#' },
      ],
    },
  ];

  return (
    <div>
      <TopBar title="Settings" />
      
      <div className="p-4 space-y-6">
        {/* Profile Section */}
        <Card>
          <div className="space-y-3">
            <div>
              <h3 className="text-base font-semibold text-black">John Doe</h3>
              <p className="text-sm text-gray-600">john@example.com</p>
            </div>
            <Divider spacing="sm" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-black">Plan</p>
                <p className="text-xs text-gray-600">Free tier</p>
              </div>
              <button className="text-sm font-medium text-black hover:text-gray-700">
                Upgrade
              </button>
            </div>
          </div>
        </Card>

        {/* Menu Sections */}
        {menuItems.map((section, idx) => (
          <section key={idx}>
            <h2 className="text-sm font-semibold text-gray-600 mb-3 px-1">
              {section.section}
            </h2>
            <Card padding="none">
              {section.items.map((item, itemIdx) => (
                <React.Fragment key={itemIdx}>
                  <button className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors">
                    <span className="text-base text-black">{item.label}</span>
                    <span className="text-gray-400">→</span>
                  </button>
                  {itemIdx < section.items.length - 1 && (
                    <Divider spacing="sm" inset />
                  )}
                </React.Fragment>
              ))}
            </Card>
          </section>
        ))}

        {/* Sign Out */}
        <div className="pb-4">
          <Card>
            <button className="w-full text-center text-base font-medium text-red-600 hover:text-red-700">
              Sign out
            </button>
          </Card>
        </div>

        {/* App Info */}
        <div className="text-center text-xs text-gray-500 pb-4">
          <p>VALIDA v1.0.0</p>
          <p className="mt-1">© 2024 • Privacy • Terms</p>
        </div>
      </div>
    </div>
  );
}
