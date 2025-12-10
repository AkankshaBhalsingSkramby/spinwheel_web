'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from '../lib/router';
import { WheelSegment } from '../types';
import { BottomNav } from '../components/BottomNav';
 
export const Dashboard: React.FC = () => {
  const router = useRouter();
 
  const [showBonus, setShowBonus] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [balance, setBalance] = useState(0);
 
  // Timer state
  const [lastSpinTime, setLastSpinTime] = useState<number | null>(null);
  const [countdown, setCountdown] = useState("24h 0m 0s");
 
  const segments: WheelSegment[] = [
    { id: 1, label: '₹10', value: '10', color: 'white', type: 'money' },
    { id: 2, label: '₹20', value: '20', color: 'white', type: 'money' },
    { id: 3, label: '₹30', value: '30', color: 'white', type: 'money' },
    { id: 4, label: '₹10', value: '10', color: 'white', type: 'money' },
    { id: 5, label: '₹20', value: '20', color: 'white', type: 'money' },
    { id: 6, label: '₹30', value: '30', color: 'white', type: 'money' },
    { id: 7, label: '₹10', value: '10', color: 'white', type: 'money' },
    { id: 8, label: '₹20', value: '20', color: 'white', type: 'money' },
  ];
 
  // Load last spin time from localStorage
  useEffect(() => {
    const savedSpin = localStorage.getItem('lastSpinTime');
    if (savedSpin) setLastSpinTime(Number(savedSpin));
  }, []);
 
  // Countdown logic
  useEffect(() => {
    const updateTimer = () => {
      if (!lastSpinTime) {
        setCountdown("24h 0m 0s");
        return;
      }
 
      const now = Date.now();
      const diff = 24 * 60 * 60 * 1000 - (now - lastSpinTime);
 
      if (diff <= 0) {
        setCountdown("0h 0m 0s");
        setLastSpinTime(null);
        localStorage.removeItem('lastSpinTime');
        return;
      }
 
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
 
      setCountdown(`${hours}h ${minutes}m ${seconds}s`);
    };
 
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [lastSpinTime]);
 
  const handleClaimBonus = () => {
    setBalance(500);
    setShowBonus(false);
  };
 
  const spinWheel = () => {
    if (isSpinning || lastSpinTime) return; // disable if spinning or already spun today
 
    setIsSpinning(true);
 
    const extraSpins = 360 * (5 + Math.floor(Math.random() * 5));
    const randomOffset = Math.floor(Math.random() * 360);
    const targetRotation = rotation + extraSpins + randomOffset;
 
    const snappedRotation = Math.round(targetRotation / 45) * 45;
    setRotation(snappedRotation);
 
    setTimeout(() => {
      setIsSpinning(false);
      setShowBonus(true);
      const now = Date.now();
      setLastSpinTime(now);
      localStorage.setItem('lastSpinTime', now.toString());
    }, 4000);
  };
 
  return (
    <div className="relative font-body bg-dashboard-gradient text-white min-h-screen overflow-hidden pb-24">
 
      {/* HEADER */}
      <div className="flex items-center p-4 pb-2 sticky top-0 z-30 bg-transparent">
        <button onClick={() => router.push('/')} className="flex size-12 items-center justify-start">
          <span className="material-symbols-outlined text-zinc-300">arrow_back_ios_new</span>
        </button>
 
        <h1 className="text-white text-xl font-bold flex-1 text-center">
          Lucky Spin Bonus
        </h1>
 
        <div className="size-12 flex items-center justify-end">
          {balance > 0 && (
            <span className="text-neon-cyan font-bold bg-slate-900/50 px-2 py-1 rounded-md border border-neon-cyan/30">
              ₹{balance}
            </span>
          )}
        </div>
      </div>
 
      {/* WHEEL */}
      <div className="flex flex-col items-center p-4">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-pink to-neon-cyan">
          Your Daily Free Spin!
        </h2>
        <p className="text-zinc-400 mt-2">Spin the wheel for a chance to win big rewards.</p>
 
        <div className="relative w-full max-w-[360px] aspect-square flex items-center justify-center mt-6 mb-8">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-pink/30 to-neon-cyan/30 blur-2xl"></div>
 
          {/* SPIN SEGMENTS + VALUE INSIDE */}
          <div
            className="relative w-[90%] aspect-square rounded-full overflow-hidden shadow-2xl transition-transform duration-[4000ms]"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {segments.map((segment, index) => {
              const rot = index * 45;
              const bgClass = index % 2 === 0 ? 'bg-wheel-segment-1' : 'bg-wheel-segment-2';
 
              return (
                <div key={segment.id} className="absolute w-full h-full" style={{ transform: `rotate(${rot}deg)` }}>
                  <div
                    className={`wheel-segment absolute inset-0 ${bgClass} flex flex-col justify-center items-center pt-10`}
                  >
                    <span className="text-base font-bold text-white">{segment.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
 
          {/* CENTER LOGO */}
          <div className="absolute w-[28%] h-[28%] rounded-full bg-[rgba(16,0,43,0.8)] backdrop-blur-sm border-2 border-neon-pink flex items-center justify-center text-center z-10">
            <span className="text-sm font-bold text-white">SpinGo</span>
          </div>
        </div>
 
        <button
          onClick={spinWheel}
          disabled={isSpinning || !!lastSpinTime}
          className={`w-full max-w-sm rounded-full bg-spin-btn-gradient py-4 text-xl font-bold uppercase tracking-wider text-black shadow-lg ${
            lastSpinTime ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isSpinning ? 'Spinning...' : lastSpinTime ? 'Spin Locked' : 'Spin Now'}
        </button>
 
        {/* COUNTDOWN */}
        <p className="text-sm text-zinc-400 mt-4">
          Next free spin in: {countdown}
        </p>
      </div>
 
      {/* BONUS POPUP */}
      {showBonus && (
  <div className="absolute inset-0 z-50 flex flex-col bg-background-light dark:bg-background-dark font-display">
    <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-gray-900/70 to-blue-900/30 backdrop-blur-md z-10"></div>
    <main className="relative z-20 flex grow items-center justify-center p-4">
      <div className="relative flex w-full max-w-sm flex-col items-center gap-2 rounded-xl bg-gray-900/50 p-6 text-center shadow-2xl backdrop-blur-xl gradient-border-pseudo">
 
        <div className="flex w-full grow justify-center">
          <div className="w-40 gap-1 overflow-hidden aspect-square flex">
            <div
              className="w-full bg-center bg-no-repeat bg-contain"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD716pQPczpEZxwVr7lHHdsi9gG4-hAV-HJIDR2u92LX9-9vCHq0xP7iTDQl_D3jMmTCRaxDk_rZjDhjRCpnQgBqLZ-99Ehywmg2gthSs8eL4ypK4zx_V_CbbTNHx0ra8ZR7uU0kG-rz8OSiv7glnGNzqzVU3wqrPqPTLyPQvWlOdNW4jlFQP7KrpthmIzgKY7gQtlKXm2Ht-uChFjjiD9KJuMt4_FQd3SomviQpnf_769UPUEj4YlTevmc3GShYrFforyn7QjuXHKt")'
              }}
            ></div>
          </div>
        </div>
 
        <h1 className="text-white tracking-light text-2xl font-bold pt-2">
          Your Welcome Bonus is Here!
        </h1>
 
        <h1 className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent text-7xl font-extrabold py-2">
          ₹500
        </h1>
 
        <p className="text-gray-400 pb-4">Use your Bonus Cash to start playing.</p>
 
        <button
          onClick={handleClaimBonus}
          className="w-full bg-gradient-to-r from-[#00A6F3] to-[#FF3BFF] h-12 rounded-lg font-bold"
        >
          CLAIM MY BONUS
        </button>
 
        <button
          onClick={() => setShowBonus(false)}
          className="text-sm mt-2 bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent"
        >
          Maybe Later
        </button>
      </div>
    </main>
  </div>
)}
 
 
      <BottomNav />
    </div>
  );
};