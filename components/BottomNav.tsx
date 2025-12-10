'use client';
import React from 'react';
import { useRouter } from '../lib/router'; // use custom router

export const BottomNav: React.FC = () => {
  const { pathname, push } = useRouter();

  const isActive = (path: string) => {
    if (path === '/wallet' && (pathname === '/deposit' || pathname === '/withdraw' || pathname === '/transactions' || pathname === '/payment-method')) {
      return true;
    }
    return pathname === path;
  };

  const navItems = [
    { name: 'Home', path: '/dashboard', icon: 'home' },
    { name: 'Wallet', path: '/wallet', icon: 'account_balance_wallet' },
    { name: 'Games', path: '/games', icon: 'grid_view' },
    { name: 'Profile', path: '/profile', icon: 'person' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0f172a]/95 backdrop-blur-xl border-t border-white/10 px-6 py-3 z-40 pb-safe">
      <div className="flex justify-between items-center max-w-lg mx-auto">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => push(item.path)} // 🔥 use custom router
            className="flex flex-col items-center gap-1 min-w-[60px]"
          >
            <span
              className={`material-symbols-outlined transition-colors duration-200 ${
                isActive(item.path) ? 'text-neon-cyan fill-current' : 'text-slate-400'
              }`}
              style={{ fontVariationSettings: isActive(item.path) ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            <span
              className={`text-[10px] font-medium transition-colors duration-200 ${
                isActive(item.path) ? 'text-white' : 'text-slate-500'
              }`}
            >
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
