'use client';
import React from 'react';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { FaWhatsapp, FaFacebookF, FaInstagram } from "react-icons/fa";
import { MdMoreHoriz } from 'react-icons/md';

export const Referral: React.FC = () => {
    return (
        <div className="min-h-screen bg-dark-gradient pb-24">
            <Header title="Refer & Earn" backPath="/dashboard" />

            <div className="p-4">
                {/* Referral Card */}
                <div className="bg-gradient-to-br from-fuchsia-600 to-orange-500 rounded-3xl p-6 text-white mb-8 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                    <div className="relative z-10">
                        <h2 className="text-2xl font-bold mb-2">Invite Friends, Earn</h2>
                        <h1 className="text-5xl font-extrabold mb-3">₹100!</h1>
                        <p className="text-sm opacity-90 leading-relaxed font-medium">
                            Give friends ₹50 bonus on their first spin, and you get ₹100 when they sign up!
                        </p>
                    </div>
                </div>

                {/* Referral Code Section */}
                <div className="bg-slate-800/50 rounded-2xl p-5 border border-white/5 mb-8">
                    <p className="text-slate-400 text-sm mb-3 font-medium">Your Referral Code</p>

                    <div className="flex items-center gap-3">
                        {/* Referral Code Box */}
                        <div
                            id="refCode"
                            className="flex-1 bg-black/20 rounded-lg p-3 text-white font-bold text-xl tracking-wider text-center border border-white/10 border-dashed"
                        >
                            SPINGO123XYZ
                        </div>

                        {/* Copy Button */}
                        <button
                            onClick={() => {
                                const code = "SPINGO123XYZ";
                                navigator.clipboard.writeText(code);
                                alert("Referral code copied!");
                            }}
                            className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg text-sm font-bold transition-colors"
                        >
                            Copy
                        </button>
                    </div>
                </div>


                {/* Social Share */}
                <p className="text-center text-slate-400 text-sm mb-6">Or share directly with</p>

                <div className="flex justify-center gap-6 mb-10">

                    {/* WhatsApp */}
                    <div className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                        <FaWhatsapp className="text-white text-3xl" />
                    </div>

                    {/* Facebook */}
                    <div className="w-14 h-14 rounded-full bg-[#1877F2] flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                        <FaFacebookF className="text-white text-2xl" />
                    </div>

                    {/* Instagram */}
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                        <FaInstagram className="text-white text-2xl" />
                    </div>

                    {/* More */}
                    <div className="w-14 h-14 rounded-full bg-slate-700 flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                        <MdMoreHoriz className="text-white text-3xl" />
                    </div>

                    </div>

                    {/* How It Works */}
                    <h3 className="text-white font-bold text-xl mb-6">How It Works</h3>
                    <div className="space-y-8 mb-8 relative">
                        <div className="absolute left-5 top-4 bottom-4 w-0.5 bg-slate-800"></div>

                        {/* Step 1 */}
                        <div className="flex gap-5 relative z-10">
                            <div className="w-10 h-10 rounded-full bg-brand-fuchsia shrink-0 flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/30">
                                <span className="material-symbols-outlined text-sm font-bold">person_add</span>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-base">Share Your Code</h4>
                                <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                                    Share your unique code with your friends via social media or messaging.
                                </p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex gap-5 relative z-10">
                            <div className="w-10 h-10 rounded-full bg-blue-500 shrink-0 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                                <span className="material-symbols-outlined text-sm font-bold">login</span>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-base">Friend Signs Up</h4>
                                <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                                    Your friend installs the SpinGo app and signs up using your referral code.
                                </p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex gap-5 relative z-10">
                            <div className="w-10 h-10 rounded-full bg-green-500 shrink-0 flex items-center justify-center text-white shadow-lg shadow-green-500/30">
                                <span className="material-symbols-outlined text-sm font-bold">payments</span>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-base">You Both Get Rewarded</h4>
                                <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                                    Once they sign up, you both receive your rewards instantly!
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Rewards Summary */}
                    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-white font-bold">Your Rewards</h3>
                            <span className="text-brand-fuchsia text-xs font-bold cursor-pointer">View History</span>
                        </div>
                        <div className="grid grid-cols-2 divide-x divide-slate-700">
                            <div className="px-2">
                                <p className="text-slate-400 text-xs mb-1">Total Earnings</p>
                                <p className="text-neon-cyan font-bold text-2xl">₹1,250</p>
                            </div>
                            <div className="px-6">
                                <p className="text-slate-400 text-xs mb-1">Friends Invited</p>
                                <p className="text-white font-bold text-2xl">12</p>
                            </div>
                        </div>
                    </div>
                </div>

                <BottomNav />
            </div>
            );
};
