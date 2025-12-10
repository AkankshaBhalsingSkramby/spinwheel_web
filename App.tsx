'use client';
import React from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { Dashboard } from './pages/Dashboard';
import { Wallet } from './pages/Wallet';
import { Deposit } from './pages/Deposit';
import { PaymentMethod } from './pages/PaymentMethod';
import { Transactions } from './pages/Transactions';
import { Withdraw } from './pages/Withdraw';
import { Profile } from './pages/Profile';
import { Referral } from './pages/Referral';
import { Support } from './pages/Support';
import { Settings } from './pages/Settings';
import { ForgotPassword } from './pages/ForgotPassword';

const AppContent: React.FC = () => {
  const { pathname } = useRouter();

  switch (pathname) {
    case '/':
      return <Landing />;
    case '/login':
      return <Login />;
    case '/signup':
      return <SignUp />;
    case '/dashboard':
      return <Dashboard />;
    case '/wallet':
      return <Wallet />;
    case '/deposit':
      return <Deposit />;
    case '/payment-method':
      return <PaymentMethod />;
    case '/transactions':
      return <Transactions />;
    case '/withdraw':
      return <Withdraw />;
    case '/profile':
      return <Profile />;
    case '/referral':
      return <Referral />;
    case '/support':
      return <Support />;
    case '/settings':
      return <Settings />;
    case '/forgot-password':
      return <ForgotPassword />;
    default:
      return <Landing />;
  }
};

const App: React.FC = () => {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
};

export default App;