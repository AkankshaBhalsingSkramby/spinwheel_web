'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { useRouter } from '../lib/router';
import PageWrapper from './PageWrapper';

export const ForgotPassword: React.FC = () => {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [timeLeft, setTimeLeft] = useState(112);

    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [newPass, setNewPass] = useState('');
    const [confirmPass, setConfirmPass] = useState('');

    useEffect(() => {
        if (timeLeft <= 0) return; // Stop when timer reaches 0

        const interval = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timeLeft]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;


    const handleOtpChange = (val: string, index: number) => {
        if (!/^[0-9]?$/.test(val)) return;

        const updated = [...otp];
        updated[index] = val;
        setOtp(updated);

        // Auto move to next box
        if (val && index < 5) {
            const next = document.getElementById(`otp-${index + 1}`);
            next?.focus();
        }
    };

    const handleContinue = () => {
        if (step === 1 && !email.trim()) return alert("Enter email or phone");

        if (step === 2 && otp.some(d => d === "")) return alert("Enter complete 6-digit OTP");

        if (step === 3) {
            if (newPass.trim().length < 6) return alert("Password must be at least 6 characters");
            if (newPass !== confirmPass) return alert("Passwords do not match");

            router.push('/login');
            return;
        }

        setStep(step + 1);
    };

    return (
        <PageWrapper width="550px" height="500px" padding="1.5rem">
            <Header title="Forgot Password" backPath="/login" />

            <div className="p-6 flex flex-col items-center pt-10">

                {/* -------- STEP TITLES -------- */}
                <div className="text-center mb-8">
                    <h2 className="text-white font-bold text-xl mb-3">
                        {step === 1 && "Reset Your Password"}
                        {step === 2 && "Verification Code"}
                        {step === 3 && "Create New Password"}
                    </h2>

                    <p className="text-slate-400 text-sm max-w-xs mx-auto leading-relaxed">
                        {step === 1 && "Enter your registered email or phone number to receive a verification code."}
                        {step === 2 && `Enter the 6-digit code sent to: ${email || "your email"}`}
                        {step === 3 && "Your new password must be different from previous used passwords."}
                    </p>
                </div>

                {/* -------- STEP 1: EMAIL -------- */}
                {step === 1 && (
                    <div className="w-full mb-8">
                        <div className="relative rounded-xl bg-white/5 p-1">
                            <input
                                type="text"
                                placeholder="Email or Phone Number"
                                className="w-full bg-slate-900 rounded-lg p-4 text-white text-lg focus:outline-none placeholder:text-slate-600"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                )}

                {/* -------- STEP 2: OTP -------- */}
                {step === 2 && (
                    <div className="w-full mb-8">
                        <div className="flex justify-between gap-3 mb-6">
                            {otp.map((digit, i) => (
                                <input
                                    key={i}
                                    id={`otp-${i}`}
                                    maxLength={1}
                                    className="w-10 h-12 bg-slate-800/50 border border-slate-600 rounded-lg 
                                    text-lg font-bold text-white text-center shadow-inner"
                                    value={digit}
                                    onChange={(e) => handleOtpChange(e.target.value, i)}
                                />
                            ))}
                        </div>

                        <div className="flex justify-between text-sm items-center">
                            <span className="text-slate-100">
                                Code expires in:{" "}
                                <span className="text-brand-fuchsia font-mono">
                                    {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
                                </span>
                            </span>
                            <span
                                className="text-neon-cyan font-bold cursor-pointer hover:underline"
                                onClick={() => setTimeLeft(112)} // Reset OTP timer
                            >
                                Resend OTP
                            </span>
                        </div>
                    </div>
                )}

                {/* -------- STEP 3: NEW PASSWORD -------- */}
                {step === 3 && (
                    <div className="w-full mb-8 space-y-4">
                        <div className="relative rounded-xl bg-white/5 p-1">
                            <input
                                type="password"
                                placeholder="New Password"
                                className="w-full bg-slate-900 rounded-lg p-4 text-white text-lg focus:outline-none placeholder:text-slate-600"
                                value={newPass}
                                onChange={(e) => setNewPass(e.target.value)}
                            />
                        </div>

                        <div className="relative rounded-xl bg-white/5 p-1">
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                className="w-full bg-slate-900 rounded-lg p-4 text-white text-lg focus:outline-none placeholder:text-slate-600"
                                value={confirmPass}
                                onChange={(e) => setConfirmPass(e.target.value)}
                            />
                        </div>
                    </div>
                )}

                {/* -------- CONTINUE / RESET BUTTON -------- */}
                <button
                    onClick={handleContinue}
                    className="w-full font-bold py-4 rounded-full text-lg active:scale-95 transition-transform 
                    text-white bg-gradient-to-r from-[#8e2de2] to-[#4facfa] hover:opacity-90">
                    {step === 3 ? "Reset Password" : "CONTINUE"}
                </button>

            </div>
        </PageWrapper> 
    );
};
