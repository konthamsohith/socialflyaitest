'use client';

import { useState } from 'react';
import Image from 'next/image';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ConnectedAccount } from '@/types';

// Mock data based on Figma
const allAccounts: ConnectedAccount[] = [
  {
    id: '1',
    platform: 'linkedin',
    username: '@alex_rivera_pro',
    followers: 12400,
    isConnected: true,
    lastSync: '2 mins ago',
    reach: '12.4k+',
    status: 'connected',
  },
  {
    id: '2',
    platform: 'tiktok',
    username: '@alex_rivera_pro',
    followers: 2400,
    isConnected: true,
    lastSync: '2 mins ago',
    reach: '2.4k+',
    status: 'connected',
  },
  {
    id: '3',
    platform: 'instagram',
    username: '@alex.creative',
    followers: 0, 
    isConnected: true,
    lastSync: 'Expired',
    reach: '--',
    status: 'action_required', 
  },
  {
    id: '4',
    platform: 'facebook',
    username: '',
    followers: 0,
    isConnected: false,
    status: 'disconnected',
  },
  {
    id: '5',
    platform: 'twitter',
    username: '',
    followers: 0,
    isConnected: false,
    status: 'disconnected',
  },
  {
    id: '6',
    platform: 'youtube',
    username: '',
    followers: 0,
    isConnected: false,
    status: 'disconnected',
  },
];

const platformSvgs: Record<string, string> = {
  linkedin: '/assets/applogos/linkedin1.1.svg',
  instagram: '/assets/applogos/instagram1.1.svg',
  tiktok: '/assets/dashboard_icons/tiktok.svg',
  facebook: '/assets/dashboard_icons/facebook.svg',
  twitter: '/assets/dashboard_icons/twitter.svg',
  youtube: '/assets/dashboard_icons/youtube.svg',
};

// Reusable Button Component for cards
const CardButton = ({ 
  icon, 
  label, 
  onClick, 
  variant = 'default' 
}: { 
  icon?: string; 
  label: string; 
  onClick?: () => void; 
  variant?: 'default' | 'primary' | 'danger' 
}) => {
    return (
        <button 
           onClick={onClick}
           className={`
             h-[63px] flex-1 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors
             ${variant === 'default' ? 'hover:bg-slate-50 text-slate-600' : ''}
             ${variant === 'primary' ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-500' : ''}
           `}
        >
            {icon && <span className="material-icons text-2xl">{icon}</span>}
            <span className="text-[10px] font-bold">{label}</span>
        </button>
    );
}

export default function ConnectionPage() {
  const [accounts, setAccounts] = useState<ConnectedAccount[]>(allAccounts);

  const connectedAccounts = accounts.filter(a => a.isConnected);
  const disconnectedAccounts = accounts.filter(a => !a.isConnected);

  return (
    <DashboardLayout>
      <div className="p-8 max-w-[1248px] mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Manage Connections</h1>
            <p className="text-sm text-slate-500 mt-1">Connect and manage your social media accounts to streamline your workflow.</p>
          </div>
          <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-sm transition-colors">
            <span className="material-icons">+</span>
            <span className="text-sm font-bold">Connect New Account</span>
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Connected Cards */}
          {connectedAccounts.map((account) => (
             <div key={account.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative h-[310px]">
                {/* Top Section */}
                <div className="flex justify-between items-start mb-12">
                   <div className="w-12 h-12 relative rounded-xl overflow-hidden shadow-sm">
                       <Image 
                          src={platformSvgs[account.platform.toLowerCase()] || '/assets/dashboard_icons/tiktok.svg'} 
                          alt={account.platform}
                          fill
                          className="object-cover"
                        />
                   </div>
                   <div className={`
                       px-2.5 py-1 rounded-full flex items-center gap-1.5
                       ${account.status === 'connected' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}
                   `}>
                       <span className="material-icons text-[10px]">{account.status === 'connected' ? 'check_circle' : 'warning'}</span>
                       <span className="text-[10px] font-bold">{account.status === 'connected' ? 'Connected' : 'Action Required'}</span>
                   </div>
                </div>

                {/* Info Section */}
                <div className="mb-8">
                    <h3 className="text-base font-bold text-slate-900 capitalize mb-1">{account.platform}</h3>
                    <p className="text-xs text-slate-500 mb-6">{account.username}</p>
                    
                    <div className="flex border-t border-slate-100 pt-4">
                        <div className="w-1/2 border-r border-slate-100 mr-4">
                            <p className="text-[10px] text-slate-400 font-bold tracking-tight mb-1">Last Sync</p>
                            <p className="text-xs text-slate-700 font-medium">{account.lastSync}</p>
                        </div>
                        <div className="w-1/2">
                            <p className="text-[10px] text-slate-400 font-bold tracking-tight mb-1">Reach</p>
                            <p className="text-xs text-emerald-600 font-medium">{account.reach}</p>
                        </div>
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="absolute bottom-6 left-6 right-6 flex gap-2">
                    <CardButton label="Re-auth" icon="refresh" variant={account.status === 'action_required' ? 'primary' : 'default'} />
                    <CardButton label="Settings" icon="settings" />
                    <CardButton label="Disconnect" icon="link_off" />
                </div>
             </div>
          ))}

          {/* Disconnected Cards */}
          {disconnectedAccounts.map((account) => (
            <div key={account.id} className="bg-slate-50/50 rounded-2xl p-6 border border-slate-200 h-[216px] flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 relative rounded-xl overflow-hidden shadow-sm mb-6 grayscale opacity-80">
                       <Image 
                          src={platformSvgs[account.platform.toLowerCase()] || '/assets/dashboard_icons/tiktok.svg'} 
                          alt={account.platform}
                          fill
                          className="object-cover"
                        />
                </div>
                <h3 className="text-base font-bold text-slate-800 capitalize mb-1">{account.platform}</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-6">Not Connected</p>
                
                <button className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-6 rounded-lg transition-colors">
                    Connect
                </button>
            </div>
          ))}
        </div>

        {/* Security Footer */}
        <div className="bg-white rounded-2xl p-6 flex items-center justify-between border border-slate-100">
             <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                     <span className="material-icons text-emerald-500">verified_user</span>
                 </div>
                 <div>
                     <h4 className="text-sm font-bold text-slate-900">Security & Privacy</h4>
                     <p className="text-xs text-slate-500 mt-1">Socialflyai uses 256-bit encryption to keep your accounts secure. We never post without your permission.</p>
                 </div>
             </div>
             <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700">
                 Learn more about permissions
             </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
