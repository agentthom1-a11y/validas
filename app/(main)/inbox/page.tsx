'use client';

import React, { useState } from 'react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function InboxPage() {
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'survey', label: 'Survey responses' },
    { id: 'interview', label: 'Interview notes' },
    { id: 'direct', label: 'Direct messages' },
  ];

  return (
    <div>
      <TopBar title="Inbox" />
      
      <div>
        {/* Filter Tabs */}
        <div className="sticky top-14 z-30 bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                  filter === f.id
                    ? 'bg-black text-white'
                    : 'bg-gray-50 text-black hover:bg-gray-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Response List */}
        <div className="p-4 space-y-3">
          <Card hoverable>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge>Survey response</Badge>
                <Badge>Onboarding</Badge>
              </div>
              <p className="text-sm text-black">
                &quot;The onboarding is confusing. I didn&apos;t know where to start and the pricing page doesn&apos;t load on mobile.&quot;
              </p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  <div>Customer A</div>
                  <div>customer-a@example.com</div>
                </div>
                <span className="text-xs text-gray-500">2 hours ago</span>
              </div>
            </div>
          </Card>

          <Card hoverable>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="success">Interview notes</Badge>
              </div>
              <p className="text-sm text-black font-semibold">
                Customer pain point discovery - Session 3
              </p>
              <p className="text-sm text-gray-600">
                Key themes: Manual process takes 2+ hours, pricing concerns, needs mobile access
              </p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  <div>Customer B</div>
                </div>
                <span className="text-xs text-gray-500">5 hours ago</span>
              </div>
            </div>
          </Card>

          <Card hoverable>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge>Direct message</Badge>
                <Badge variant="success">Feature</Badge>
              </div>
              <p className="text-sm text-black">
                &quot;Love the simplicity! Would be great to have export to CSV though. Otherwise perfect for what I need.&quot;
              </p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  <div>Customer C</div>
                  <div>customer-c@example.com</div>
                </div>
                <span className="text-xs text-gray-500">1 day ago</span>
              </div>
            </div>
          </Card>

          <Card hoverable>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge>Survey response</Badge>
                <Badge variant="error">Bug</Badge>
              </div>
              <p className="text-sm text-black">
                &quot;App crashes when I try to upload images on iOS. Happened 3 times today.&quot;
              </p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  <div>Customer D</div>
                  <div>customer-d@example.com</div>
                </div>
                <span className="text-xs text-gray-500">2 days ago</span>
              </div>
            </div>
          </Card>

          <Card hoverable>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="info">CSAT response</Badge>
              </div>
              <p className="text-sm text-black">
                Score: 5/5 - &quot;Fast support response. Problem solved in minutes. Thank you!&quot;
              </p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  <div>Customer E</div>
                  <div>customer-e@example.com</div>
                </div>
                <span className="text-xs text-gray-500">3 days ago</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
