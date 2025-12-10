'use client';
import React, { useEffect, useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { Header } from '../components/Header';
import { useRouter } from '../lib/router';
import PageWrapper from './PageWrapper';

export const Wallet: React.FC = () => {
  const router = useRouter();
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    const savedBalance = parseFloat(localStorage.getItem("walletBalance") || "0");
    setBalance(savedBalance);

    const savedTx = JSON.parse(localStorage.getItem("transactions") || "[]");
    setTransactions(savedTx);
  }, []);

  return (
    <PageWrapper width="750px" height="800px" padding="1.5rem">

      <Header
        title="My Wallet"
        rightElement={
          <button onClick={() => router.push('/transactions')} className="flex items-center justify-center w-10 h-10">
            <span className="material-symbols-outlined text-slate-400">history</span>
          </button>
        }
      />

      <div className="p-4">

        {/* BALANCE CARD */}
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-white/5 text-center mb-6 shadow-xl backdrop-blur-sm">

          <p className="text-slate-400 text-sm mb-2 font-medium">Current Balance</p>

          <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-blue-500 mb-8 mt-2">
            ₹{balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </h2>

          <div className="flex gap-4">
            <button
              onClick={() => router.push('/deposit')}
              className="flex-1 w-full bg-neon-cyan text-black font-bold py-3.5 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.3)] active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm font-bold">add</span>
              Deposit
            </button>

            <button
              onClick={() => router.push('/withdraw')}
              className="flex-1 w-full bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-bold py-3.5 rounded-xl shadow-[0_0_15px_rgba(192,38,211,0.3)] active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm font-bold">north_east</span>
              Withdraw
            </button>
          </div>

        </div>

        {/* TRANSACTION HISTORY */}
        <h3 className="text-lg font-bold text-white mb-4 px-1">Transaction Summary</h3>

        <div className="space-y-3">
          {transactions.length === 0 && (
            <p className="text-center text-slate-500">No transactions yet.</p>
          )}

          {transactions.map((tx, index) => (
            <div key={index} className="bg-slate-900/60 rounded-xl p-4 border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 border border-green-500/20">
                  <span className="material-symbols-outlined text-lg">south_west</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{tx.type}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{tx.date}</p>
                </div>
              </div>
              <p className="text-green-500 font-bold">+ ₹{tx.amount}</p>
            </div>
          ))}
        </div>

      </div>

      <BottomNav />
    </PageWrapper>
  );
};
