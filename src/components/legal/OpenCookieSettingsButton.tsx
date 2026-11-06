'use client';

import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface Props {
  className?: string;
  variant?: 'primary' | 'ghost' | 'footer';
}

export const OpenCookieSettingsButton: React.FC<Props> = ({
  className,
  variant = 'primary',
}) => {
  const handleClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('open_cookie_preferences'));
    }
  };

  if (variant === 'footer') {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`hover:text-white transition-colors cursor-pointer text-xs ${className || ''}`}
      >
        Cookie Settings
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-colors flex items-center gap-2 cursor-pointer ${className || ''}`}
    >
      <SlidersHorizontal className="w-3.5 h-3.5" />
      <span>Open Cookie Preferences</span>
    </button>
  );
};

