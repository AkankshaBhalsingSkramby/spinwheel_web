'use client';
import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { useRouter } from '../lib/router';

export const PaymentMethod: React.FC = () => {
  const router = useRouter();
  const [selected, setSelected] = useState('upi');
  const [depositAmount, setDepositAmount] = useState(0);

  useEffect(() => {
    const pending = parseFloat(localStorage.getItem("pendingDeposit") || "0");
    setDepositAmount(pending);
  }, []);

  const handlePay = () => {

    // --------------------------
    // UPDATE BALANCE
    // --------------------------
    const oldBalance = parseFloat(localStorage.getItem("walletBalance") || "0");
    const newBalance = oldBalance + depositAmount;

    localStorage.setItem("walletBalance", newBalance.toString());

    // --------------------------
    // UPDATE TRANSACTION HISTORY
    // --------------------------
    const oldTx = JSON.parse(localStorage.getItem("transactions") || "[]");

    const newTx = {
      type: "Deposit Successful",
      amount: depositAmount,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem("transactions", JSON.stringify([newTx, ...oldTx]));

    // DONE → Redirect
    router.push("/wallet");
  };

  return (
    <div className="min-h-screen bg-dark-gradient pb-6 flex flex-col">
      <Header title="Select Payment Method" backPath="/deposit" />

      <div className="p-4 flex-1 flex flex-col">

        <p className="text-center text-slate-300 mb-8 mt-2">
          Amount to Deposit:
          <span className="font-bold text-white text-lg ml-1">₹{depositAmount}</span>
        </p>

        {/* PAYMENT METHODS... (Your existing UI) */}

        <div className="mt-auto pt-8">
          <button
            onClick={handlePay}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform text-lg"
          >
            Proceed to Pay
          </button>
        </div>

      </div>
    </div>
  );
};
