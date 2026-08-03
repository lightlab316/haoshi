import React from 'react';
import { getStoredHomepageConfig } from '../lib/dataStore';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export function LogoIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer Cyan Arc */}
      <path 
        d="M 50,155 C 50,85 110,35 180,35" 
        stroke="#222222" 
        strokeWidth="24" 
        strokeLinecap="round" 
        fill="none"
      />
      <path 
        d="M 50,155 C 50,85 110,35 180,35" 
        stroke="#64EEEF" 
        strokeWidth="16" 
        strokeLinecap="round" 
        fill="none"
      />

      {/* Middle Pink Arc */}
      <path 
        d="M 50,155 C 50,110 90,70 145,70" 
        stroke="#222222" 
        strokeWidth="24" 
        strokeLinecap="round" 
        fill="none"
      />
      <path 
        d="M 50,155 C 50,110 90,70 145,70" 
        stroke="#FD7192" 
        strokeWidth="16" 
        strokeLinecap="round" 
        fill="none"
      />

      {/* Inner White Arc */}
      <path 
        d="M 50,155 C 50,135 70,105 110,105" 
        stroke="#222222" 
        strokeWidth="24" 
        strokeLinecap="round" 
        fill="none"
      />
      <path 
        d="M 50,155 C 50,135 70,105 110,105" 
        stroke="#FFFFFF" 
        strokeWidth="16" 
        strokeLinecap="round" 
        fill="none"
      />

      {/* Top Right Star */}
      <g transform="translate(145, 10) scale(0.9)">
        <polygon 
          points="25,2 32,17 48,18 36,29 40,45 25,36 10,45 14,29 2,18 18,17" 
          fill="#FCCE02" 
          stroke="#222222" 
          strokeWidth="4" 
          strokeLinejoin="round" 
        />
      </g>
    </svg>
  );
}

export default function Logo({ size = 'md', showText = true, className = "" }: LogoProps) {
  const hpConfig = getStoredHomepageConfig();
  const customLogo = hpConfig.logoImageUrl;

  const sizeMap = {
    sm: { icon: 'w-7 h-7', title: 'text-xl', sub: 'text-[10px]' },
    md: { icon: 'w-9 h-9', title: 'text-2xl', sub: 'text-xs' },
    lg: { icon: 'w-12 h-12', title: 'text-3xl', sub: 'text-sm' },
    xl: { icon: 'w-16 h-16', title: 'text-4xl', sub: 'text-base' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      <div className="relative flex items-center justify-center p-1 bg-white rounded-2xl border-2 border-[#222222] shadow-[3px_3px_0_#222222] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[1px_1px_0_#222222] transition-all overflow-hidden">
        {customLogo ? (
          <img src={customLogo} alt="Custom Logo" className={`${currentSize.icon} object-cover rounded-xl`} />
        ) : (
          <LogoIcon className={currentSize.icon} />
        )}
      </div>
      
      {showText && (
        <div className="flex flex-col gap-0.5">
          <span className={`${currentSize.title} font-black tracking-tight text-[#222222] group-hover:text-[#FD7192] transition-colors flex items-center gap-1.5`}>
            好試發聲
          </span>
          <span className={`${currentSize.sub} font-bold text-gray-500 tracking-wider`}>
            陪伴高中生探索未來的平台
          </span>
        </div>
      )}
    </div>
  );
}
