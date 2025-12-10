'use client';
import React, { useState } from 'react';
import { useRouter } from '../lib/router';
import { Input } from '../components/Input';
import { FaGoogle, FaTwitter, FaFacebookF } from "react-icons/fa";
import PageWrapper from './PageWrapper';

export const Login: React.FC = () => {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      // fake success:
      if (email === 'test@example.com' && password === 'password123') {
        router.push('/dashboard');
      } else {
        setError('Invalid email or password.');
      }
    }, 1200);
  };

  return (
    <PageWrapper width="650px" height="800px" padding="1.5rem">

      {/* Back Button */}
      <div className="flex items-center pt-2 pb-8">
        <button
          onClick={() => router.push('/')}
          className="text-white flex size-12 shrink-0 items-center justify-start -ml-4 pl-4 hover:opacity-80 transition-opacity"
        >
          <span className="material-symbols-outlined text-gray-400">arrow_back</span>
        </button>
      </div>

      <div className="text-center">
        <h1 className="text-white text-4xl font-extrabold tracking-tight">Welcome Back</h1>
        <p className="text-gray-400 text-base font-normal leading-normal mt-2">
          Sign in to your SpinGo account
        </p>
      </div>

      <form onSubmit={handleLogin} className="flex flex-col gap-6 mt-8">

        {error && (
          <p className="text-red-400 text-sm text-center -mt-2">{error}</p>
        )}

        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="text-right">
          <button
            onClick={() => router.push('/forgot-password')}
            type="button"
            className="text-sm font-medium neon-text-gradient hover:opacity-80 transition-opacity"
          >
            Forgot Password?
          </button>
        </div>

        <div className="mt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex h-14 w-full items-center justify-center rounded-xl bg-button-gradient px-6 text-center text-base font-bold text-white shadow-[0_4px_20px_rgba(48,207,208,0.3),_0_4px_20px_rgba(196,58,214,0.3)] transition-transform active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </div>
      </form>

      {/* Social Icons */}
      <div className="flex items-center my-8">
        <div className="flex-grow border-t border-white/10"></div>
        <span className="mx-4 text-gray-400 text-sm">Or continue with</span>
        <div className="flex-grow border-t border-white/10"></div>
      </div>

     {/* Google */}
     <div className="flex justify-center gap-4">
      <button
        onClick={() => window.open("https://www.google.com", "_blank")}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-black/30 
        backdrop-blur-sm p-px relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-accent-gradient opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="absolute inset-px bg-[#111827] rounded-full flex items-center justify-center">
          <FaGoogle className="h-6 w-6 text-[#f4426b] z-10" />
        </div>
      </button>

      {/* Twitter */}
      <button
        onClick={() => window.open("https://twitter.com", "_blank")}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-black/30 
        backdrop-blur-sm p-px relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-accent-gradient opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="absolute inset-px bg-[#111827] rounded-full flex items-center justify-center">
          <FaTwitter className="h-6 w-6 text-[#1DA1F2] z-10" />
        </div>
      </button>

      {/* Facebook */}
      <button
        onClick={() => window.open("https://facebook.com", "_blank")}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-black/30 
        backdrop-blur-sm p-px relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-accent-gradient opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="absolute inset-px bg-[#111827] rounded-full flex items-center justify-center">
          <FaFacebookF className="h-6 w-6 text-white z-10" />
        </div>
      </button>
      </div>

      <div className="flex-grow"></div>

      {/* SIGN UP LINK FIXED */}
      <div className="py-4 text-center">
        <p className="text-gray-400 text-sm">
          Don't have an account?{' '}
          <button
            onClick={() => router.push('/signup')}
            className="font-medium neon-text-gradient hover:opacity-80 transition-opacity"
          >
            Sign Up
          </button>
        </p>
      </div>
    </PageWrapper>
  );
};
