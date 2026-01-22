import React from 'react';
import { ConnectedAccount } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

interface ConnectedAccountsCardProps {
  accounts: ConnectedAccount[];
}

const platformSvgs: Record<string, string> = {
  linkedin: '/assets/applogos/linkedin1.1.svg',
  instagram: '/assets/applogos/instagram1.1.svg',
  tiktok: '/assets/dashboard_icons/tiktok.svg', // Placeholder
  facebook: '/assets/dashboard_icons/facebook.svg', // Placeholder
  twitter: '/assets/dashboard_icons/twitter.svg', // Placeholder
  youtube: '/assets/dashboard_icons/youtube.svg', // Placeholder
};

export default function ConnectedAccountsCard({ accounts }: ConnectedAccountsCardProps) {
  // Only show first 2 accounts as per Figma design
  const displayAccounts = accounts.slice(0, 2);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-slate-800">Connected Accounts</h2>
        <span className="bg-emerald-50 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-lg">
           All Active
        </span>
      </div>

      <div className="space-y-3">
        {displayAccounts.map((account) => (
          <div key={account.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden shrink-0">
                 <Image
                  src={platformSvgs[account.platform.toLowerCase()] || '/assets/dashboard_icons/tiktok.svg'}
                  alt={account.platform}
                  fill
                  className="object-cover" 
                />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 capitalize">{account.platform}</p>
                <p className="text-[10px] text-slate-500">{account.username}</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-xs font-bold text-emerald-600">
                {account.platform === 'linkedin' ? '+1.2k' : '+458'}
              </p>
              <p className="text-[9px] text-slate-400 font-medium whitespace-nowrap">
                {account.platform === 'linkedin' ? 'New Reach' : 'Engagement'}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <Link 
          href="/connections"
          className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors"
        >
          Manage Connections
        </Link>
      </div>
    </div>
  );
}
