import React from 'react';
import { Home, TrendingUp, QrCode, CreditCard, User } from 'lucide-react';
import { useApp } from '../../state/AppContext';
import { RouteId } from '../../types';

interface BottomNavProps {
  active?: 'home' | 'insights' | 'scan' | 'cards' | 'profile';
  variant?: 'light' | 'dark' | 'sunset';
  onNavigate?: (route: RouteId) => void;
}

/**
 * Symmetrical Floating Pill Bottom Navigation Bar.
 * Uses a 3-track grid (`1fr auto 1fr`) so the centered Scan QR circle stays
 * dead-center at 50% horizontal on ALL mobile widths (360px–430px), even when
 * a tab pill (Home / Insights / Cards / Profile) is active.
 * Every interactive target is strictly ≥ 44×44px.
 */
export const BottomNav: React.FC<BottomNavProps> = ({
  active,
  variant = 'light',
  onNavigate,
}) => {
  const { switchTab, navigate, timeMode } = useApp();

  const isDark = variant === 'dark';
  const pillClass = isDark
    ? 'bg-[#171C2E]/95 border border-white/10 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]'
    : 'bg-white/95 border border-[#0D1120]/6 nav-pill-shadow';

  const items: {
    id: 'home' | 'insights' | 'cards' | 'profile';
    label: string;
    icon: React.ReactNode;
    route: RouteId;
  }[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <Home className="w-[18px] h-[18px] shrink-0" strokeWidth={2.1} />,
      route: `home-${timeMode}` as RouteId,
    },
    {
      id: 'insights',
      label: 'Insights',
      icon: <TrendingUp className="w-[18px] h-[18px] shrink-0" strokeWidth={2.1} />,
      route: 'insights',
    },
    {
      id: 'cards',
      label: 'Cards',
      icon: <CreditCard className="w-[18px] h-[18px] shrink-0" strokeWidth={2.1} />,
      route: 'cards-balance',
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <User className="w-[18px] h-[18px] shrink-0" strokeWidth={2.1} />,
      route: 'profile',
    },
  ];

  const handleTab = (item: (typeof items)[number]) => {
    if (onNavigate) onNavigate(item.route);
    else switchTab(item.id);
  };

  const renderItem = (item: (typeof items)[number]) => {
    const isActive = active === item.id;
    const activeBg = isDark
      ? 'bg-white text-[#0D1120] shadow-xs'
      : 'bg-[#0D1120] text-white shadow-xs';
    const inactiveColor = isDark
      ? 'text-white/65 hover:text-white'
      : 'text-[#646D80] hover:text-[#0D1120]';

    if (isActive) {
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => handleTab(item)}
          aria-current="page"
          className={`min-h-[44px] h-[46px] px-3.5 rounded-full inline-flex items-center justify-center gap-1.5 text-[11.5px] font-bold transition-all active:scale-95 whitespace-nowrap ${activeBg}`}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleTab(item)}
        aria-label={item.label}
        className={`flex-1 max-w-[68px] h-[46px] shrink-0 rounded-full inline-flex items-center justify-center transition-colors active:scale-95 ${inactiveColor}`}
      >
        {item.icon}
      </button>
    );
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="w-full px-3.5 pb-2.5 pt-1.5 shrink-0 relative z-30 pointer-events-none"
    >
      <div
        className={`pointer-events-auto h-[62px] rounded-full px-[7px] grid grid-cols-[1fr_auto_1fr] items-center backdrop-blur-xl ${pillClass}`}
      >
        <div className="flex items-center justify-between gap-1 pr-2 min-w-0">
          {renderItem(items[0])}
          {renderItem(items[1])}
        </div>

        <button
          type="button"
          onClick={() => (onNavigate ? onNavigate('scan-qr') : navigate('scan-qr'))}
          aria-label="Scan and pay QR"
          aria-current={active === 'scan' ? 'page' : undefined}
          className={`w-[48px] h-[48px] rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-95 ${
            isDark
              ? 'bg-white text-[#0D1120] shadow-lg'
              : 'bg-[#0D1120] text-white shadow-[0_8px_18px_-4px_rgba(13,17,32,0.45)]'
          }`}
        >
          <QrCode className="w-[22px] h-[22px]" strokeWidth={2.2} />
        </button>

        <div className="flex items-center justify-between gap-1 pl-2 min-w-0">
          {renderItem(items[2])}
          {renderItem(items[3])}
        </div>
      </div>

      {/* iOS home indicator */}
      <div className="w-full flex justify-center mt-2">
        <div className={`w-[120px] h-[4px] rounded-full ${isDark ? 'bg-white/30' : 'bg-[#0D1120]/18'}`} />
      </div>
    </nav>
  );
};
