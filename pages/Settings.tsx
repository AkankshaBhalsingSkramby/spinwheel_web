'use client';

import React, { useState } from 'react';
import { Header } from '../components/Header';
import { useRouter } from '../lib/router';

export const Settings: React.FC = () => {
    const router = useRouter();
    const [sound, setSound] = useState(true);
    const [vibration, setVibration] = useState(true);

    return (
        <div className="min-h-screen bg-dark-gradient pb-6">
            <Header title="Settings" backPath="/profile" />

            <div className="p-4 pt-6">
                {/* GENERAL SETTINGS */}
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 ml-2">
                    General Settings
                </p>

                <div className="bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden mb-8 backdrop-blur-sm">
                    {/* SOUND TOGGLE */}
                    <div className="p-4 flex items-center justify-between border-b border-slate-800">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">volume_up</span>
                            <span className="text-white font-medium">Sound</span>
                        </div>

                        <div
                            className={`w-12 h-7 rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                                sound ? 'bg-brand-fuchsia' : 'bg-slate-700'
                            }`}
                            onClick={() => setSound(!sound)}
                        >
                            <div
                                className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                                    sound ? 'translate-x-5' : 'translate-x-0'
                                }`}
                            ></div>
                        </div>
                    </div>

                    {/* VIBRATION TOGGLE */}
                    <div className="p-4 flex items-center justify-between border-b border-slate-800">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">vibration</span>
                            <span className="text-white font-medium">Vibration</span>
                        </div>

                        <div
                            className={`w-12 h-7 rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                                vibration ? 'bg-brand-fuchsia' : 'bg-slate-700'
                            }`}
                            onClick={() => setVibration(!vibration)}
                        >
                            <div
                                className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                                    vibration ? 'translate-x-5' : 'translate-x-0'
                                }`}
                            ></div>
                        </div>
                    </div>

                    {/* LANGUAGE MENU */}
                    <div
                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors"
                        onClick={() => router.push('/language')}
                    >
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">language</span>
                            <span className="text-white font-medium">Language</span>
                        </div>

                        <div className="flex items-center gap-2 text-slate-400">
                            <span className="text-sm font-medium">English</span>
                            <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </div>
                    </div>
                </div>

                {/* ACCOUNT MANAGEMENT */}
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 ml-2">
                    Account Management
                </p>

                <div className="bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden mb-8 backdrop-blur-sm">
                    <div
                        className="p-4 flex items-center justify-between border-b border-slate-800 cursor-pointer hover:bg-slate-800/50 transition-colors"
                        onClick={() => router.push('/profile-settings')}
                    >
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">person</span>
                            <span className="text-white font-medium">Profile Settings</span>
                        </div>

                        <span className="material-symbols-outlined text-slate-500">chevron_right</span>
                    </div>

                    <div
                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors"
                        onClick={() => router.push('/security')}
                    >
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">lock</span>
                            <span className="text-white font-medium">Security Settings</span>
                        </div>

                        <span className="material-symbols-outlined text-slate-500">chevron_right</span>
                    </div>
                </div>

                {/* NOTIFICATIONS */}
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 ml-2">
                    Notifications
                </p>

                <div className="bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden mb-8 backdrop-blur-sm">
                    <div
                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors"
                        onClick={() => router.push('/notifications')}
                    >
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">notifications</span>
                            <span className="text-white font-medium">Manage Notifications</span>
                        </div>

                        <span className="material-symbols-outlined text-slate-500">chevron_right</span>
                    </div>
                </div>

                {/* ABOUT */}
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 ml-2">
                    About Us
                </p>

                <div className="bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden mb-8 backdrop-blur-sm">
                    <div className="p-4 flex items-center justify-between border-b border-slate-800">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">info</span>
                            <span className="text-white font-medium">App Version</span>
                        </div>
                        <span className="text-slate-500 text-sm font-medium">1.0.0</span>
                    </div>

                    <div
                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors"
                        onClick={() => router.push('/terms')}
                    >
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">description</span>
                            <span className="text-white font-medium">Terms & Conditions</span>
                        </div>
                        <span className="material-symbols-outlined text-slate-500">chevron_right</span>
                    </div>
                </div>

                {/* LOGOUT BUTTON */}
                <button
                    onClick={() => router.push('/')}
                    className="w-full bg-slate-800 text-red-400 font-bold py-4 rounded-xl shadow-lg border border-red-500/20 hover:bg-slate-700 hover:text-red-300 transition-colors"
                >
                    Log Out
                </button>
            </div>
        </div>
    );
};
