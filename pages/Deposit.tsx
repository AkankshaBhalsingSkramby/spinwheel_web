'use client';
import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { useRouter } from '../lib/router';
import PageWrapper from './PageWrapper';

export const Deposit: React.FC = () => {
  const router = useRouter();
  const [amount, setAmount] = useState('0.00');
  const [balance, setBalance] = useState(0);

  const presets = ['500', '1000', '3000', '5000', '10000', '20000'];

  useEffect(() => {
    const savedBalance = parseFloat(localStorage.getItem("walletBalance") || "0");
    setBalance(savedBalance);
  }, []);

  const handleDeposit = () => {
    localStorage.setItem("pendingDeposit", amount);  
    router.push("/payment-method");
  };

  return (
    <PageWrapper width="750px" height="800px" padding="1.5rem">

      <Header 
        title="Deposit" 
        rightElement={
          <span 
            onClick={() => router.back()} 
            className="material-symbols-outlined text-slate-400 cursor-pointer p-2"
          >
            close
          </span>
        } 
      />

      <div className="p-4 flex flex-col flex-1">

        {/* BALANCE */}
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-white/5 mb-8 backdrop-blur-sm">
          <p className="text-slate-400 text-sm mb-2 font-medium">Your Current Balance</p>
          <h2 className="text-4xl font-bold text-primary">
            ₹{balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </h2>
        </div>

        {/* INPUT */}
        <p className="text-white font-bold mb-3 text-lg">Enter Amount</p>

        <div className="relative mb-2">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">₹</span>
          
          <input 
            type="text" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-700 rounded-2xl py-5 pl-10 pr-4 text-2xl font-bold text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
          />
        </div>

        <p className="text-xs text-slate-500 mb-8 text-center">Note: Min ₹100 and Max ₹50000 deposit</p>

        {/* PRESETS */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {presets.map((val) => (
            <button 
              key={val}
              onClick={() => setAmount(val)}
              className="bg-slate-800/40 border border-slate-700 hover:border-neon-cyan hover:bg-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center transition-all active:scale-95"
            >
              <span className="text-white font-bold text-xl mb-1">₹{val}</span>
              <span className="text-xs text-neon-cyan font-medium">+ {parseInt(val) / 10} Bonus</span>
            </button>
          ))}
        </div>

        <div className="mt-auto">
          <button 
            onClick={handleDeposit}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-xl shadow-[0_4px_20px_rgba(6,182,212,0.4)] active:scale-95 transition-transform text-lg"
          >
            Deposit Now
          </button>
        </div>

      </div>
    </PageWrapper>
  );
};
