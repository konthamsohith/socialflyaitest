'use client';

import Image from 'next/image';

interface ConnectAccountModalProps {
  platform: {
    id: string;
    name: string;
    logo: string;
  };
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConnectAccountModal({ platform, onClose, onConfirm }: ConnectAccountModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-[480px] overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Unified Header & Info Container */}
        <div className="px-8 pt-6 pb-4 flex flex-col items-center text-center bg-[#F8FAFC] border-b border-slate-100">
          {/* Dual Icons with Sync */}
          <div className="flex items-center gap-6 mb-4">
            {/* Socialflyai Icon Container */}
            <div className="w-20 h-20 rounded-[20px] bg-black flex items-center justify-center p-4 shadow-lg overflow-hidden">
              <Image
                src="/assets/socialflyai_logo/socailflylogosmall.png"
                alt="Socialflyai"
                width={38}
                height={38}
                className="object-contain"
              />
            </div>

            {/* Sync Indicator */}
            <div className="flex flex-col items-center gap-2 opacity-30">
              <img src="/assets/dashboard_icons/ant-design_swap-outlined.svg" alt="Secure Link" className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Secure Link</span>
            </div>

            {/* Platform Icon Container */}
            <div className="w-20 h-20 flex items-center justify-center p-1">
              <div className="w-full h-full relative">
                <Image
                  src={platform.logo}
                  alt={platform.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <h2 className="text-xl font-bold text-slate-900 mb-1">Authenticate {platform.name}</h2>
          <p className="text-xs text-slate-500 max-w-sm">
            Grant Socialflyai permission to manage your account.
          </p>
        </div>

        {/* Content Section */}
        <div className="px-8 pb-5">
          <div className="my-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-3">Requested Permissions</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-4">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-[#0BE27D] flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Read profile data</p>
                  <p className="text-xs text-slate-500">Access your name, profile photo, and basic information.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-[#0BE27D] flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Post content on your behalf</p>
                  <p className="text-xs text-slate-500">Schedule and publish posts directly to your timeline.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-[#0BE27D] flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Access analytics</p>
                  <p className="text-xs text-slate-500">Retrieve post performance data and engagement metrics.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Security Info Card */}
          <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-slate-100 flex gap-4 mb-5">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center shadow-sm flex-shrink-0">
              <img src="/assets/inappicons/security_privacy.svg" alt="Security" className="w-5 h-5" />
            </div>
            <p className="text-[10px] leading-relaxed text-slate-500">
              <span className="font-bold text-slate-700">Safe & Secure:</span> Socialflyai uses 256-bit AES encryption to protect your data. We strictly follow platform policies and <span className="font-bold">never</span> post anything without your explicit schedule.
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onConfirm}
              className="flex-1 bg-[#0BE27D] hover:bg-[#09c46d] text-white py-3 rounded-xl text-sm font-bold transition-all active:scale-[0.98]"
            >
              Authorize & Connect
            </button>
            <button
              onClick={onClose}
              className="px-8 py-3 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

