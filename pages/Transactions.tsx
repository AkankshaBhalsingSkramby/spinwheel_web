'use client';
import React, { useState } from 'react';
import { Header } from '../components/Header';

export const Transactions: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Deposits', 'Withdrawals', 'Winnings'];

  const transactions = [
    {
      id: 1,
      type: 'Winnings',
      title: 'Winning from Spin',
      amount: '+ ₹500.00',
      status: 'Completed',
      statusColor: 'text-slate-500',
      iconBg: 'bg-neon-green/20 text-neon-green border border-neon-green/20',
      icon: 'emoji_events',
      date: 'July 22, 2024, 09:15 PM',
      subId: '#A451',
    },
    {
      id: 2,
      type: 'Deposits',
      title: 'Deposit via UPI',
      amount: '+ ₹2,000.00',
      status: 'Completed',
      statusColor: 'text-green-400',
      iconBg: 'bg-blue-500 text-white shadow-lg shadow-blue-500/20',
      icon: 'account_balance_wallet',
      date: 'July 22, 2024, 08:30 PM',
      subId: 'ID: 8839201',
    },
    {
      id: 3,
      type: 'Withdrawals',
      title: 'Withdrawal to Bank',
      amount: '- ₹1,000.00',
      status: 'Failed',
      statusColor: 'text-brand-pink',
      iconBg: 'bg-brand-pink text-white shadow-lg shadow-pink-500/20',
      icon: 'north',
      date: 'July 21, 2024, 11:05 AM',
    },
    {
      id: 4,
      type: 'Withdrawals',
      title: 'Withdrawal to UPI',
      amount: '- ₹5,000.00',
      status: 'Pending',
      statusColor: 'text-yellow-500',
      iconBg: 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20',
      icon: 'north',
      date: 'July 20, 2024, 03:45 PM',
    },
  ];

  // FILTER LOGIC
  const filteredTransactions =
    activeFilter === 'All'
      ? transactions
      : transactions.filter((t) => t.type === activeFilter);

  return (
    <div className="min-h-screen bg-dark-gradient pb-6">
      <Header title="Transaction History" backPath="/wallet" />

      {/* FILTER BUTTONS */}
      <div className="px-4 mb-6 mt-2">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeFilter === f
                  ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white shadow-lg'
                  : 'bg-slate-800 border border-slate-700 text-slate-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* TRANSACTION LIST */}
      <div className="px-4 space-y-3">
        {filteredTransactions.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 flex items-center justify-between shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${item.iconBg}`}>
                <span className="material-symbols-outlined font-bold">{item.icon}</span>
              </div>

              <div>
                <p className="text-white font-bold text-sm">{item.title}</p>
                {item.subId && (
                  <p className="text-xs text-white/50 mt-0.5">{item.subId}</p>
                )}
                <p className="text-[10px] text-slate-500 mt-1">{item.date}</p>
              </div>
            </div>

            <div className="text-right">
              <p
                className={`font-bold text-base ${
                  item.amount.includes('+') ? 'text-neon-green' : 'text-brand-pink'
                }`}
              >
                {item.amount}
              </p>
              <p className={`text-[10px] mt-1 ${item.statusColor}`}>{item.status}</p>
            </div>
          </div>
        ))}

        {filteredTransactions.length === 0 && (
          <p className="text-center text-slate-500 text-sm mt-10">No transactions found.</p>
        )}
      </div>
    </div>
  );
};
