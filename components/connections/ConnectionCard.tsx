'use client';

import { ConnectedAccount } from '@/types';

interface ConnectionCardProps {
  account: ConnectedAccount;
  onConnect?: () => void;
  onReauth?: () => void;
  onDisconnect?: () => void;
}

export default function ConnectionCard({ account, onConnect, onReauth, onDisconnect }: ConnectionCardProps) {
  const platformColors: Record<string, { gradient: string; icon: string; iconColor: string }> = {
    linkedin: { gradient: 'from-blue-600 to-blue-700', icon: 'business', iconColor: 'text-blue-600' },
    instagram: { gradient: 'from-pink-500 to-purple-600', icon: 'photo_camera', iconColor: 'text-pink-600' },
    tiktok: { gradient: 'from-slate-900 to-slate-700', icon: 'music_note', iconColor: 'text-slate-900' },
    facebook: { gradient: 'from-blue-500 to-blue-600', icon: 'facebook', iconColor: 'text-blue-500' },
    twitter: { gradient: 'from-slate-700 to-slate-900', icon: 'tag', iconColor: 'text-slate-700' },
    youtube: { gradient: 'from-red-600 to-red-700', icon: 'play_circle', iconColor: 'text-red-600' },
  };

  const style = platformColors[account.platform] || platformColors.linkedin;

  return (
    <div className="bg-white rounded-xl shadow-sm border-2 border-slate-200 p-6 hover:shadow-md transition-all">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${style.gradient} flex items-center justify-center shadow-lg`}>
            <span className="material-icons text-white text-2xl">{style.icon}</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 capitalize">{account.platform}</h3>
            {account.isConnected ? (
              <p className="text-sm text-slate-600">{account.username}</p>
            ) : (
              <p className="text-sm text-slate-500">Not connected</p>
            )}
          </div>
        </div>

        {account.isConnected && (
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            account.status === 'connected' 
              ? 'bg-green-50 text-green-700' 
              : 'bg-yellow-50 text-yellow-700'
          }`}>
            {account.status === 'connected' ? '● Connected' : '● Action Required'}
          </span>
        )}
      </div>

      {/* Stats */}
      {account.isConnected && (
        <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-slate-50 rounded-lg">
          <div>
            <p className="text-xs text-slate-500 mb-1">Reach</p>
            <p className="text-lg font-bold text-slate-900">{account.reach}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Last Sync</p>
            <p className="text-sm font-semibold text-slate-900">{account.lastSync}</p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        {account.isConnected ? (
          <>
            {account.status === 'action_required' && (
              <button
                onClick={onReauth}
                className="flex-1 px-4 py-2.5 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-icons text-sm">refresh</span>
                Re-authenticate
              </button>
            )}
            <button className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-lg transition-colors">
              <span className="material-icons text-sm">settings</span>
            </button>
            <button
              onClick={onDisconnect}
              className="px-4 py-2.5 border border-red-200 hover:bg-red-50 text-red-600 font-medium rounded-lg transition-colors"
            >
              <span className="material-icons text-sm">link_off</span>
            </button>
          </>
        ) : (
          <button
            onClick={onConnect}
            className="flex-1 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-icons text-sm">add_link</span>
            Connect Account
          </button>
        )}
      </div>
    </div>
  );
}
