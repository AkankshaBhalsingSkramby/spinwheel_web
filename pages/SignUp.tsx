'use client';
import React, { useState } from 'react';
import { useRouter } from '../lib/router';
import { Input } from '../components/Input';
import PageWrapper from './PageWrapper';

export const SignUp: React.FC = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const { name, email, password, confirmPassword } = formData;

    // Basic Validations
    if (!name || !email || !password || !confirmPassword) {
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

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // Simulate API Call
    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      // Fake success → Redirect
      router.push('/dashboard');
    }, 1500);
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
        <h1 className="text-white text-4xl font-extrabold tracking-tight">Create Account</h1>
        <p className="text-gray-400 text-base font-normal leading-normal mt-2">
          Join SpinGo for secure wins
        </p>
      </div>

      <form onSubmit={handleSignUp} className="flex flex-col gap-5 mt-8">

        {error && (
          <p className="text-red-400 text-sm text-center -mt-3">{error}</p>
        )}

        <Input
          label="Full Name"
          name="name"
          type="text"
          placeholder="John Doe"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />

        <div className="mt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex h-14 w-full items-center justify-center rounded-xl bg-button-gradient px-6 text-center text-base font-bold text-white shadow-[0_4px_20px_rgba(48,207,208,0.3),_0_4px_20px_rgba(196,58,214,0.3)] transition-transform active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </div>
      </form>

      <div className="flex-grow"></div>

      {/* Login Link */}
      <div className="py-4 text-center">
        <p className="text-gray-400 text-sm">
          Already have an account?{' '}
          <button
            onClick={() => router.push('/login')}
            className="font-medium neon-text-gradient hover:opacity-80 transition-opacity"
          >
            Sign In
          </button>
        </p>
      </div>
    </PageWrapper>
  );
};
