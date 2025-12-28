'use client';

import React from 'react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

export default function ImprovePage() {
  return (
    <div>
      <TopBar title="Improve" />
      
      <div className="p-4 space-y-6">
        {/* Satisfaction Overview */}
        <section>
          <h2 className="text-base font-semibold text-black mb-3">Satisfaction overview</h2>
          <Card>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">CSAT</p>
                  <p className="text-2xl font-semibold text-black">4.2 / 5.0</p>
                  <p className="text-xs text-green-600 mt-1">+5% from last month</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">NPS</p>
                  <p className="text-2xl font-semibold text-black">+42</p>
                  <p className="text-xs text-red-600 mt-1">-3 from last quarter</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">CES</p>
                  <p className="text-2xl font-semibold text-black">3.8 / 5.0</p>
                  <p className="text-xs text-gray-600 mt-1">65% found it easy</p>
                </div>
              </div>
              <Button variant="secondary" fullWidth size="sm">
                Send satisfaction survey
              </Button>
            </div>
          </Card>
        </section>

        {/* Top Issues */}
        <section>
          <h2 className="text-base font-semibold text-black mb-3">Top dissatisfaction drivers</h2>
          
          <div className="space-y-3">
            <Card hoverable>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="error">High impact</Badge>
                  <span className="text-xs text-gray-500">12 mentions</span>
                </div>
                <h3 className="text-base font-semibold text-black">
                  Onboarding confusion
                </h3>
                <p className="text-sm text-gray-600">
                  Avg CSAT: 2.8 • Mobile experience unclear
                </p>
              </div>
            </Card>

            <Card hoverable>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="warning">Medium impact</Badge>
                  <span className="text-xs text-gray-500">8 mentions</span>
                </div>
                <h3 className="text-base font-semibold text-black">
                  Mobile app bugs
                </h3>
                <p className="text-sm text-gray-600">
                  Avg CSAT: 3.1 • Performance and crashes
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Feedback Inbox */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-black">Recent feedback</h2>
            <button className="text-sm font-medium text-black hover:text-gray-700">
              View all
            </button>
          </div>
          
          <div className="space-y-3">
            <Card hoverable>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge>Onboarding</Badge>
                  <Badge>Mobile</Badge>
                </div>
                <p className="text-sm text-black">
                  &quot;The onboarding is confusing. I didn&apos;t know where to start and the pricing page doesn&apos;t load on mobile.&quot;
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Customer A • 2 hours ago</span>
                  <span>Direct message</span>
                </div>
              </div>
            </Card>

            <Card hoverable>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="success">Feature</Badge>
                </div>
                <p className="text-sm text-black">
                  &quot;Love the simplicity! Would be great to have export to CSV though.&quot;
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Customer B • 5 hours ago</span>
                  <span>Survey response</span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Priority Backlog */}
        <section className="pb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-black">Priority backlog</h2>
            <button className="text-sm font-medium text-black hover:text-gray-700">
              View all
            </button>
          </div>
          
          <div className="space-y-3">
            <Card hoverable>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="error">Priority: 85</Badge>
                  <Badge>To do</Badge>
                </div>
                <h3 className="text-base font-semibold text-black">
                  Fix mobile onboarding flow
                </h3>
                <div className="flex gap-2 text-xs text-gray-600">
                  <span>Impact: High</span>
                  <span>•</span>
                  <span>Effort: Small</span>
                  <span>•</span>
                  <span>12 customers affected</span>
                </div>
              </div>
            </Card>

            <Card hoverable>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="warning">Priority: 50</Badge>
                  <Badge>To do</Badge>
                </div>
                <h3 className="text-base font-semibold text-black">
                  Add CSV export feature
                </h3>
                <div className="flex gap-2 text-xs text-gray-600">
                  <span>Impact: Medium</span>
                  <span>•</span>
                  <span>Effort: Medium</span>
                  <span>•</span>
                  <span>6 requests</span>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
