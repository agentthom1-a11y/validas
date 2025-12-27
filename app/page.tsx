'use client';

import React from 'react';
import Link from 'next/link';
import Card from './components/ui/Card';
import Button from './components/ui/Button';
import Badge from './components/ui/Badge';
import Progress from './components/ui/Progress';
import BottomNav from './components/layout/BottomNav';
import MobileContainer from './components/layout/MobileContainer';

export default function HomePage() {
  return (
    <>
      <MobileContainer withBottomNav={true}>
        <div className="p-4 space-y-6">
          {/* Header */}
          <div className="pt-2">
            <h1 className="text-2xl font-semibold text-black mb-1">Home</h1>
            <p className="text-sm text-gray-600">Welcome back</p>
          </div>

          {/* Today's Priority */}
          <section>
            <h2 className="text-base font-semibold text-black mb-3">Today&apos;s priority</h2>
            <Card hoverable>
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <Badge variant="info">Action needed</Badge>
                    <h3 className="text-base font-semibold text-black mt-2">
                      Review 12 new survey responses
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Productivity tool validation experiment
                    </p>
                  </div>
                </div>
                <Link href="/validate">
                  <Button fullWidth>Review responses</Button>
                </Link>
              </div>
            </Card>
          </section>

          {/* Active Experiments */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-black">Active experiments</h2>
              <Link href="/validate" className="text-sm font-medium text-black hover:text-gray-700">
                View all
              </Link>
            </div>

            <div className="space-y-3">
              <Card hoverable>
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <Badge>Idea Sprint</Badge>
                      <h3 className="text-base font-semibold text-black mt-2">
                        Productivity tool validation
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        18 of 30 responses • 4 days left
                      </p>
                    </div>
                  </div>
                  <Progress value={60} showLabel={false} />
                </div>
              </Card>

              <Card hoverable>
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <Badge variant="success">Interview</Badge>
                      <h3 className="text-base font-semibold text-black mt-2">
                        Customer pain point discovery
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        3 of 5 interviews completed
                      </p>
                    </div>
                  </div>
                  <Progress value={60} showLabel={false} />
                </div>
              </Card>
            </div>
          </section>

          {/* Satisfaction Snapshot */}
          <section>
            <h2 className="text-base font-semibold text-black mb-3">Satisfaction snapshot</h2>
            <Card>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">CSAT</p>
                    <p className="text-2xl font-semibold text-black">4.2</p>
                    <p className="text-xs text-green-600 mt-1">+5% from last month</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">NPS</p>
                    <p className="text-2xl font-semibold text-black">+42</p>
                    <p className="text-xs text-red-600 mt-1">-3 from last quarter</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Response rate</p>
                    <p className="text-2xl font-semibold text-black">28%</p>
                    <p className="text-xs text-gray-500 mt-1">87 responses</p>
                  </div>
                </div>
                <Link href="/improve">
                  <Button variant="secondary" fullWidth size="sm">
                    View details
                  </Button>
                </Link>
              </div>
            </Card>
          </section>

          {/* Next Best Step */}
          <section className="pb-4">
            <h2 className="text-base font-semibold text-black mb-3">Next best step</h2>
            <Card variant="elevated">
              <div className="space-y-3">
                <div>
                  <h3 className="text-base font-semibold text-black">
                    Complete your first validation
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Make a decision on your productivity tool experiment. You have enough data to proceed.
                  </p>
                </div>
                <Link href="/validate">
                  <Button fullWidth>Make decision</Button>
                </Link>
              </div>
            </Card>
          </section>
        </div>
      </MobileContainer>
      <BottomNav />
    </>
  );
}
