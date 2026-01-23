'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ConnectedAccount } from '@/types';
import ConnectAccountModal from '@/components/modals/ConnectAccountModal';

// Mock data based on Figma
const allAccounts: ConnectedAccount[] = [
  {
    id: '1',
    platform: 'LinkedIn',
    username: '@alex_rivera_pro',
    followers: 12400,
    isConnected: true,
    lastSync: '2 mins ago',
    reach: '12.4k+',
    status: 'connected',
  },
  {
    id: '2',
    platform: 'TikTok',
    username: '@alex_rivera_pro',
    followers: 2400,
    isConnected: true,
    lastSync: '2 mins ago',
    reach: '2.4k+',
    status: 'connected',
  },
  {
    id: '3',
    platform: 'Instagram',
    username: '@alex.creative',
    followers: 0,
    isConnected: true,
    lastSync: 'Expired',
    reach: '--',
    status: 'action_required',
  },
  {
    id: '4',
    platform: 'Facebook',
    username: '',
    followers: 0,
    isConnected: false,
    status: 'disconnected',
  },
  {
    id: '5',
    platform: 'X (Twitter)',
    username: '',
    followers: 0,
    isConnected: false,
    status: 'disconnected',
  },
  {
    id: '6',
    platform: 'YouTube',
    username: '',
    followers: 0,
    isConnected: false,
    status: 'disconnected',
  },
];

const platformLogos: Record<string, string> = {
  'LinkedIn': '/assets/applogos/linkedin.svg',
  'Instagram': '/assets/applogos/instagram.svg',
  'TikTok': '/assets/applogos/tiktok.svg',
  'Facebook': '/assets/applogos/facebook.svg',
  'X (Twitter)': '/assets/applogos/x.svg',
  'YouTube': '/assets/applogos/youtube.svg',
};

export default function ConnectionPage() {
  const [accounts, setAccounts] = useState<ConnectedAccount[]>(allAccounts);
  const [selectedPlatform, setSelectedPlatform] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const connectedAccounts = accounts.filter(a => a.isConnected);
  const disconnectedAccounts = accounts.filter(a => !a.isConnected);

  const handleConnectClick = (account: ConnectedAccount) => {
    setSelectedPlatform({
      id: account.id,
      name: account.platform,
      logo: platformLogos[account.platform] || '/assets/applogos/tiktok.svg'
    });
    setIsModalOpen(true);
  };

  const handleModalConfirm = () => {
    if (selectedPlatform) {
      setAccounts(prev => prev.map(acc =>
        acc.id === selectedPlatform.id
          ? { ...acc, isConnected: true, status: 'connected', lastSync: 'Just now', reach: '0' }
          : acc
      ));
    }
    setIsModalOpen(false);
  };

  return (
    <DashboardLayout title="Dashboard Home">
      <div className="p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Manage Connections</h1>
            <p className="text-sm text-slate-500 mt-1">Connect and manage your social media accounts to streamline your workflow.</p>
          </div>
          <Link
            href="/connections/new"
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-3 rounded-xl shadow-sm transition-colors"
          >
            <div className="w-5 h-5 relative">
              <Image
                src="/assets/inappicons/new_account_connect.svg"
                alt="Connect"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-sm font-bold">Connect New Account</span>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Connected Cards */}
          {connectedAccounts.map((account) => (
            <div key={account.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              {/* Top Section */}
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 relative rounded-xl overflow-hidden shadow-sm">
                  <Image
                    src={platformLogos[account.platform] || '/assets/applogos/tiktok.svg'}
                    alt={account.platform}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className={`
                       px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold
                       ${account.status === 'connected' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}
                   `}>
                  <span className="inline-flex items-center justify-center w-4 h-4">
                    {account.status === 'connected' ? (
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 1V6M6 9V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                  <span className="text-[10px]">{account.status === 'connected' ? 'Connected' : 'Action Required'}</span>
                </div>
              </div>

              {/* Info Section */}
              <div className="mb-6">
                <h3 className="text-base font-bold text-slate-900 mb-1">{account.platform}</h3>
                <p className="text-xs text-slate-500 mb-6">{account.username}</p>

                <div className="flex gap-6 border-t border-slate-100 pt-4">
                  <div className="flex-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mb-1">Last Sync</p>
                    <p className="text-sm text-slate-700 font-medium">{account.lastSync}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mb-1">Reach</p>
                    <p className="text-sm text-emerald-600 font-bold">{account.reach}</p>
                  </div>
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex gap-2">
                <button className={`flex-1 flex flex-col items-center justify-center gap-2 py-3 rounded-lg transition-colors ${account.status === 'action_required'
                  ? 'bg-primary/10 hover:bg-primary/20'
                  : 'hover:bg-slate-50'
                  }`}>
                  <div className="w-5 h-5 relative">
                    <Image
                      src="/assets/inappicons/re_auth.svg"
                      alt="Re-auth"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-600">Re-auth</span>
                </button>
                <button className="flex-1 flex flex-col items-center justify-center gap-2 py-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="w-5 h-5 relative">
                    <Image
                      src="/assets/inappicons/settings.svg"
                      alt="Settings"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-600">Settings</span>
                </button>
                <button className="flex-1 flex flex-col items-center justify-center gap-2 py-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="w-5 h-5 relative">
                    <Image
                      src="/assets/inappicons/disconnect.svg"
                      alt="Disconnect"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-600">Disconnect</span>
                </button>
              </div>
            </div>
          ))}

          {/* Disconnected Cards */}
          {disconnectedAccounts.map((account) => (
            <div key={account.id} className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col items-center justify-center text-center min-h-[280px]">
              <div className="w-12 h-12 relative rounded-xl overflow-hidden shadow-sm mb-6 opacity-40 grayscale">
                <Image
                  src={platformLogos[account.platform] || '/assets/applogos/tiktok.svg'}
                  alt={account.platform}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-1">{account.platform}</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-8">Not Connected</p>

              <button
                onClick={() => handleConnectClick(account)}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-8 rounded-lg transition-colors"
              >
                Connect
              </button>
            </div>
          ))}
        </div>

        {/* Security Footer */}
        <div className="bg-white rounded-2xl p-6 flex items-center justify-between border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <div className="w-6 h-6 relative">
                <Image
                  src="/assets/inappicons/security_privacy.svg"
                  alt="Security"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Security & Privacy</h4>
              <p className="text-xs text-slate-500 mt-1">Socialflyai uses 256-bit encryption to keep your accounts secure. We never post without your permission.</p>
            </div>
          </div>
          <button className="text-xs font-bold text-primary hover:text-primary/80 transition-colors whitespace-nowrap">
            Learn more about permissions
          </button>
        </div>
      </div>

      {isModalOpen && selectedPlatform && (
        <ConnectAccountModal
          platform={selectedPlatform}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleModalConfirm}
        />
      )}
    </DashboardLayout>
  );
}
