'use client';

import React from 'react';
import { Header } from '../components/Header';
import { useRouter } from '../lib/router';

export const Support: React.FC = () => {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-dark-gradient pb-6">
            <Header title="Customer Support" backPath="/profile" />

            <div className="p-4 flex flex-col items-center">
                {/* CHAT ICON */}
                <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-6 border-2 border-slate-700 shadow-xl relative">
                    <span className="material-symbols-outlined text-4xl text-brand-blue">chat_bubble</span>
                    <div className="absolute top-0 right-0 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-800"></div>
                </div>

                <h2 className="text-white font-bold text-2xl mb-2">Live Chat Support</h2>
                <p className="text-slate-400 text-center text-sm mb-8 px-8">
                    Our team is available to help you instantly with any issues you might be facing.
                </p>

                {/* START CHAT BUTTON */}
                <button
                    className="w-full max-w-xs bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold py-3.5 rounded-full mb-3 shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-95 transition-transform"
                    onClick={() => router.push('/live-chat')}
                >
                    Start Chat
                </button>

                <p className="text-[10px] text-slate-500 mb-10 font-medium">
                    Service Hours: 9 AM - 11 PM IST, Mon-Sat
                </p>

                {/* CONTACT FORM */}
                <div className="w-full bg-slate-900/50 rounded-2xl p-5 border border-slate-800 mb-10 shadow-lg">
                    <p className="text-xs text-slate-400 mb-1.5 ml-1 font-bold">Subject</p>
                    <input
                        type="text"
                        placeholder="e.g., Withdrawal Issue"
                        className="w-full bg-slate-800/80 rounded-xl p-3 text-white text-sm mb-4 border border-slate-700 focus:border-neon-cyan focus:outline-none"
                    />

                    <p className="text-xs text-slate-400 mb-1.5 ml-1 font-bold">Your Email</p>
                    <input
                        type="email"
                        placeholder="rohan.sharma@example.com"
                        className="w-full bg-slate-800/80 rounded-xl p-3 text-white text-sm mb-4 border border-slate-700 focus:border-neon-cyan focus:outline-none"
                    />

                    <p className="text-xs text-slate-400 mb-1.5 ml-1 font-bold">Message</p>
                    <textarea
                        placeholder="Describe your issue in detail..."
                        className="w-full bg-slate-800/80 rounded-xl p-3 text-white text-sm h-28 mb-5 border border-slate-700 resize-none focus:border-neon-cyan focus:outline-none"
                    ></textarea>

                    {/* SEND MESSAGE BUTTON */}
                    <button
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-transform"
                        onClick={() => alert('Your message has been submitted!')}
                    >
                        Send Message
                    </button>
                </div>

                {/* FAQ SECTION */}
                <div className="w-full">
                    <h3 className="text-lg font-bold text-white mb-4 pl-1">Frequently Asked Questions</h3>

                    <div className="space-y-3">
                        <div
                            className="bg-slate-900 rounded-xl p-4 flex justify-between items-center border border-slate-800 cursor-pointer hover:bg-slate-800 transition-colors"
                            onClick={() => router.push('/faq/withdraw')}
                        >
                            <span className="text-white font-medium text-sm">How do I withdraw my winnings?</span>
                            <span className="material-symbols-outlined text-slate-500 text-sm">chevron_right</span>
                        </div>

                        <div
                            className="bg-slate-900 rounded-xl p-4 flex justify-between items-center border border-slate-800 cursor-pointer hover:bg-slate-800 transition-colors"
                            onClick={() => router.push('/faq/security')}
                        >
                            <span className="text-white font-medium text-sm">Is my personal information secure?</span>
                            <span className="material-symbols-outlined text-slate-500 text-sm">chevron_right</span>
                        </div>

                        <div
                            className="bg-slate-900 rounded-xl p-4 flex justify-between items-center border border-slate-800 cursor-pointer hover:bg-slate-800 transition-colors"
                            onClick={() => router.push('/faq/referral')}
                        >
                            <span className="text-white font-medium text-sm">How does the referral program work?</span>
                            <span className="material-symbols-outlined text-slate-500 text-sm">chevron_right</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
