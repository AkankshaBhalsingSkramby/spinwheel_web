'use client';
import React, { useState } from 'react';
import { Header } from '../components/Header';
import { useRouter } from '../lib/router';
import PageWrapper from './PageWrapper';

export const Withdraw: React.FC = () => {
  const router = useRouter();
  const [amount, setAmount] = useState('0.00');

  const handleWithdraw = () => {
    router.push('/wallet');
  };

  return (
    <PageWrapper width="750px" height="800px" padding="1.5rem">
      <Header title="Withdraw Funds" backPath="/wallet" />

      <div className="p-4 flex-1 flex flex-col">
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-white/5 mb-8 backdrop-blur-sm">
          <p className="text-slate-400 text-sm mb-2 font-medium">Your Withdrawable Balance</p>
          <h2 className="text-4xl font-bold text-brand-pink">₹1,250.00</h2>
        </div>

        <div className="flex items-start gap-4 mb-6 relative pl-4 border-l-2 border-slate-800">
           <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-cyan-400 text-black flex items-center justify-center text-xs font-bold shadow-[0_0_10px_rgba(34,211,238,0.5)]">1</div>
           <div className="w-full">
               <p className="text-white font-bold mb-3 text-lg">Enter Amount</p>
                <div className="bg-slate-900/80 rounded-xl px-4 py-4 border border-slate-700 focus-within:border-neon-cyan transition-colors">
                    <input 
                        type="text" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none placeholder:text-slate-600"
                        placeholder="0.00"
                    />
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium">Min: ₹100.00, Max: ₹50,000.00</p>
           </div>
        </div>

        <div className="flex items-start gap-4 mb-6 relative pl-4 border-l-2 border-slate-800">
            <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-cyan-400 text-black flex items-center justify-center text-xs font-bold shadow-[0_0_10px_rgba(34,211,238,0.5)]">2</div>
            <div className="w-full">
                <p className="text-white font-bold mb-3 text-lg">Choose Method</p>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-slate-800/80 rounded-xl border border-brand-pink shadow-[0_0_10px_rgba(236,72,153,0.1)] cursor-pointer">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <span className="material-symbols-outlined text-blue-600 text-base">account_balance</span>
                            </div>
                            <div>
                                <p className="text-white text-sm font-bold">Bank Transfer</p>
                                <p className="text-[10px] text-slate-400">Direct to your bank account.</p>
                            </div>
                        </div>
                        <span className="material-symbols-outlined text-brand-pink">check_circle</span>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-700/50 bg-slate-900/30 opacity-60 cursor-pointer hover:opacity-80 transition-opacity">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                                <span className="material-symbols-outlined text-slate-400 text-base">payments</span>
                            </div>
                            <div>
                                <p className="text-white text-sm font-bold">UPI (India Only)</p>
                                <p className="text-[10px] text-slate-400">Instant payment to UPI ID.</p>
                            </div>
                        </div>
                    </div>

                     <div className="flex items-center justify-between p-4 rounded-xl border border-slate-700/50 bg-slate-900/30 opacity-60 cursor-pointer hover:opacity-80 transition-opacity">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                                <span className="material-symbols-outlined text-slate-400 text-base">currency_bitcoin</span>
                            </div>
                            <div>
                                <p className="text-white text-sm font-bold">USDT (TRC20)</p>
                                <p className="text-[10px] text-slate-400">Withdraw via TRON network.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex items-start gap-4 mb-8 relative pl-4">
             <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-cyan-400 text-black flex items-center justify-center text-xs font-bold shadow-[0_0_10px_rgba(34,211,238,0.5)]">3</div>
             <div className="w-full">
                <p className="text-white font-bold mb-3 text-lg">Review & Confirm</p>
                <div className="bg-slate-800/40 rounded-xl p-5 border border-slate-700/50 text-sm space-y-3">
                    <div className="flex justify-between">
                        <span className="text-slate-400">Withdrawal Amount</span>
                        <span className="text-white font-medium">₹5,000.00</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b border-slate-700/50">
                        <span className="text-slate-400">Service Fee (2%)</span>
                        <span className="text-white font-medium">₹100.00</span>
                    </div>
                     <div className="flex justify-between pt-1">
                        <span className="text-white font-bold text-base">You Will Receive</span>
                        <span className="text-neon-cyan font-bold text-base">₹4,900.00</span>
                    </div>
                </div>
             </div>
        </div>

        <p className="text-center text-xs text-slate-500 mb-3">Estimated Arrival: 1-3 Business Days</p>
        <div className="flex justify-center mb-6">
            <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-sm">history</span> View Withdrawal History
            </button>
        </div>

        <div className="mt-auto pt-4 bg-slate-900/80 -mx-4 px-4 pb-6 rounded-t-3xl border-t border-slate-800 shadow-2xl">
            <div className="flex items-center gap-2 mb-4 justify-center">
                <span className="material-symbols-outlined text-green-500 text-sm">verified_user</span>
                <p className="text-xs text-green-500 font-medium">Secure Transaction: Your funds are protected.</p>
            </div>
            <button 
                onClick={handleWithdraw}
                className="w-full bg-brand-fuchsia text-white font-bold py-4 rounded-xl shadow-[0_4px_20px_rgba(236,72,153,0.4)] active:scale-95 transition-transform text-lg"
            >
                Withdraw Now
            </button>
        </div>
      </div>
    </PageWrapper>
  );
};