'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ConnectedAccountsCard from '@/components/dashboard/ConnectedAccountsCard';
import AccountHealthCard from '@/components/dashboard/AccountHealthCard';
import TrendingTopicsCard from '@/components/dashboard/TrendingTopicsCard';
import AIAlertsCard from '@/components/dashboard/AIAlertsCard';
import RecommendationsFeedCard from '@/components/dashboard/RecommendationsFeedCard';
import CreatePostModal from '@/components/modals/CreatePostModal';
import { connectedAccounts, healthMetrics, trendingTopics, aiAlerts, recommendations } from '@/lib/mockData';

import Link from 'next/link';

function DashboardContent() {
  const searchParams = useSearchParams();
  const showCreatePostModal = searchParams.get('modal') === 'create-post';

  return (
    <>
      <div className="p-8 space-y-6">
        {/* Top Section */}
        <div className="flex justify-between items-center mb-2">
           <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard Home</h1>
              <p className="text-sm text-slate-500">Welcome back, Alex. Here's what's happening today.</p>
           </div>
           
           <Link 
             href="?modal=create-post" 
             scroll={false}
             className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
           >
             <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white text-emerald-500 text-lg">
              <span className="material-icons">
                +
              </span>
              </span>
             New Post
           </Link>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ConnectedAccountsCard accounts={connectedAccounts} />
          <AccountHealthCard metrics={healthMetrics} />
          <TrendingTopicsCard topics={trendingTopics} />
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecommendationsFeedCard recommendations={recommendations} />
          </div>
          <div className="lg:col-span-1">
             <AIAlertsCard alerts={aiAlerts} />
          </div>
        </div>
      </div>

      {showCreatePostModal && <CreatePostModal />}
    </>
  );
}

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      <Suspense fallback={
        <div className="p-6 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-slate-600">Loading dashboard...</p>
          </div>
        </div>
      }>
        <DashboardContent />
      </Suspense>
    </DashboardLayout>
  );
}
