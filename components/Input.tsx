import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div>
      {label && <label className="text-gray-300 text-sm font-medium mb-2 block">{label}</label>}
      <div className="relative rounded-xl p-px bg-white/10 input-wrapper transition-all duration-300">
        <input
          className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-[11px] border-none bg-black/30 backdrop-blur-sm text-white h-14 placeholder:text-gray-500 p-4 text-base leading-normal focus:outline-none focus:ring-0 bg-metallic-texture ${className}`}
          {...props}
        />
      </div>
    </div>
  );
};