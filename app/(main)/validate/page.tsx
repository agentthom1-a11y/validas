'use client';

import React from 'react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';

export default function ValidatePage() {
  const hasExperiments = true;

  return (
    <div>
      <TopBar title="Validate" />
      
      <div className="p-4 space-y-6">
        {/* Experiment Templates */}
        <section>
          <h2 className="text-base font-semibold text-black mb-3">Start new validation</h2>
          
          <div className="space-y-3">
            <Card hoverable>
              <div className="space-y-2">
                <Badge>5-step wizard</Badge>
                <h3 className="text-base font-semibold text-black">
                  Idea Validation Sprint
                </h3>
                <p className="text-sm text-gray-600">
                  Test demand for a new idea with surveys, interviews, or landing pages
                </p>
                <div className="pt-2">
                  <Button variant="secondary" fullWidth size="sm">
                    Start sprint
                  </Button>
                </div>
              </div>
            </Card>

            <Card hoverable>
              <div className="space-y-2">
                <Badge>Guided setup</Badge>
                <h3 className="text-base font-semibold text-black">
                  Customer Interview
                </h3>
                <p className="text-sm text-gray-600">
                  Deep dive into customer pain points and willingness to pay
                </p>
                <div className="pt-2">
                  <Button variant="secondary" fullWidth size="sm">
                    Plan interview
                  </Button>
                </div>
              </div>
            </Card>

            <Card hoverable>
              <div className="space-y-2">
                <Badge>Quick test</Badge>
                <h3 className="text-base font-semibold text-black">
                  Landing Offer Test
                </h3>
                <p className="text-sm text-gray-600">
                  Measure real interest with a landing page before building
                </p>
                <div className="pt-2">
                  <Button variant="secondary" fullWidth size="sm">
                    Create test
                  </Button>
                </div>
              </div>
            </Card>

            <Card hoverable>
              <div className="space-y-2">
                <Badge>Pricing</Badge>
                <h3 className="text-base font-semibold text-black">
                  Price & Package Test
                </h3>
                <p className="text-sm text-gray-600">
                  Find the right price point and packaging for your offer
                </p>
                <div className="pt-2">
                  <Button variant="secondary" fullWidth size="sm">
                    Test pricing
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Active Experiments */}
        {hasExperiments ? (
          <section className="pb-4">
            <h2 className="text-base font-semibold text-black mb-3">Active experiments</h2>
            
            <div className="space-y-3">
              <Card hoverable>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge>Idea Sprint</Badge>
                    <Badge variant="warning">Decision needed</Badge>
                  </div>
                  <h3 className="text-base font-semibold text-black">
                    Productivity tool validation
                  </h3>
                  <p className="text-sm text-gray-600">
                    18 of 30 responses • 4 days left
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button variant="secondary" fullWidth size="sm">
                      View results
                    </Button>
                    <Button fullWidth size="sm">
                      Make decision
                    </Button>
                  </div>
                </div>
              </Card>

              <Card hoverable>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="success">Interview</Badge>
                    <Badge>In progress</Badge>
                  </div>
                  <h3 className="text-base font-semibold text-black">
                    Customer pain point discovery
                  </h3>
                  <p className="text-sm text-gray-600">
                    3 of 5 interviews completed
                  </p>
                  <div className="pt-2">
                    <Button variant="secondary" fullWidth size="sm">
                      View notes
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </section>
        ) : (
          <EmptyState
            title="No experiments yet"
            description="Create your first validation test to start gathering customer insights"
            action={{
              label: 'Start validation',
              onClick: () => {},
            }}
          />
        )}
      </div>
    </div>
  );
}
