/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import FootageTab from './components/footage/FootageTab';
import FacebookAdsTab from './components/ads/FacebookAdsTab';
import { TooltipProvider } from '@/components/ui/tooltip';

export default function App() {
  const [activeTab, setActiveTab] = useState('Footage');

  return (
    <TooltipProvider>
      <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'Footage' && <FootageTab />}
        {activeTab === 'Facebook Ads Content' && <FacebookAdsTab />}
        {activeTab !== 'Footage' && activeTab !== 'Facebook Ads Content' && (
          <div className="p-8 text-center text-muted-foreground">
            Content for {activeTab} is coming soon.
          </div>
        )}
      </DashboardLayout>
    </TooltipProvider>
  );
}

