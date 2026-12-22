import React from 'react';
import { ArrowLeft, ChevronLeft, X } from 'lucide-react';
import { useApp } from '../../state/AppContext';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  variant?: 'default' | 'compact' | 'close';
  tone?: 'light' | 'dark';
  onBack?: () => void;
}

/**
 * Unified screen header — strictly ≥ 44×44px back/close buttons & right actions.
 */
export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  right,
  variant = 'default',
  tone = 'light',
  onBack,
}) => {
  const { goBack } = useApp();
  const handleBack = onBack ?? goBack;
  const isDark = tone === 'dark';

  const btnCls = isDark
    ? 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
    : 'bg-white text-[#0D1120] hover:bg-[#F1F4F8] border border-[#E6EAF0] shadow-[0_2px_8px_-2px_rgba(13,17,32,0.06)]';

  if (variant === 'compact' || variant === 'close') {
    return (
      <div className="px-4 pt-1 pb-3 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={handleBack}
          aria-label={variant === 'close' ? 'Close' : 'Go back'}
          className={`w-[44px] h-[44px] rounded-full flex items-center justify-center transition-all active:scale-95 shrink-0 ${btnCls}`}
        >
          {variant === 'close' ? (
            <X className="w-[18px] h-[18px]" strokeWidth={2.2} />
          ) : (
            <ChevronLeft className="w-[20px] h-[20px]" strokeWidth={2.3} />
          )}
        </button>
        <h1
          className={`text-[14px] font-bold tracking-tight truncate ${
            isDark ? 'text-white' : 'text-[#0D1120]'
          }`}
        >
          {title}
        </h1>
        <div className="min-w-[44px] flex justify-end">{right}</div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-1 pb-3 flex items-center justify-between gap-3 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className={`w-[44px] h-[44px] rounded-full flex items-center justify-center transition-all active:scale-95 shrink-0 ${btnCls}`}
        >
          <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={2.2} />
        </button>
        <div className="min-w-0">
          <h1
            className={`text-[17px] font-extrabold tracking-tight leading-tight truncate ${
              isDark ? 'text-white' : 'text-[#0D1120]'
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`text-[11.5px] font-medium truncate mt-0.5 ${
                isDark ? 'text-white/70' : 'text-[#646D80]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {right && <div className="shrink-0 flex items-center">{right}</div>}
    </div>
  );
};
