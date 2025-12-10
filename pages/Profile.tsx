'use client';
import React from 'react';
import Link from 'next/link';
import { BottomNav } from '../components/BottomNav';
import { Header } from '../components/Header';
import { useRouter } from '../lib/router';
import PageWrapper from './PageWrapper';

export const Profile: React.FC = () => {
    const router = useRouter();

    const menuItems = [
        { icon: 'person', label: 'Account Details', path: '/settings' },
        { icon: 'security', label: 'Security Settings', path: '/settings' },
        { icon: 'notifications', label: 'Notifications', path: '/settings' },
        { icon: 'share', label: 'Referral Code', path: '/referral' },
    ];

    const handleLogout = () => {
        router.push('/');
    };

    return (
        <PageWrapper width="550px" height="auto" padding="1.5rem">
            <Header title="My Profile" backPath="/dashboard" />

            {/* Profile Header */}
            <div className="flex flex-col items-center mt-6 mb-8">
                <div className="relative mb-4 group cursor-pointer">
                    <div className="w-28 h-28 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center overflow-hidden shadow-2xl group-hover:border-neon-cyan transition-colors">
                        <span className="material-symbols-outlined text-6xl text-slate-500">person</span>
                    </div>
                    <div className="absolute bottom-1 right-1 bg-brand-fuchsia p-2 rounded-full border-2 border-slate-900 flex items-center justify-center shadow-lg">
                        <span className="material-symbols-outlined text-white text-sm">edit</span>
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">Rohan Sharma</h2>
                <p className="text-slate-400 text-sm font-medium">rohan.sharma@example.com</p>
            </div>

            {/* Stats */}
            <div className="px-4 mb-8">
                <div className="bg-slate-800/50 rounded-2xl p-5 border border-white/5 grid grid-cols-3 divide-x divide-slate-700/50 shadow-lg backdrop-blur-sm">
                    
                    <div className="text-center px-2">
                        <p className="text-xs text-slate-400 mb-1.5 font-medium">Total Won</p>
                        <p className="text-neon-cyan font-bold text-lg">₹25,480</p>
                    </div>

                    <div className="text-center px-2">
                        <p className="text-xs text-slate-400 mb-1.5 font-medium">Games Played</p>
                        <p className="text-white font-bold text-lg">152</p>
                    </div>

                    {/* FIXED REFERRAL CLICK */}
                    <div
                        onClick={() => router.push('/referral')}
                        className="text-center px-2 cursor-pointer active:scale-95 transition"
                    >
                        <p className="text-xs text-slate-400 mb-1.5 font-medium">Referrals</p>
                        <p className="text-white font-bold text-lg">12</p>
                    </div>

                </div>
            </div>

            {/* Menu Items */}
            <div className="px-4 space-y-3 mb-10">
                {menuItems.map((item) => (
                    <Link
                        key={item.label}
                        href={item.path}
                        className="flex items-center justify-between bg-slate-900/50 p-4 rounded-2xl border border-slate-800 hover:bg-slate-800 hover:border-slate-700 transition-all active:scale-98"
                    >
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-300">{item.icon}</span>
                            <span className="text-white font-semibold text-sm">{item.label}</span>
                        </div>
                        <span className="material-symbols-outlined text-slate-500 text-sm">chevron_right</span>
                    </Link>
                ))}
            </div>

            {/* Logout Button */}
            <div className="px-4">
                <button
                    onClick={handleLogout}
                    className="w-full bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                    <span className="material-symbols-outlined">logout</span>
                    Log Out
                </button>
            </div>

            <BottomNav />
        </PageWrapper>
    );
};
