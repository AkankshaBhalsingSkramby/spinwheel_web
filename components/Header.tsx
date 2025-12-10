'use client';
import React from 'react';
import Link from 'next/link';

interface HeaderProps {
  title: string;
  backPath?: string;
  rightElement?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, backPath, rightElement }) => {
  return (
    <div className="flex items-center bg-transparent p-4 pb-2 sticky-1 top-0 z-30">
      <div className="flex size-12 shrink-0 items-center justify-start">
        {backPath ? (
          <Link href={backPath} className="hover:opacity-75 transition-opacity flex items-center justify-center w-10 h-10">
            <span className="material-symbols-outlined text-zinc-300">arrow_back</span>
          </Link>
        ) : (
           <span className="size-12"></span>
        )}
      </div>
      <h1 className="text-white text-xl font-bold tracking-wide flex-1 text-center">{title}</h1>
      <div className="size-12 shrink-0 flex items-center justify-end">
        {rightElement}
      </div>
    </div>
  );
};