import React from 'react';
import { ButtonVariant } from '../types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = ButtonVariant.PRIMARY, 
  fullWidth = false, 
  className = '', 
  children, 
  ...props 
}) => {
  const baseStyles = "flex h-14 items-center justify-center rounded-xl px-6 text-center text-base font-bold transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  const widthStyles = fullWidth ? "w-full" : "";
  
  let variantStyles = "";

  switch (variant) {
    case ButtonVariant.PRIMARY:
      variantStyles = "bg-gradient-to-r from-brand-blue to-brand-pink text-white shadow-[0_4px_20px_rgba(34,211,238,0.4)]";
      break;
    case ButtonVariant.SECONDARY:
      variantStyles = "neon-gradient-outline bg-slate-900/50 text-slate-300 backdrop-blur-sm";
      break;
    case ButtonVariant.GHOST:
      variantStyles = "text-slate-400 hover:text-white";
      break;
  }

  return (
    <button 
      className={`${baseStyles} ${widthStyles} ${variantStyles} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};