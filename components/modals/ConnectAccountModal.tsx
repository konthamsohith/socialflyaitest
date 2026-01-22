'use client';

interface ConnectAccountModalProps {
  platform: string;
  onClose: () => void;
  onConnect: () => void;
}

export default function ConnectAccountModal({ platform, onClose, onConnect }: ConnectAccountModalProps) {
  const platformData: Record<string, { name: string; color: string; icon: string }> = {
    facebook: { name: 'Facebook', color: 'from-blue-500 to-blue-600', icon: 'facebook' },
    instagram: { name: 'Instagram', color: 'from-pink-500 to-purple-600', icon: 'photo_camera' },
    twitter: { name: 'X (Twitter)', color: 'from-slate-700 to-slate-900', icon: 'tag' },
    linkedin: { name: 'LinkedIn', color: 'from-blue-600 to-blue-700', icon: 'business' },
    youtube: { name: 'YouTube', color: 'from-red-600 to-red-700', icon: 'play_circle' },
    tiktok: { name: 'TikTok', color: 'from-slate-900 to-slate-700', icon: 'music_note' },
  };

  const data = platformData[platform] || platformData.facebook;

  const permissions = [
    { icon: 'account_circle', text: 'Read your profile data and basic information' },
    { icon: 'post_add', text: 'Post content on your behalf' },
    { icon: 'analytics', text: 'Access analytics and engagement metrics' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="relative p-6 bg-gradient-to-br from-slate-50 to-slate-100">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white rounded-lg transition-colors"
          >
            <span className="material-icons text-slate-600">close</span>
          </button>

          <h2 className="text-2xl font-bold text-slate-900 mb-2">Connect Account</h2>
          <p className="text-slate-600">Authorize SocialFly AI to access your {data.name} account</p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Platform Connection Visual */}
          <div className="flex items-center justify-center gap-6 mb-8 py-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center shadow-lg">
              <span className="text-2xl font-extrabold text-white">SF</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="material-icons text-primary text-3xl mb-1">sync_alt</span>
              <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                Secure Link
              </span>
            </div>
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${data.color} flex items-center justify-center shadow-lg`}>
              <span className="material-icons text-white text-3xl">{data.icon}</span>
            </div>
          </div>

          {/* Permissions */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              SocialFly AI will be able to:
            </h3>
            <div className="space-y-3">
              {permissions.map((permission, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="material-icons text-green-600 text-sm">check</span>
                  </div>
                  <p className="text-sm text-slate-700">{permission.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Security Info */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl mb-6">
            <div className="flex items-start gap-3">
              <span className="material-icons text-blue-600 text-xl">shield</span>
              <div>
                <h4 className="text-sm font-semibold text-blue-900 mb-1">
                  Your data is secure
                </h4>
                <p className="text-xs text-blue-800">
                  All connections are encrypted with 256-bit AES encryption. We never store your password.
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConnect}
              className={`flex-1 px-6 py-3 bg-gradient-to-br ${data.color} text-white font-semibold rounded-xl hover:shadow-lg transition-all`}
            >
              Authorize & Connect
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
