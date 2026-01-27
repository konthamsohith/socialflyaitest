'use client';

import Image from 'next/image';
import SettingsLayout from '@/components/settings/SettingsLayout';

export default function BillingSettingsPage() {
  return (
    <SettingsLayout>
      <div className="w-full max-w-[900px] font-inter pb-20">
        {/* Page Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-[0.6px]">
            <span className="text-slate-400 uppercase">Settings</span>
            <svg className="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
            </svg>
            <span className="text-[#0f172a] uppercase">Subscription & Billing</span>
          </div>
          
          <div className="max-w-[896px]">
            <h1 className="text-[30px] font-bold text-[#0f172a] tracking-[-0.75px] mb-2 leading-tight">Subscription & Billing</h1>
            <p className="text-base text-[#64748b] leading-6 font-normal">
              Manage your subscription plan, payment methods and billing history.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Main Plan Card Section */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-hidden">
            <div className="p-8">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Visual Plan Card */}
                <div className="w-full md:w-[224px] h-[192px] bg-[#0be27d] rounded-2xl relative overflow-hidden shrink-0 text-white flex flex-col items-center justify-center bg-gradient-to-br from-[#0be27d] to-[#09c26b] shadow-inner">
                   {/* Decorative sparkles - Simulated with CSS */}
                   <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                   <div className="absolute bottom-[-10px] left-[-10px] w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                   
                   {/* Icon */}
                   <div className="w-12 h-12 mb-4 relative z-10 flex items-center justify-center">
                     <Image 
                        src="/assets/account_settings/pro_plan.svg" 
                        alt="Pro Plan" 
                        width={44} 
                        height={44}
                        className="w-12 h-12"
                      />
                   </div>
                   
                   <span className="text-xl font-bold tracking-tight relative z-10">PRO PLAN</span>
                </div>

                {/* Plan Details */}
                <div className="flex-1 flex flex-col justify-between py-1">
                   <div>
                      <div className="flex items-center gap-3 mb-3">
                         <span className="bg-[#e7fdf0] text-[#0be27d] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Active Plan</span>
                         <span className="text-xs font-medium text-slate-400">Billed monthly</span>
                      </div>
                      
                      <h2 className="text-2xl font-bold text-[#0f172a] mb-2">Professional Tier</h2>
                      
                      <div className="flex items-baseline gap-1 mb-6">
                         <span className="text-[32px] font-bold text-[#0f172a] tracking-tight">$49.00</span>
                         <span className="text-base text-[#64748b] font-medium">/month</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                         <span className="text-slate-500 font-medium">Next billing date:</span>
                         <span className="font-bold text-[#0f172a]">October 12, 2023</span>
                      </div>
                   </div>

                   <div className="flex gap-3 mt-auto pt-4 md:pt-0">
                      <button className="h-[46px] px-5 bg-[#0be27d] hover:bg-[#09c26b] text-white rounded-xl text-[15px] font-bold flex items-center gap-2.5 transition-all shadow-sm hover:shadow active:scale-95">
                         Upgrade Plan
                         <Image 
                            src="/assets/dashboard_icons/trending2.svg" 
                            alt="Trending Up" 
                            width={16} 
                            height={16} 
                            className="brightness-0 invert h-3 w-auto"
                          />
                      </button>
                      <button className="h-[46px] px-5 bg-slate-50 hover:bg-slate-100 text-[#475569] border border-slate-200 rounded-xl text-[15px] font-bold transition-all active:scale-95">
                         Manage Subscription
                      </button>
                   </div>
                </div>
              </div>
            </div>

            {/* Usage Stats Footer */}
            <div className="bg-slate-50/80 border-t border-slate-100 p-8 flex flex-col md:flex-row gap-8">
               {/* Stat 1 */}
               <div className="flex-1">
                  <div className="flex justify-between text-sm mb-3">
                     <span className="font-bold text-[#334155]">AI Credits Usage</span>
                     <div className="font-mono text-xs">
                        <span className="font-bold text-[#0f172a]">450</span>
                        <span className="text-slate-400"> / 1,000</span>
                     </div>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                     <div className="h-full bg-[#0be27d] w-[45%] rounded-full shadow-[0_0_10px_rgba(11,226,125,0.3)]"></div>
                  </div>
               </div>
               
               {/* Stat 2 */}
               <div className="flex-1">
                  <div className="flex justify-between text-sm mb-3">
                     <span className="font-bold text-[#334155]">Active Campaigns</span>
                     <div className="font-mono text-xs">
                        <span className="font-bold text-[#0f172a]">8</span>
                        <span className="text-slate-400"> / 15</span>
                     </div>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                     <div className="h-full bg-[#0be27d] w-[53%] rounded-full shadow-[0_0_10px_rgba(11,226,125,0.3)]"></div>
                  </div>
               </div>
            </div>
          </section>

          {/* Payment & Billing Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
             {/* Payment Method */}
             <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                   <h3 className="text-lg font-bold text-[#0f172a]">Payment Method</h3>
                   <button className="text-sm font-bold text-[#0be27d] hover:text-[#09c26b] transition-colors">Update</button>
                </div>
                
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex gap-4 mb-4 items-center">
                   <div className="w-12 h-12 bg-white rounded-lg border border-slate-100 shadow-sm flex items-center justify-center shrink-0">
                      <Image src="/assets/account_settings/payment_method_card.svg" alt="Card" width={24} height={24} />
                   </div>
                   <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                         <p className="text-sm font-bold text-[#0f172a]">Visa ending in 4242</p>
                         <span className="bg-slate-200 text-[10px] font-bold text-slate-600 px-2 py-0.5 rounded ml-2 uppercase tracking-wide">Default</span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">Expires 12 / 2025</p>
                   </div>
                </div>
                
                <p className="text-xs text-slate-400 mt-auto font-medium">Billed to: 123 Innovation Way, San Francisco, CA 94103</p>
             </section>

             {/* Billing Email */}
             <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                   <h3 className="text-lg font-bold text-[#0f172a]">Billing Email</h3>
                   <button className="text-sm font-bold text-[#0be27d] hover:text-[#09c26b] transition-colors">Change</button>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex gap-4 mb-4 items-center">
                   <div className="w-12 h-12 bg-white rounded-lg border border-slate-100 shadow-sm flex items-center justify-center shrink-0">
                      <Image src="/assets/account_settings/mail.svg" alt="Mail" width={20} height={16} />
                   </div>
                   <div className="flex-1 flex flex-col justify-center">
                      <p className="text-sm font-bold text-[#0f172a] mb-1">finance@socialflyai.com</p>
                      <p className="text-xs text-slate-500 font-medium">Primary billing contact</p>
                   </div>
                </div>

                <p className="text-xs text-slate-400 mt-auto font-medium">Invoices are sent here automatically each month.</p>
             </section>
          </div>

          {/* Billing History */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-hidden">
             <div className="p-6 flex justify-between items-center bg-white">
                <h3 className="text-lg font-bold text-[#0f172a]">Billing History</h3>
                <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#0be27d] font-bold transition-colors">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                     <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
                   </svg>
                   Download All
                </button>
             </div>

             <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                   <thead className="bg-[#f8fafc] border-y border-slate-100">
                      <tr>
                         <th className="px-6 py-4 text-xs font-bold text-[#64748b] uppercase tracking-wider">Date</th>
                         <th className="px-6 py-4 text-xs font-bold text-[#64748b] uppercase tracking-wider">Plan</th>
                         <th className="px-6 py-4 text-xs font-bold text-[#64748b] uppercase tracking-wider">Amount</th>
                         <th className="px-6 py-4 text-xs font-bold text-[#64748b] uppercase tracking-wider">Status</th>
                         <th className="px-6 py-4 text-xs font-bold text-[#64748b] uppercase tracking-wider text-right">Invoice</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                      {[
                         { date: 'Sep 12, 2023', plan: 'Pro Plan', amount: '$49.00', status: 'Paid' },
                         { date: 'Aug 12, 2023', plan: 'Pro Plan', amount: '$49.00', status: 'Paid' },
                         { date: 'Jul 12, 2023', plan: 'Pro Plan', amount: '$49.00', status: 'Paid' },
                         { date: 'Jun 12, 2023', plan: 'Pro Plan', amount: '$49.00', status: 'Paid' },
                      ].map((row, index) => (
                         <tr key={index} className="hover:bg-slate-50 transition-colors group">
                            <td className="px-6 py-4 text-sm font-bold text-[#0f172a]">{row.date}</td>
                            <td className="px-6 py-4 text-sm font-medium text-[#64748b]">{row.plan}</td>
                            <td className="px-6 py-4 text-sm font-bold text-[#0f172a]">{row.amount}</td>
                            <td className="px-6 py-4">
                               <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f0fdf4] text-[#15803d] text-[11px] font-bold border border-green-100">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]"></span>
                                  {row.status}
                               </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                               <button className="p-2 text-slate-400 hover:text-[#0be27d] hover:bg-[#e7fdf0] rounded-lg transition-all inline-block">
                                  <Image src="/assets/account_settings/invoice.svg" alt="Invoice" width={18} height={18} className="opacity-80 md:w-5 md:h-5 group-hover:opacity-100" />
                               </button>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </section>
        </div>
      </div>
    </SettingsLayout>
  );
}
