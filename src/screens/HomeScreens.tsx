import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  QrCode,
  ArrowUpRight,
  UserRound,
  Landmark,
  Check,
  ChevronRight,
  Sparkles,
  Award,
  Coins,
  TrendingUp,
  PiggyBank,
  Smartphone,
  Zap,
  TrainFront,
  Plane,
  Ticket,
  Flag,
  History,
  Gift,
  Utensils,
  Car,
  ShoppingBag,
  Info,
  CheckCircle2,
  MoreHorizontal,
  ShieldCheck,
} from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { BottomNav } from '../components/ui/BottomNav';
import { DayArc } from '../components/ui/DayArc';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { Avatar, formatINR } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';
import { EXPLORE_TILES, USER_PROFILE } from '../data/mockData';
import { RouteId, TimeMode } from '../types';

const TILE_ICON: Record<string, React.ReactNode> = {
  gold: <Award className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  silver: <Coins className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  mf: <TrendingUp className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  wealth: <PiggyBank className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  recharge: <Smartphone className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  bills: <Zap className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  metro: <TrainFront className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  flights: <Plane className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  trains: <TrainFront className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  tickets: <Ticket className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  goals: <Flag className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  history: <History className="w-[18px] h-[18px]" strokeWidth={1.9} />,
  rewards: <Gift className="w-[18px] h-[18px]" strokeWidth={1.9} />,
};

function formatCountdown(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface HomeDashboardProps {
  mode: TimeMode;
  previewMode?: boolean;
  onSelectPreview?: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  mode,
  previewMode = false,
  onSelectPreview,
}) => {
  const {
    state,
    navigate,
    openInPrototype,
    setTimeMode,
    toggleMorningTask,
    saveRoundUpToGoa,
    showToast,
  } = useApp();

  const [swipeProgress, setSwipeProgress] = useState(0);
  const [selectedHour, setSelectedHour] = useState<string | null>(null);
  const [bellRead, setBellRead] = useState(false);
  const [secsLeft, setSecsLeft] = useState(3 * 3600 + 58 * 60 + 12);

  // Live ticking cashback countdown timer at 2 PM
  useEffect(() => {
    if (mode !== '2pm') return;
    const t = window.setInterval(() => setSecsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [mode]);

  const go = (r: RouteId) => {
    if (previewMode && onSelectPreview) {
      openInPrototype(r, mode);
    } else {
      navigate(r);
    }
  };

  // Continuity math synced live to dailyLimit!
  const dailyLimit = state.dailyLimit;
  const spentAfternoon = state.spentAfternoon; // ₹620 at 2 PM
  const pctAfternoon = Math.min(100, Math.round((spentAfternoon / dailyLimit) * 100));
  const overBudgetAfternoon = spentAfternoon > dailyLimit;
  const spentTotal = state.spentTotalToday; // ₹940 evening/night
  const savedToday = Math.max(0, dailyLimit - spentTotal);
  const goaGoal = state.goals.find((g) => g.id === 'goa') ?? { saved: 31000, target: 50000 };
  const goaPctNow = Math.round((goaGoal.saved / goaGoal.target) * 100);
  const goaPctAfter = Math.min(100, Math.round(((goaGoal.saved + (savedToday || 300)) / goaGoal.target) * 100));

  const isSunset = mode === '5pm';
  const isNight = mode === '8pm';
  const isEvening = isSunset || isNight;

  const timeMeta: Record<
    TimeMode,
    {
      statusTime: string;
      label: string;
      bgStyle: string;
      statusTone: 'dark' | 'light';
      heroKicker: string;
      heroValue: string;
      heroSub: string;
      heroRoute: RouteId;
    }
  > = {
    default: {
      statusTime: '9:41',
      label: 'AVAILABLE BALANCE · ••4821',
      bgStyle: 'linear-gradient(180deg, #9CC2F2 0%, #D4E4F8 28%, #F4F7FC 52%, #F6F7F9 100%)',
      statusTone: 'dark',
      heroKicker: `${USER_PROFILE.dateLabel} · 9:41 AM`,
      heroValue: formatINR(state.availableBalance),
      heroSub: 'Hello, Riya · Aaj ka chai budget set hai',
      heroRoute: 'account-balance',
    },
    '9am': {
      statusTime: '9:00',
      label: 'SAFE TO SPEND TODAY',
      bgStyle: 'linear-gradient(180deg, #F6AC72 0%, #FAD0AA 30%, #FDF3EA 54%, #FAF7F4 100%)',
      statusTone: 'dark',
      heroKicker: `${USER_PROFILE.dateLabel} · 9:00 AM`,
      heroValue: formatINR(dailyLimit),
      heroSub: `Good morning, Riya · ${formatINR(state.availableBalance)} left, 18 days to go`,
      heroRoute: 'home-set-limit',
    },
    '2pm': {
      statusTime: '2:00',
      label: `SPENT SO FAR · ${pctAfternoon}% OF ${formatINR(dailyLimit)}`,
      bgStyle: 'linear-gradient(180deg, #74B5F4 0%, #BBDDFB 30%, #EDF5FD 54%, #F5F8FC 100%)',
      statusTone: 'dark',
      heroKicker: `${USER_PROFILE.dateLabel} · 2:00 PM`,
      heroValue: formatINR(spentAfternoon),
      heroSub: overBudgetAfternoon
        ? `₹${spentAfternoon - dailyLimit} above today’s limit · pause extras`
        : 'Lunch done? 5-day under-budget streak',
      heroRoute: 'insights',
    },
    '5pm': {
      statusTime: '5:00',
      label: 'GOLDEN HOUR · SUNSET 5:30 PM',
      bgStyle:
        'linear-gradient(180deg, #4B2C52 0%, #8C4759 22%, #DA7C52 40%, #F4BC7D 54%, #FBF5EE 68%, #FBF7F4 100%)',
      statusTone: 'light',
      heroKicker: `${USER_PROFILE.dateLabel} · 5:00 PM`,
      heroValue: formatINR(state.roundUpSavedToday ? state.roundUpAmountSaved : savedToday),
      heroSub: state.roundUpSavedToday
        ? `Moved to Goa Trip · now ${goaPctNow}% of goal`
        : `Spent ${formatINR(spentTotal)} · ${savedToday > 0 ? Math.max(4, Math.round((savedToday / dailyLimit) * 100)) + '% under your daily limit' : 'right at today’s cap'}`,
      heroRoute: 'goal-goa',
    },
    '8pm': {
      statusTime: '8:00',
      label: 'SAVED TODAY · NIGHT RECAP',
      bgStyle:
        'linear-gradient(180deg, #1E1838 0%, #14122B 32%, #0C0E1E 68%, #090B17 100%)',
      statusTone: 'light',
      heroKicker: `${USER_PROFILE.dateLabel} · 8:00 PM`,
      heroValue: formatINR(state.roundUpSavedToday ? state.roundUpAmountSaved : savedToday),
      heroSub: state.roundUpSavedToday
        ? `Sweet dreams, Riya · Goa Trip is ${goaPctNow}% funded`
        : `Spent ${formatINR(spentTotal)} · 18% lower than yesterday`,
      heroRoute: 'goal-goa',
    },
  };

  const meta = timeMeta[mode];

  // REAL photo avatars across ALL 5 modes with subtle contextual badges (never replacing faces!)
  const peopleRow: {
    id: string;
    name: string;
    initials: string;
    badge?: string;
    badgeCls?: string;
    route: RouteId;
  }[] = [
    {
      id: 'ananya',
      name: 'Ananya',
      initials: 'AK',
      badge: mode === '2pm' ? 'Paid' : undefined,
      badgeCls: 'bg-[#14805A] text-white',
      route: 'contact-thread-ananya',
    },
    {
      id: 'kabir',
      name: 'Kabir',
      initials: 'KM',
      badge: mode === '2pm' ? (state.splitSent ? 'Sent' : '₹300') : undefined,
      badgeCls: 'bg-[#D97706] text-white',
      route: 'request-kabir',
    },
    {
      id: 'meera',
      name: 'Meera',
      initials: 'MN',
      badge: mode === '2pm' ? (state.splitSent ? 'Sent' : '₹300') : mode === '9am' ? 'Split' : undefined,
      badgeCls: 'bg-[#D97706] text-white',
      route: 'contact-meera',
    },
    {
      id: 'rohan',
      name: 'Rohan',
      initials: 'RM',
      badge: isEvening ? 'Goa' : undefined,
      badgeCls: isNight ? 'bg-[#6EE7B7] text-[#0D1120]' : 'bg-[#C2410C] text-white',
      route: 'contact-rohan',
    },
    {
      id: 'aarav',
      name: 'Aarav',
      initials: 'AA',
      route: 'contact-aarav',
    },
  ];

  const peopleHeading =
    mode === '2pm'
      ? 'LUNCH SPLIT TEAM'
      : isEvening
      ? 'PEOPLE · GOA CIRCLE'
      : mode === '9am'
      ? 'PEOPLE & FREQUENT'
      : 'PEOPLE';

  const peopleRightLabel =
    mode === '2pm'
      ? state.splitSent ? 'Requested ₹600' : 'Pending ₹600'
      : isEvening
      ? `Goa ${goaPctNow}%`
      : '';

  // Contextual Explore order per time of day
  const exploreOrder =
    mode === '9am'
      ? [
          EXPLORE_TILES.metro,
          EXPLORE_TILES.bills,
          EXPLORE_TILES.recharge,
          EXPLORE_TILES.goals,
          EXPLORE_TILES.gold,
          EXPLORE_TILES.silver,
          EXPLORE_TILES.mf,
          EXPLORE_TILES.wealth,
          EXPLORE_TILES.flights,
          EXPLORE_TILES.trains,
          EXPLORE_TILES.tickets,
          EXPLORE_TILES.history,
        ]
      : mode === '2pm'
      ? [
          EXPLORE_TILES.rewards,
          EXPLORE_TILES.history,
          EXPLORE_TILES.metro,
          EXPLORE_TILES.bills,
          EXPLORE_TILES.recharge,
          EXPLORE_TILES.tickets,
          EXPLORE_TILES.goals,
          EXPLORE_TILES.gold,
          EXPLORE_TILES.silver,
          EXPLORE_TILES.mf,
          EXPLORE_TILES.wealth,
          EXPLORE_TILES.flights,
        ]
      : isEvening
      ? [
          EXPLORE_TILES.goals,
          EXPLORE_TILES.gold,
          EXPLORE_TILES.silver,
          EXPLORE_TILES.mf,
          EXPLORE_TILES.wealth,
          EXPLORE_TILES.history,
          EXPLORE_TILES.rewards,
          EXPLORE_TILES.tickets,
          EXPLORE_TILES.recharge,
          EXPLORE_TILES.bills,
          EXPLORE_TILES.metro,
          EXPLORE_TILES.flights,
        ]
      : [
          EXPLORE_TILES.gold,
          EXPLORE_TILES.silver,
          EXPLORE_TILES.mf,
          EXPLORE_TILES.wealth,
          EXPLORE_TILES.recharge,
          EXPLORE_TILES.bills,
          EXPLORE_TILES.metro,
          EXPLORE_TILES.flights,
          EXPLORE_TILES.trains,
          EXPLORE_TILES.tickets,
          EXPLORE_TILES.goals,
          EXPLORE_TILES.history,
        ];

  const triggerRoundUp = () => {
    const amt = savedToday > 0 ? savedToday : 300;
    saveRoundUpToGoa(amt);
    showToast(`+${formatINR(amt)} swept to Goa Trip (${goaPctAfter}%)`);
    if (!previewMode) navigate('roundup-saved');
    else openInPrototype('roundup-saved', mode);
  };

  const paceBars = [
    { label: '9a', amt: 60, h: 26, note: 'Metro pass · ₹60' },
    { label: '10a', amt: 120, h: 40, note: 'Blue Tokai · ₹120' },
    { label: '11a', amt: 40, h: 18, note: 'Snacks · ₹40' },
    { label: '12p', amt: 80, h: 32, note: 'Uber Auto · ₹80' },
    { label: '1p', amt: 160, h: 56, note: 'Chaayos share · ₹160' },
    { label: 'Now', amt: 160, h: Math.min(76, Math.max(28, Math.round(pctAfternoon * 0.9))), note: 'Total today · ₹620' },
  ];

  const switchPillModes: { id: TimeMode; label: string }[] = [
    { id: '9am', label: '9 AM' },
    { id: '2pm', label: '2 PM' },
    { id: '5pm', label: '5 PM' },
    { id: '8pm', label: '8 PM' },
  ];

  return (
    <div
      className="w-full h-full flex flex-col relative overflow-hidden transition-all duration-500"
      style={{ background: meta.bgStyle }}
    >
      {/* Consistent 44px Status Bar */}
      <StatusBar time={meta.statusTime} tone={meta.statusTone} />

      {/* Header with 1-tap Day-to-Night Pill Switcher (≥44px targets!) */}
      <div className="px-3.5 pt-0.5 pb-1.5 flex items-center justify-between gap-2 shrink-0 z-10">
        <div
          className={`p-0.5 rounded-full flex items-center backdrop-blur-md border ${
            isEvening
              ? 'bg-white/10 border-white/15'
              : 'bg-white/75 border-white/85 shadow-xs'
          }`}
          role="tablist"
          aria-label="Time of day"
        >
          {switchPillModes.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  if (previewMode) openInPrototype(`home-${m.id}` as RouteId, m.id);
                  else setTimeMode(m.id, true);
                }}
                className={`min-h-[44px] px-2.5 rounded-full text-[10.5px] font-bold transition-all whitespace-nowrap ${
                  active
                    ? isNight || isSunset
                      ? 'bg-white text-[#0D1120] shadow-sm'
                      : 'bg-[#0D1120] text-white shadow-sm'
                    : isEvening
                    ? 'text-white/75 hover:text-white'
                    : 'text-[#334155] hover:text-[#0D1120]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setBellRead(true);
              go('updates');
            }}
            aria-label="Notifications"
            className={`w-[44px] h-[44px] rounded-full flex items-center justify-center relative backdrop-blur-md transition-transform active:scale-95 ${
              isEvening
                ? 'bg-white/12 border border-white/20 text-white'
                : 'bg-white/80 border border-white/90 text-[#0D1120] shadow-xs'
            }`}
          >
            <Bell className="w-[18px] h-[18px]" strokeWidth={2.1} />
            {!bellRead && (
              <span className="w-2 h-2 rounded-full bg-[#E11D48] ring-2 ring-white absolute top-2.5 right-2.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => go('profile')}
            aria-label="Profile"
            className="w-[44px] h-[44px] rounded-full flex items-center justify-center transition-transform active:scale-95"
          >
            <Avatar initials="RS" size={40} ring />
          </button>
        </div>
      </div>

      {/* Scrollable dashboard body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-6">
        {/* Full 5-stage Day-to-Night Arc */}
        <DayArc mode={mode} />

        {/* Tappable Hero Number */}
        <button
          type="button"
          onClick={() => go(meta.heroRoute)}
          className="w-full text-center relative z-10 pb-4 pt-1 block active:opacity-85 transition-opacity"
        >
          <p
            className={`text-[10.5px] font-bold tracking-[0.09em] uppercase ${
              isEvening ? 'text-white/82' : 'text-[#0D1120]/65'
            }`}
          >
            {meta.heroKicker}
          </p>
          <p
            className={`text-[10px] font-bold tracking-[0.07em] uppercase mt-0.5 ${
              isNight ? 'text-white/60' : isSunset ? 'text-[#FFE6C2]' : 'text-[#0D1120]/55'
            }`}
          >
            {meta.label}
          </p>
          <motion.div
            key={`${mode}-${meta.heroValue}`}
            initial={{ opacity: 0.65, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className={`text-[42px] font-extrabold tracking-[-0.03em] leading-[1.08] mt-1 tabular-nums ${
              isEvening ? 'text-white drop-shadow-[0_2px_12px_rgba(10,12,28,0.4)]' : 'text-[#0D1120]'
            }`}
          >
            <span className="text-[22px] font-extrabold align-top inline-block mt-[7px] mr-0.5 opacity-90">
              ₹
            </span>
            {meta.heroValue.replace('₹', '')}
          </motion.div>
          <p
            className={`text-[12px] font-medium mt-1.5 ${
              isEvening ? 'text-white/80' : 'text-[#0D1120]/70'
            }`}
          >
            {meta.heroSub}
          </p>
        </button>

        {/* Contextual Hero Card */}
        {mode === 'default' && (
          <div className="glass-card-light rounded-[24px] p-4 mb-3.5">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-[14px] font-bold text-[#0D1120]">Coming up</h2>
              <button
                type="button"
                onClick={() => go('bills-hub')}
                className="min-h-[44px] px-2 -mr-2 text-[12px] font-semibold text-[#525A6C] hover:text-[#0D1120] flex items-center"
              >
                All bills
              </button>
            </div>
            <div className="divide-y divide-[#0D1120]/6">
              {[
                { badge: 'DLF', bg: '#E8EDF5', fg: '#0D1120', name: 'DLF Rent · AutoPay', due: 'Tomorrow', amt: '₹18,000', route: 'upi-autopay' as RouteId },
                { badge: '⚡', bg: '#1D4ED8', fg: '#FFFFFF', name: 'DHBVN Electricity', due: 'In 2 days', amt: '₹1,840', route: 'bill-electricity' as RouteId },
                { badge: 'Jio', bg: '#DC2626', fg: '#FFFFFF', name: 'Jio Postpaid · AutoPay', due: 'In 6 days', amt: '₹399', route: 'mobile-recharge' as RouteId },
              ].map((b) => (
                <button
                  key={b.name}
                  type="button"
                  onClick={() => go(b.route)}
                  className="w-full min-h-[48px] py-2 flex items-center gap-2.5 text-left active:opacity-75"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[9.5px] font-extrabold shrink-0"
                    style={{ background: b.bg, color: b.fg }}
                  >
                    {b.badge}
                  </div>
                  <span className="text-[12.5px] font-semibold text-[#0D1120] leading-snug flex-1 min-w-0">
                    {b.name}
                  </span>
                  <span className="text-[10.5px] font-medium text-[#646D80] shrink-0 whitespace-nowrap">
                    {b.due}
                  </span>
                  <span className="text-[12.5px] font-bold text-[#0D1120] tabular-nums shrink-0 whitespace-nowrap">
                    {b.amt}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {mode === '9am' && (
          <div className="glass-card-light rounded-[24px] p-4 mb-3.5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div>
                <h2 className="text-[14.5px] font-extrabold text-[#0D1120]">Today’s plan</h2>
                <p className="text-[11px] text-[#646D80] font-medium">
                  Safe cap {formatINR(dailyLimit)} · ₹{state.rentReserved.toLocaleString('en-IN')} rent protected
                </p>
              </div>
              <button
                type="button"
                onClick={() => go('home-set-limit')}
                className="min-h-[44px] px-4 rounded-full bg-[#0D1120] text-white text-[12px] font-bold shrink-0 shadow-sm active:scale-95 transition-transform"
              >
                Adjust cap
              </button>
            </div>
            <div className="divide-y divide-[#0D1120]/6">
              {[
                { id: 'metro', label: 'Metro auto-pass', right: '₹120' },
                { id: 'rent', label: 'Keep ₹18,000 ready for rent', right: 'Tomorrow' },
                { id: 'goa', label: `Sweep ${formatINR(savedToday || 300)} to Goa Trip`, right: `${goaPctNow}%` },
              ].map((t) => {
                const done = state.morningTasksDone.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      if (t.id === 'goa') go('goal-goa');
                      else {
                        toggleMorningTask(t.id);
                        showToast(done ? `Unchecked: ${t.label}` : `Completed: ${t.label}`);
                      }
                    }}
                    className="w-full min-h-[46px] flex items-center gap-3 text-left active:opacity-75"
                  >
                    <div
                      className={`w-[22px] h-[22px] rounded-full flex items-center justify-center border-2 shrink-0 transition-colors ${
                        done
                          ? 'bg-[#0D1120] border-[#0D1120] text-white'
                          : 'border-[#CBD5E1] bg-white'
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </div>
                    <span
                      className={`text-[13px] font-semibold flex-1 truncate ${
                        done ? 'text-[#646D80] line-through' : 'text-[#334155]'
                      }`}
                    >
                      {t.label}
                    </span>
                    <span className="text-[12px] font-semibold text-[#646D80] tabular-nums shrink-0">
                      {t.right}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {mode === '2pm' && (
          <div className="glass-card-light rounded-[24px] p-4 mb-3.5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h2 className="text-[14.5px] font-extrabold text-[#0D1120]">Spend pace</h2>
                <p className="text-[11px] font-medium text-[#646D80]">
                  {selectedHour
                    ? paceBars.find((b) => b.label === selectedHour)?.note
                    : `${pctAfternoon}% of ${formatINR(dailyLimit)} daily cap`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => go('split-bill')}
                className="min-h-[44px] px-3.5 rounded-full bg-[#0D1120] text-white text-[11.5px] font-bold shrink-0 shadow-sm active:scale-95 transition-transform"
              >
                Split Chaayos ₹1,200
              </button>
            </div>

            {/* Interactive Hourly Pace Bars */}
            <div className="relative h-[88px] flex items-end justify-between gap-2 px-1 pb-2 border-b border-[#0D1120]/8">
              <div className="pointer-events-none absolute left-1 right-1 top-[26px] border-t border-dashed border-[#0D1120]/16" />
              {paceBars.map((b) => {
                const isActive = selectedHour ? selectedHour === b.label : b.label === 'Now';
                return (
                  <button
                    key={b.label}
                    type="button"
                    onClick={() => setSelectedHour((prev) => (prev === b.label ? null : b.label))}
                    className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end active:scale-95 transition-transform"
                  >
                    <div className="w-full h-[58px] flex items-end justify-center">
                      <div
                        className={`w-[10px] rounded-full transition-all duration-300 ${
                          isActive
                            ? overBudgetAfternoon && b.label === 'Now'
                              ? 'bg-[#D13A3A]'
                              : 'bg-[#0D1120]'
                            : 'bg-[#CBD5E1] hover:bg-[#94A3B8]'
                        }`}
                        style={{ height: `${b.h}%` }}
                      />
                    </div>
                    <span
                      className={`text-[10.5px] font-semibold tabular-nums ${
                        isActive ? 'text-[#0D1120] font-bold' : 'text-[#646D80]'
                      }`}
                    >
                      {b.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live ticking cashback timer */}
            <button
              type="button"
              onClick={() => go('scratch-win')}
              className="w-full min-h-[44px] pt-2 flex items-center justify-between text-left active:opacity-75"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-[#0369A1] shrink-0" />
                <span className="text-[12px] font-semibold text-[#334155] truncate">
                  ₹25 cashback at CyberHub
                </span>
              </div>
              <span className="text-[11px] font-bold tabular-nums bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-lg text-[#0D1120] shrink-0">
                {formatCountdown(secsLeft)}
              </span>
            </button>
          </div>
        )}

        {(mode === '5pm' || mode === '8pm') && (
          <div
            className={`rounded-[24px] p-4 mb-3.5 ${
              isNight
                ? 'bg-white/[0.06] border border-white/12 backdrop-blur-xl text-white'
                : 'glass-card-sunset text-[#0D1120]'
            }`}
          >
            <button
              type="button"
              onClick={() => go('insights')}
              className="w-full text-left active:opacity-80"
            >
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <h2 className={`text-[14.5px] font-extrabold ${isNight ? 'text-white' : 'text-[#0D1120]'}`}>
                    Where it went
                  </h2>
                  <p className={`text-[11px] font-medium ${isNight ? 'text-white/60' : 'text-[#7C5340]'}`}>
                    {isNight ? 'Night summary' : 'Golden-hour recap'} · vs {formatINR(dailyLimit)} cap
                  </p>
                </div>
                <span className={`text-[12.5px] font-extrabold tabular-nums ${isNight ? 'text-white' : 'text-[#0D1120]'}`}>
                  {formatINR(spentTotal)} today
                </span>
              </div>

              {/* Segmented breakdown bar */}
              <div
                className={`w-full h-[9px] rounded-full overflow-hidden flex mb-2 ${
                  isNight ? 'bg-white/12' : 'bg-[#F0E3D6]'
                }`}
              >
                <div className={isNight ? 'h-full bg-white' : 'h-full bg-[#C2410C]'} style={{ width: '38%' }} />
                <div className={isNight ? 'h-full bg-white/55' : 'h-full bg-[#F59E0B]'} style={{ width: '26%' }} />
                <div className={isNight ? 'h-full bg-white/25' : 'h-full bg-[#4E3156]'} style={{ width: '36%' }} />
              </div>
              <div
                className={`flex items-center justify-between text-[11px] font-semibold mb-3.5 ${
                  isNight ? 'text-white/75' : 'text-[#4A3B36]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${isNight ? 'bg-white' : 'bg-[#C2410C]'}`} /> Food 38%
                </span>
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${isNight ? 'bg-white/55' : 'bg-[#F59E0B]'}`} /> Commute 26%
                </span>
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${isNight ? 'bg-white/25' : 'bg-[#4E3156]'}`} /> Groceries 36%
                </span>
              </div>
            </button>

            {/* Interactive One-Swipe / Tap Round-Up Control */}
            {state.roundUpSavedToday ? (
              <button
                type="button"
                onClick={() => go('goal-goa')}
                className={`w-full h-[50px] rounded-full px-4 flex items-center justify-between ${
                  isNight
                    ? 'bg-[#14805A]/25 border border-[#6EE7B7]/35 text-[#6EE7B7]'
                    : 'bg-[#E7F6EF] border border-[#14805A]/25 text-[#14805A]'
                }`}
              >
                <span className="flex items-center gap-2 text-[12.5px] font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  Saved {formatINR(state.roundUpAmountSaved)} to Goa Trip
                </span>
                <span className="text-[12px] font-extrabold">{goaPctNow}% →</span>
              </button>
            ) : (
              <div
                className={`relative w-full h-[50px] rounded-full p-1 flex items-center overflow-hidden border ${
                  isNight
                    ? 'bg-white/[0.08] border-white/15'
                    : 'bg-[#F4E7DA] border-[#E5CEB8]'
                }`}
              >
                <div
                  className={`absolute inset-y-0 left-0 rounded-full pointer-events-none transition-all ${
                    isNight ? 'bg-white/15' : 'bg-gradient-to-r from-[#C2410C]/15 to-[#F59E0B]/25'
                  }`}
                  style={{ width: `${Math.max(15, swipeProgress)}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={swipeProgress}
                  aria-label="Slide to round up savings to Goa Trip goal"
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setSwipeProgress(v);
                    if (v >= 82) triggerRoundUp();
                  }}
                  onMouseUp={() => {
                    if (swipeProgress < 82) setSwipeProgress(0);
                  }}
                  onTouchEnd={() => {
                    if (swipeProgress < 82) setSwipeProgress(0);
                  }}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                />
                <div
                  className={`w-[42px] h-[42px] rounded-full flex items-center justify-center shrink-0 shadow-md z-10 transition-transform pointer-events-none ${
                    isNight ? 'bg-white text-[#0D1120]' : 'bg-[#0D1120] text-white'
                  }`}
                  style={{ transform: `translateX(${(swipeProgress / 100) * 18}px)` }}
                >
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </div>
                <button
                  type="button"
                  onClick={triggerRoundUp}
                  className={`flex-1 text-center text-[11.5px] font-bold pr-2 truncate z-10 ${
                    isNight ? 'text-white/90' : 'text-[#3D281E]'
                  }`}
                >
                  Slide to save {formatINR(savedToday || 300)} → Goa ({goaPctNow}%→{goaPctAfter}%)
                </button>
              </div>
            )}
          </div>
        )}

        {/* Anchored Core Action Row — Exact Figma 4th-panel inverted white Scan & Pay at Night! */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <button
            type="button"
            onClick={() => go('scan-qr')}
            className={`rounded-[24px] p-4 flex flex-col justify-between min-h-[108px] text-left transition-transform active:scale-[0.98] ${
              isNight
                ? 'bg-[#ECEEF4] text-[#0D1120] shadow-xl'
                : 'bg-[#0D1120] text-white shadow-[0_10px_24px_-10px_rgba(13,17,32,0.45)]'
            }`}
          >
            <div className="w-full flex items-start justify-between">
              <QrCode className="w-6 h-6" strokeWidth={2} />
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isNight ? 'bg-[#0D1120]/10 text-[#0D1120]' : 'bg-white/14 text-white'
                }`}
              >
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
              </span>
            </div>
            <div>
              <div className="text-[14.5px] font-extrabold leading-tight">Scan & Pay</div>
              <div className={`text-[10.5px] font-medium mt-0.5 ${isNight ? 'text-[#525A6C]' : 'text-white/70'}`}>
                Any UPI QR, 2 taps
              </div>
            </div>
          </button>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => go('contacts-list')}
              className={`flex-1 min-h-[50px] rounded-full px-4 flex items-center gap-2.5 active:scale-[0.98] transition-transform border ${
                isNight
                  ? 'bg-white/[0.08] border-white/12 text-white backdrop-blur-md'
                  : 'bg-white border-[#E6EAF0] text-[#0D1120] shadow-[0_2px_8px_-2px_rgba(13,17,32,0.05)]'
              }`}
            >
              <UserRound className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              <span className="text-[13px] font-bold truncate">To Contact</span>
            </button>
            <button
              type="button"
              onClick={() => go('bank-transfer')}
              className={`flex-1 min-h-[50px] rounded-full px-4 flex items-center gap-2.5 active:scale-[0.98] transition-transform border ${
                isNight
                  ? 'bg-white/[0.08] border-white/12 text-white backdrop-blur-md'
                  : 'bg-white border-[#E6EAF0] text-[#0D1120] shadow-[0_2px_8px_-2px_rgba(13,17,32,0.05)]'
              }`}
            >
              <Landmark className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              <span className="text-[13px] font-bold truncate">Bank / UPI</span>
            </button>
          </div>
        </div>

        {/* PEOPLE — REAL photo avatars across ALL 5 modes! */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span
              className={`text-[10.5px] font-extrabold tracking-[0.08em] uppercase ${
                isNight ? 'text-white/55' : 'text-[#646D80]'
              }`}
            >
              {peopleHeading}
            </span>
            {peopleRightLabel && (
              <span
                className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full ${
                  mode === '2pm'
                    ? 'bg-[#FEF3C7] text-[#92400E]'
                    : isNight
                    ? 'bg-white/12 text-[#6EE7B7]'
                    : 'bg-[#FDE6CE] text-[#9A3412]'
                }`}
              >
                {peopleRightLabel}
              </span>
            )}
          </div>
          <div className="grid grid-cols-6 gap-1">
            {peopleRow.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => go(p.route)}
                className="flex flex-col items-center gap-1 min-h-[64px] active:scale-95 transition-transform relative"
              >
                <div className="relative">
                  <Avatar initials={p.initials} size={42} ring={!isNight} />
                  {p.badge && (
                    <span
                      className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-[8px] font-bold px-1.5 py-[1px] rounded-full whitespace-nowrap shadow-sm z-10 leading-tight ${p.badgeCls}`}
                    >
                      {p.badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[10.5px] font-semibold mt-2 truncate max-w-[54px] leading-none ${
                    isNight ? 'text-white/85' : 'text-[#0D1120]'
                  }`}
                >
                  {p.name}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => go('contacts-list')}
              className="flex flex-col items-center gap-1 min-h-[64px] active:scale-95 transition-transform"
            >
              <div
                className={`w-[42px] h-[42px] rounded-full flex items-center justify-center shadow-xs border ${
                  isNight
                    ? 'bg-white/[0.08] border-white/15 text-white'
                    : 'bg-white border-[#E2E8F0] text-[#0D1120]'
                }`}
              >
                <MoreHorizontal className="w-4 h-4" />
              </div>
              <span
                className={`text-[10.5px] font-semibold mt-2 leading-none ${
                  isNight ? 'text-white/65' : 'text-[#646D80]'
                }`}
              >
                More
              </span>
            </button>
          </div>
        </div>

        {/* EXPLORE & SERVICES — All 12 tiles wired & dark glass at 8 PM Night */}
        <div className="mb-3">
          <div className="flex items-center justify-between -mb-0.5">
            <span
              className={`text-[10.5px] font-extrabold tracking-[0.08em] uppercase ${
                isNight ? 'text-white/55' : 'text-[#646D80]'
              }`}
            >
              {mode === '9am'
                ? 'MORNING ESSENTIALS'
                : mode === '2pm'
                ? 'PERKS & QUICK ACTIONS'
                : isEvening
                ? 'SAVE & GROW TONIGHT'
                : 'EXPLORE & SERVICES'}
            </span>
            <button
              type="button"
              onClick={() => go('rewards')}
              className={`min-h-[44px] px-2 -mr-2 flex items-center gap-0.5 text-[11.5px] font-bold ${
                isNight ? 'text-white/85' : 'text-[#0D1120]'
              }`}
            >
              Rewards <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {exploreOrder.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => go(tile.route)}
                className={`min-h-[68px] rounded-[16px] px-1.5 py-2.5 flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-transform border ${
                  isNight
                    ? 'bg-white/[0.06] border-white/10 text-white hover:bg-white/[0.11]'
                    : 'bg-white border-[#ECEFF4] text-[#0D1120] shadow-[0_2px_6px_-2px_rgba(13,17,32,0.04)]'
                }`}
              >
                <span>{TILE_ICON[tile.id]}</span>
                <span className="text-[10.5px] font-semibold leading-tight text-center truncate w-full">
                  {tile.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center pt-1 pb-2">
          <button
            type="button"
            onClick={() => go('home-why-insight')}
            className={`min-h-[44px] px-4 rounded-full text-[11.5px] font-semibold flex items-center gap-1.5 ${
              isNight ? 'text-white/60 hover:text-white' : 'text-[#525A6C] hover:text-[#0D1120]'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            Why am I seeing these insights?
          </button>
        </div>
      </div>

      {/* Bottom Floating Pill Nav (switches to dark variant at 8 PM Night!) */}
      <BottomNav active="home" variant={isNight ? 'dark' : 'light'} onNavigate={go} />
    </div>
  );
};

/* ===========================
   Set Today's Limit (9 AM Flow)
   =========================== */
export const SetLimitScreen: React.FC = () => {
  const { state, setDailyLimit, navigate } = useApp();
  const [cap, setCap] = useState(state.dailyLimit);

  const food = Math.round(cap * 0.4);
  const commute = Math.round(cap * 0.24);
  const groceries = cap - food - commute;

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Set Today’s Limit"
        subtitle="Smart daily safe-to-spend cap · syncs all day"
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4 space-y-4">
        <div className="bg-white rounded-[24px] p-5 border border-[#ECEFF4] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase">
              DAILY CAP
            </span>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#E7F6EF] text-[#14805A]">
              Recommended
            </span>
          </div>
          <div className="text-[38px] font-extrabold tracking-tight text-[#0D1120] tabular-nums">
            {formatINR(cap)}
          </div>
          <p className="text-[12px] text-[#646D80] mt-1">
            Based on {formatINR(state.availableBalance)} balance & {formatINR(state.rentReserved)} rent due tomorrow
          </p>

          <div className="mt-5 mb-3">
            <input
              type="range"
              min={500}
              max={3000}
              step={20}
              value={cap}
              onChange={(e) => setCap(Number(e.target.value))}
              aria-label="Daily spend limit slider"
              className="w-full accent-[#0D1120] h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-[#646D80] mt-1.5 tabular-nums">
              <span>₹500</span>
              <span>₹1,500</span>
              <span>₹3,000</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 pt-1">
            {[500, 1240, 1500, 2000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setCap(v)}
                className={`min-h-[44px] rounded-full text-[12px] font-bold tabular-nums transition-colors ${
                  cap === v
                    ? 'bg-[#0D1120] text-white'
                    : 'bg-[#F3F5F8] text-[#334155] border border-[#E5E9F0]'
                }`}
              >
                {formatINR(v)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[15px] font-extrabold text-[#0D1120] mb-2.5 px-1">Suggested split</h3>
          <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] shadow-xs">
            {[
              { icon: <Utensils className="w-4 h-4" />, name: 'Food & Coffee', desc: 'Chaayos, lunch & snacks', amt: food },
              { icon: <Car className="w-4 h-4" />, name: 'Commute & Metro', desc: 'CyberHub cabs & metro', amt: commute },
              { icon: <ShoppingBag className="w-4 h-4" />, name: 'Groceries & Misc', desc: 'Blinkit & daily essentials', amt: groceries },
            ].map((row) => (
              <div key={row.name} className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F4F6FA] flex items-center justify-center text-[#0D1120] shrink-0">
                  {row.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-bold text-[#0D1120]">{row.name}</div>
                  <div className="text-[11.5px] text-[#646D80]">{row.desc}</div>
                </div>
                <span className="text-[14px] font-extrabold text-[#0D1120] tabular-nums">{formatINR(row.amt)}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setDailyLimit(cap);
            navigate('home-limit-saved');
          }}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold shadow-md active:scale-[0.99] transition-transform"
        >
          Save Daily Limit ({formatINR(cap)})
        </button>
      </div>
      <BottomNav active="home" />
    </div>
  );
};

/* ===========================
   Daily Limit Saved
   =========================== */
export const LimitSavedScreen: React.FC = () => {
  const { state, setTimeMode, navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Daily limit saved" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          CHECK-IN UPDATED
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] leading-tight mt-1.5">
          Daily spending limit saved
        </h2>
        <p className="text-[13px] text-[#646D80] mt-2 leading-relaxed">
          Your cap now persists across your 9 AM Plan, 2 PM Pulse, 5 PM Sunset and 8 PM Night Recap.
        </p>

        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">
            {formatINR(state.dailyLimit)}
          </div>
          <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#F0F2F6] text-[13px]">
            <span className="text-[#646D80] font-medium">Period</span>
            <span className="font-bold text-[#0D1120]">Today · Synced 9a / 2p / 5p / 8p</span>
          </div>
        </div>

        <div className="mt-4 bg-[#E7F6EF] border border-[#14805A]/20 rounded-[18px] p-3.5 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#14805A] shrink-0 mt-0.5" />
          <p className="text-[12px] text-[#14532D] font-medium leading-snug">
            Tap <strong>2 PM</strong>, <strong>5 PM</strong>, or <strong>8 PM</strong> at the top of Home to verify continuity live!
          </p>
        </div>

        <div className="mt-auto space-y-2.5 pb-2">
          <button
            type="button"
            onClick={() => setTimeMode('9am', true)}
            className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold active:scale-[0.99]"
          >
            Back to 9 AM check-in
          </button>
          <button
            type="button"
            onClick={() => navigate('home-2pm')}
            className="w-full min-h-[48px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13px] font-bold active:scale-[0.99]"
          >
            Preview impact at 2 PM →
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   Why this insight?
   =========================== */
export const WhyInsightScreen: React.FC = () => {
  const { navigate, state } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Why this insight?" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          SPENDING ANALYTICS
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] leading-tight mt-1.5">
          About this recommendation
        </h2>
        <p className="text-[13px] text-[#646D80] mt-2 leading-relaxed">
          Your recent payment activity, upcoming bills, and savings goals inform these personalized suggestions.
        </p>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] shadow-xs mt-5 space-y-3">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#646D80] font-medium">Suggestion</span>
            <span className="font-bold text-[#0D1120]">Save towards Goa Trip</span>
          </div>
          <div className="flex items-center justify-between text-[13px] pt-3 border-t border-[#F0F2F6]">
            <span className="text-[#646D80] font-medium">Daily safe cap</span>
            <span className="font-bold text-[#0D1120] tabular-nums">{formatINR(state.dailyLimit)}</span>
          </div>
          <div className="flex items-center justify-between text-[13px] pt-3 border-t border-[#F0F2F6]">
            <span className="text-[#646D80] font-medium">Protected rent bill</span>
            <span className="font-bold text-[#0D1120] tabular-nums">₹18,000 (due tomorrow)</span>
          </div>
          <div className="flex items-center justify-between text-[13px] pt-3 border-t border-[#F0F2F6]">
            <span className="text-[#646D80] font-medium">Goal pace impact</span>
            <span className="font-bold text-[#14805A]">4 days earlier to Feb ’27</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('insights')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold active:scale-[0.99]"
        >
          Back to Insights
        </button>
      </div>
      <BottomNav />
    </div>
  );
};
