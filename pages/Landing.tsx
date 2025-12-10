'use client';
import React from 'react';
import { useRouter } from '../lib/router';  // 🔥 IMPORTANT: custom router
import { Button } from '../components/Button';
import { ButtonVariant } from '../types';

export const Landing: React.FC = () => {
  const router = useRouter(); // 🔥 use custom router hook

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col items-center justify-between p-8">
      {/* Header Section */}
      <div className="flex-grow flex flex-col items-center justify-center text-center w-full max-w-sm">
        <h1 className="text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400 mb-2">
          SpinGo
        </h1>
        <p className="text-base text-slate-400">
          Secure Spins. Real Wins.
        </p>
      </div>

      {/* Hero Visual Section */}
      <div className="flex-grow-[2] flex items-center justify-center w-full max-w-md my-8">
        <div className="relative w-[280px] h-[280px] flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-brand-blue/20"></div>
          <div className="absolute inset-[30px] rounded-full border border-brand-blue/20"></div>

          {/* Main Metallic Core */}
          <div className="absolute inset-[60px] rounded-full metallic-texture shadow-[0_0_40px_rgba(34,211,238,0.3),_0_0_60px_rgba(236,72,153,0.2)]">
            <div className="w-full h-full rounded-full p-px bg-gradient-to-br from-brand-blue to-brand-pink">
              <div className="w-full h-full rounded-full bg-slate-900/50 backdrop-blur-sm"></div>
            </div>
          </div>

          {/* Icon */}
          <div className="relative z-10 flex items-center justify-center">
            <span
              className="material-symbols-outlined text-7xl text-white opacity-90"
              style={{
                filter: 'drop-shadow(0 0 10px theme(colors.brand-blue))',
                fontVariationSettings: "'wght' 200",
              }}
            >
              lock
            </span>
          </div>
        </div>
      </div>

      {/* Actions Section */}
      <div className="w-full max-w-sm pb-6">
        <div className="flex flex-col gap-4">

          {/* SIGN UP */}
          <Button
            variant={ButtonVariant.PRIMARY}
            fullWidth
            onClick={() => router.push('/signup')}
          >
            Sign Up
          </Button>

          {/* LOGIN */}
          <Button
            variant={ButtonVariant.SECONDARY}
            fullWidth
            onClick={() => router.push('/login')}
          >
            Log In
          </Button>

        </div>
      </div>
    </div>
  );
};
