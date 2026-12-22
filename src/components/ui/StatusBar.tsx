import React from 'react';
import { Wifi, Signal } from 'lucide-react';

interface StatusBarProps {
  time?: string;
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Consistent 44px Status Bar across ALL screens (onboarding, dashboards, inner flows).
 * Fixes Reviewer Point #6: previously 32px on dashboards vs 44px on onboarding.
 */
export const StatusBar: React.FC<StatusBarProps> = ({
  time = '9:41',
  tone = 'dark',
  className = '',
}) => {
  const fg = tone === 'light' ? 'text-white' : 'text-[#0D1120]';
  const batteryBorder = tone === 'light' ? 'border-white/75' : 'border-[#0D1120]/75';
  const batteryFill = tone === 'light' ? 'bg-white' : 'bg-[#0D1120]';

  return (
    <div
      className={`h-[44px] w-full shrink-0 flex items-center justify-between px-6 select-none z-20 ${fg} ${className}`}
      aria-label="Status bar"
    >
      <span className="text-[14px] font-bold tracking-tight tabular-nums leading-none">
        {time}
      </span>
      <div className="flex items-center gap-1.5">
        <Signal className="w-[15px] h-[15px]" strokeWidth={2.4} />
        <Wifi className="w-[15px] h-[15px]" strokeWidth={2.4} />
        <div className="flex items-center gap-[1.5px] ml-0.5">
          <div className={`w-[22px] h-[11px] rounded-[3.5px] border ${batteryBorder} p-[1.5px] flex items-center`}>
            <div className={`h-full w-[82%] rounded-[1.5px] ${batteryFill}`} />
          </div>
          <div className={`w-[1.5px] h-[4px] rounded-r-full ${batteryFill} opacity-75`} />
        </div>
      </div>
    </div>
  );
};
