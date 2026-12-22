import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AutoPayMandate,
  GoalItem,
  RouteId,
  SupportTicket,
  TimeMode,
  Transaction,
  ViewMode,
} from '../types';
import {
  INITIAL_GOALS,
  INITIAL_MANDATES,
  INITIAL_TICKETS,
  INITIAL_TRANSACTIONS,
} from '../data/mockData';

export type NavTransition = 'push' | 'pop' | 'fade';

interface AppState {
  dailyLimit: number;
  spentAfternoon: number;
  spentTotalToday: number;
  availableBalance: number;
  rentReserved: number;
  morningTasksDone: string[];
  roundUpSavedToday: boolean;
  roundUpAmountSaved: number;

  upiLiteBalance: number;
  lastUpiLiteTopUp: number;
  cardFrozen: boolean;
  cardInternational: boolean;
  cardDailyLimit: number;
  cardMaskedRevealed: boolean;
  linkedHdfc: boolean;

  piggyBankBalance: number;
  lastPiggyTopUp: number;
  goldGrams: number;
  silverGrams: number;
  goals: GoalItem[];

  dailyCheckinsEnabled: boolean;
  biometricEnabled: boolean;
  rewardsEarned: number;
  rewardsThisMonth: number;
  scratchRevealed: boolean;
  insightTipDismissed: boolean;
  hdfcBalanceChecked: boolean;
  metroQty: number;
  bookedTravel: { id: string; title: string; subtitle: string; status: string; route: RouteId }[];
  electricityPaid: boolean;
  splitSent: boolean;
  lastRechargePlan: { price: number; data: string; perk: string };
  lastGoldOrder: { weight: number; total: number; metal: 'gold' | 'silver' };
  lastFlight: { code: string; depart: string; arrive: string; price: number };
  lastTrain: { name: string; num: string; cls: string; price: number; depart: string; arrive: string; date?: string; passengers?: number; routeLabel?: string };
  lastPayAmount: number;
  lastScannedMerchant: { name: string; upiId: string; initials: string };
  lastGoalCreated: { name: string; target: number; date: string };
  lastMfOrder: { name: string; amount: number; mode: 'sip' | 'onetime' };
  lastFdOrder: { amount: number; tenure: number; rate: string; maturity: number };

  mandates: AutoPayMandate[];
  transactions: Transaction[];
  tickets: SupportTicket[];
}

const DEFAULT_STATE: AppState = {
  dailyLimit: 1240,
  spentAfternoon: 620,
  spentTotalToday: 940,
  availableBalance: 37200,
  rentReserved: 18000,
  morningTasksDone: ['metro'],
  roundUpSavedToday: false,
  roundUpAmountSaved: 0,

  upiLiteBalance: 1250,
  lastUpiLiteTopUp: 500,
  cardFrozen: false,
  cardInternational: true,
  cardDailyLimit: 50000,
  cardMaskedRevealed: false,
  linkedHdfc: true,

  piggyBankBalance: 6420,
  lastPiggyTopUp: 250,
  goldGrams: 3.25,
  silverGrams: 45.0,
  goals: INITIAL_GOALS,

  dailyCheckinsEnabled: true,
  biometricEnabled: true,
  rewardsEarned: 1480,
  rewardsThisMonth: 180,
  scratchRevealed: false,
  insightTipDismissed: false,
  hdfcBalanceChecked: false,
  metroQty: 1,
  bookedTravel: [
    { id: 'ind-6e214', title: 'DEL → BOM · IndiGo 6E-214', subtitle: '24 Dec · 07:15 AM · 14A', status: 'Confirmed', route: 'flights' },
    { id: 'pvr-imax', title: 'PVR IMAX Ambience Mall', subtitle: 'Tonight · 08:30 PM · 2 Seats', status: 'M-Ticket', route: 'movie-ticket' },
  ],
  electricityPaid: false,
  splitSent: false,
  lastRechargePlan: { price: 299, data: '2 GB/day · 28 Days', perk: 'Unlimited 5G + 100 SMS/day' },
  lastGoldOrder: { weight: 1, total: 8333, metal: 'gold' },
  lastFlight: { code: 'IndiGo 6E-214', depart: '07:15', arrive: '09:25', price: 4850 },
  lastTrain: { name: 'Mumbai Rajdhani', num: '12952', cls: '3A', price: 2480, depart: '16:55', arrive: '08:35 next day' },
  lastPayAmount: 1200,
  lastScannedMerchant: {
    name: 'Chaayos - CyberHub Gurugram',
    upiId: 'chaayos.cyberhub@okaxis',
    initials: 'CH',
  },
  lastGoalCreated: { name: 'Kashmir Spring Trip', target: 40000, date: 'March 2027' },
  lastMfOrder: { name: 'Parag Parikh Flexi Cap', amount: 2500, mode: 'sip' },
  lastFdOrder: { amount: 25000, tenure: 24, rate: '7.8%', maturity: 29177 },

  mandates: INITIAL_MANDATES,
  transactions: INITIAL_TRANSACTIONS,
  tickets: INITIAL_TICKETS,
};

const STORAGE_KEY = 'onebanc_prototype_state_v1';

const HOME_ROUTES = new Set<RouteId>([
  'home-default',
  'home-9am',
  'home-2pm',
  'home-5pm',
  'home-8pm',
]);

const TAB_ROOT_ROUTES = new Set<RouteId>([
  'insights',
  'cards-balance',
  'profile',
]);

function timeModeForRoute(r: RouteId): TimeMode | null {
  if (r === 'home-default') return 'default';
  if (r === 'home-9am') return '9am';
  if (r === 'home-2pm') return '2pm';
  if (r === 'home-5pm') return '5pm';
  if (r === 'home-8pm') return '8pm';
  return null;
}

interface AppContextValue {
  state: AppState;
  route: RouteId;
  timeMode: TimeMode;
  viewMode: ViewMode;
  navTransition: NavTransition;
  setViewMode: (v: ViewMode) => void;
  setTimeMode: (t: TimeMode, alsoNavigate?: boolean) => void;
  navigate: (r: RouteId) => void;
  replace: (r: RouteId) => void;
  switchTab: (tab: 'home' | 'insights' | 'cards' | 'profile') => void;
  goBack: () => void;
  canGoBack: boolean;
  openInPrototype: (r: RouteId, time?: TimeMode) => void;

  setDailyLimit: (limit: number) => void;
  toggleMorningTask: (id: string) => void;
  saveRoundUpToGoa: (amount: number) => void;
  addToPiggyBank: (amount: number) => void;
  topUpUpiLite: (amount: number) => void;
  toggleCardFrozen: () => void;
  toggleCardInternational: () => void;
  setCardDailyLimit: (limit: number) => void;
  toggleCardMasked: () => void;
  toggleCheckins: () => void;
  toggleBiometric: () => void;
  toggleMandatePause: (id: string) => void;
  revealScratch: () => void;
  dismissInsightTip: () => void;
  checkHdfcBalance: () => void;
  setMetroQty: (q: number) => void;
  completeChaayosPayment: (amt: number) => void;
  retryZomatoPayment: () => void;
  addMandate: (name: string, amount: number, schedule: string) => void;
  payElectricity: () => void;
  sendSplitRequests: () => void;
  setRechargePlan: (plan: { price: number; data: string; perk: string }) => void;
  setLastGoldOrder: (order: { weight: number; total: number; metal: 'gold' | 'silver' }) => void;
  buyDigitalMetal: (metal: 'gold' | 'silver', inrAmount: number) => void;
  sellDigitalMetal: (metal: 'gold' | 'silver', inrAmount: number) => void;
  setLastFlight: (f: { code: string; depart: string; arrive: string; price: number }) => void;
  setLastTrain: (t: { name: string; num: string; cls: string; price: number; depart: string; arrive: string; date?: string; passengers?: number; routeLabel?: string }) => void;
  setLastPayAmount: (amt: number) => void;
  setScannedMerchant: (m: { name: string; upiId: string; initials: string }) => void;
  createGoal: (name: string, target: number, date: string) => void;
  updateGoaSip: (sip: number) => void;
  setLastMfOrder: (o: { name: string; amount: number; mode: 'sip' | 'onetime' }) => void;
  setLastFdOrder: (o: { amount: number; tenure: number; rate: string; maturity: number }) => void;
  addSupportTicket: (category: SupportTicket['category'], note: string) => void;
  resetDemo: (restartToSplash?: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STATE;
  });

  const [viewMode, setViewMode] = useState<ViewMode>('prototype');
  const isReload = (() => {
    try {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      return nav?.type === 'reload';
    } catch {
      return false;
    }
  })();

  const [timeMode, setTimeModeRaw] = useState<TimeMode>(() => {
    if (isReload) return '9am';
    const initial = window.location.hash.replace(/^#\/?/, '') as RouteId;
    return timeModeForRoute(initial) ?? '9am';
  });
  const [history, setHistory] = useState<RouteId[]>(() => {
    if (isReload) return ['onboarding-splash'];
    const initial = window.location.hash.replace(/^#\/?/, '') as RouteId;
    return [initial || 'onboarding-splash'];
  });
  const [navTransition, setNavTransition] = useState<NavTransition>('fade');
  const [toast, setToast] = useState<string | null>(null);
  const skipHashSync = useRef(false);

  const route = history[history.length - 1];
  const timeModeRef = useRef(timeMode);
  timeModeRef.current = timeMode;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  // Sync URL hash with current route for clean browser Back/Forward support
  useEffect(() => {
    if (skipHashSync.current) {
      skipHashSync.current = false;
      return;
    }
    const desired = `#/${route}`;
    if (window.location.hash !== desired) {
      window.history.pushState({ route }, '', desired);
    }
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      const hashRoute = window.location.hash.replace(/^#\/?/, '') as RouteId;
      skipHashSync.current = true;
      setNavTransition('pop');
      setHistory((prev) => {
        if (hashRoute) {
          const idx = prev.lastIndexOf(hashRoute);
          const tm = timeModeForRoute(hashRoute);
          if (tm) setTimeModeRaw(tm);
          if (idx >= 0) return prev.slice(0, idx + 1);
          return [hashRoute];
        }
        return prev.length > 1 ? prev.slice(0, -1) : [`home-${timeModeRef.current}` as RouteId];
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  // Switch between top-level bottom tabs cleanly (NO endless tab back-stack bounce!)
  const switchTab = (tab: 'home' | 'insights' | 'cards' | 'profile') => {
    const homeRoute = `home-${timeModeRef.current}` as RouteId;
    const target: RouteId =
      tab === 'home'
        ? homeRoute
        : tab === 'insights'
        ? 'insights'
        : tab === 'cards'
        ? 'cards-balance'
        : 'profile';

    setNavTransition('fade');
    if (tab === 'home') {
      setHistory([homeRoute]);
    } else {
      // Pressing Back from Insights / Cards / Profile always returns cleanly to Home
      setHistory([homeRoute, target]);
    }
  };

  const navigate = (r: RouteId) => {
    const tm = timeModeForRoute(r);
    if (tm) {
      setTimeModeRaw(tm);
      setNavTransition('fade');
      setHistory([r]);
      return;
    }

    if (TAB_ROOT_ROUTES.has(r)) {
      const homeRoute = `home-${timeModeRef.current}` as RouteId;
      setNavTransition('fade');
      setHistory([homeRoute, r]);
      return;
    }

    // Returning to splash/auth resets onboarding cleanly
    if (r === 'onboarding-splash') {
      setNavTransition('fade');
      setHistory(['onboarding-splash']);
      return;
    }

    setNavTransition('push');
    setHistory((prev) => {
      if (prev[prev.length - 1] === r) return prev;
      return [...prev.slice(-24), r];
    });
  };

  const replace = (r: RouteId) => {
    const tm = timeModeForRoute(r);
    if (tm) setTimeModeRaw(tm);
    setNavTransition('fade');
    setHistory((prev) => {
      if (prev.length <= 1) return [r];
      return [...prev.slice(0, -1), r];
    });
  };

  const goBack = () => {
    setNavTransition('pop');
    setHistory((prev) => {
      const homeRoute = `home-${timeModeRef.current}` as RouteId;
      if (prev.length <= 1) {
        return HOME_ROUTES.has(prev[0]) ? prev : [homeRoute];
      }
      const next = prev.slice(0, -1);
      const top = next[next.length - 1];
      const tm = timeModeForRoute(top);
      if (tm) setTimeModeRaw(tm);
      return next;
    });
  };

  // Switching time of day (9 AM / 2 PM / 5 PM / 8 PM) replaces Home in-place instead of piling history!
  const setTimeMode = (t: TimeMode, alsoNavigate = true) => {
    setTimeModeRaw(t);
    if (alsoNavigate) {
      const target = `home-${t}` as RouteId;
      setNavTransition('fade');
      setHistory([target]);
    }
  };

  const openInPrototype = (r: RouteId, time?: TimeMode) => {
    const tm = time ?? timeModeForRoute(r);
    if (tm) setTimeModeRaw(tm);
    setNavTransition('fade');
    setHistory([r]);
    setViewMode('prototype');
  };

  const actions = useMemo(
    () => ({
      setDailyLimit: (limit: number) => {
        const safeLimit = Math.max(500, Math.min(10000, Math.round(limit)));
        setState((s) => ({ ...s, dailyLimit: safeLimit }));
        showToast(`Daily limit ₹${safeLimit.toLocaleString('en-IN')} synced across 9a, 2p, 5p & 8p`);
      },
      toggleMorningTask: (id: string) =>
        setState((s) => ({
          ...s,
          morningTasksDone: s.morningTasksDone.includes(id)
            ? s.morningTasksDone.filter((x) => x !== id)
            : [...s.morningTasksDone, id],
        })),
      saveRoundUpToGoa: (amount: number) => {
        const amt = Math.max(0, Math.round(amount));
        setState((s) => {
          if (s.roundUpSavedToday || amt <= 0) return s;
          return {
            ...s,
            roundUpSavedToday: true,
            roundUpAmountSaved: amt,
            availableBalance: Math.max(0, s.availableBalance - amt),
            goals: s.goals.map((g) => (g.id === 'goa' ? { ...g, saved: g.saved + amt } : g)),
            transactions: [
              {
                id: `tx-goa-${Date.now()}`,
                merchant: 'Goa Trip Goal · Round-up',
                subtitle: '5:04 PM · Auto-saved surplus',
                time: 'Today, 5:04 PM',
                dateGroup: 'TODAY',
                amount: amt,
                type: 'debit',
                utr: '435619991102',
                category: 'Savings',
                iconBg: '#E7F6EF',
                iconColor: '#14805A',
                iconText: '₹',
                upiTo: 'goa.goal@onebanc',
                note: '5 PM daily surplus round-up',
                detailRoute: 'roundup-saved',
              },
              ...s.transactions,
            ],
          };
        });
      },
      addToPiggyBank: (amount: number) =>
        setState((s) => ({
          ...s,
          piggyBankBalance: s.piggyBankBalance + amount,
          lastPiggyTopUp: amount,
          availableBalance: Math.max(0, s.availableBalance - amount),
        })),
      topUpUpiLite: (amount: number) =>
        setState((s) => ({
          ...s,
          upiLiteBalance: Math.min(2000, s.upiLiteBalance + amount),
          lastUpiLiteTopUp: amount,
          availableBalance: Math.max(0, s.availableBalance - amount),
        })),
      toggleCardFrozen: () =>
        setState((s) => {
          showToast(s.cardFrozen ? 'Card ••9042 unfrozen' : 'Card ••9042 frozen instantly');
          return { ...s, cardFrozen: !s.cardFrozen };
        }),
      toggleCardInternational: () => setState((s) => ({ ...s, cardInternational: !s.cardInternational })),
      setCardDailyLimit: (limit: number) => setState((s) => ({ ...s, cardDailyLimit: limit })),
      toggleCardMasked: () => setState((s) => ({ ...s, cardMaskedRevealed: !s.cardMaskedRevealed })),
      toggleCheckins: () => setState((s) => ({ ...s, dailyCheckinsEnabled: !s.dailyCheckinsEnabled })),
      toggleBiometric: () => setState((s) => ({ ...s, biometricEnabled: !s.biometricEnabled })),
      toggleMandatePause: (id: string) =>
        setState((s) => ({
          ...s,
          mandates: s.mandates.map((m) => (m.id === id ? { ...m, paused: !m.paused } : m)),
        })),
      revealScratch: () =>
        setState((s) => {
          if (s.scratchRevealed) return s;
          return {
            ...s,
            scratchRevealed: true,
            rewardsEarned: s.rewardsEarned + 25,
            rewardsThisMonth: s.rewardsThisMonth + 25,
            availableBalance: s.availableBalance + 25,
          };
        }),
      dismissInsightTip: () => setState((s) => ({ ...s, insightTipDismissed: true })),
      checkHdfcBalance: () => {
        setState((s) => ({ ...s, hdfcBalanceChecked: true }));
        showToast('HDFC ••9104 balance fetched: ₹24,680.00');
      },
      setMetroQty: (q: number) => setState((s) => ({ ...s, metroQty: Math.max(1, Math.min(6, q)) })),
      completeChaayosPayment: (amt: number) =>
        setState((s) => {
          const utr = `4356${Math.floor(10000000 + Math.random() * 89999999)}`;
          const merchant = s.lastScannedMerchant;
          return {
            ...s,
            availableBalance: Math.max(0, s.availableBalance - amt),
            lastPayAmount: amt,
            transactions: [
              {
                id: `tx-qr-${Date.now()}`,
                merchant: merchant.name,
                subtitle: `Just now · UTR ${utr}`,
                time: 'Just now',
                dateGroup: 'TODAY',
                amount: amt,
                type: 'debit',
                utr,
                category: 'UPI Scan & Pay',
                iconBg: '#14805A',
                iconColor: '#FFFFFF',
                iconText: merchant.initials,
                upiTo: merchant.upiId,
                note: 'Scan & Pay UPI',
                detailRoute: 'tx-detail-chaayos',
              },
              ...s.transactions,
            ],
          };
        }),
      retryZomatoPayment: () =>
        setState((s) => ({
          ...s,
          availableBalance: Math.max(0, s.availableBalance - 1450),
          transactions: s.transactions.map((t) =>
            t.id === 'tx-zomato'
              ? { ...t, type: 'debit', subtitle: 'Retried · UTR 435619998812' }
              : t
          ),
        })),
      addMandate: (name: string, amount: number, schedule: string) =>
        setState((s) => ({
          ...s,
          mandates: [
            ...s.mandates,
            {
              id: `m-${Date.now()}`,
              name,
              schedule,
              amount,
              paused: false,
              iconText: name.slice(0, 2).toUpperCase(),
              iconBg: '#EEF2FF',
              iconColor: '#3730A3',
            },
          ],
        })),
      payElectricity: () =>
        setState((s) => ({
          ...s,
          electricityPaid: true,
          availableBalance: Math.max(0, s.availableBalance - 2140),
        })),
      sendSplitRequests: () => setState((s) => ({ ...s, splitSent: true })),
      setRechargePlan: (plan: { price: number; data: string; perk: string }) =>
        setState((s) => ({ ...s, lastRechargePlan: plan })),
      setLastGoldOrder: (order: { weight: number; total: number; metal: 'gold' | 'silver' }) =>
        setState((s) => ({ ...s, lastGoldOrder: order })),
      buyDigitalMetal: (metal: 'gold' | 'silver', inrAmount: number) =>
        setState((s) => {
          const gramsAdded = metal === 'gold' ? inrAmount / 7840 : inrAmount / 96.5;
          const roundedAdded = Number(gramsAdded.toFixed(metal === 'gold' ? 3 : 2));
          return {
            ...s,
            availableBalance: Math.max(0, s.availableBalance - inrAmount),
            goldGrams: metal === 'gold' ? Number((s.goldGrams + gramsAdded).toFixed(3)) : s.goldGrams,
            silverGrams: metal === 'silver' ? Number((s.silverGrams + gramsAdded).toFixed(2)) : s.silverGrams,
            lastGoldOrder: { weight: roundedAdded, total: inrAmount, metal },
          };
        }),
      sellDigitalMetal: (metal: 'gold' | 'silver', inrAmount: number) =>
        setState((s) => {
          const gramsSub = metal === 'gold' ? inrAmount / 7840 : inrAmount / 96.5;
          const roundedSub = Number(gramsSub.toFixed(metal === 'gold' ? 3 : 2));
          return {
            ...s,
            availableBalance: s.availableBalance + inrAmount,
            goldGrams: metal === 'gold' ? Math.max(0, Number((s.goldGrams - gramsSub).toFixed(3))) : s.goldGrams,
            silverGrams: metal === 'silver' ? Math.max(0, Number((s.silverGrams - gramsSub).toFixed(2))) : s.silverGrams,
            lastGoldOrder: { weight: roundedSub, total: inrAmount, metal },
          };
        }),
      setLastFlight: (f: { code: string; depart: string; arrive: string; price: number }) =>
        setState((s) => {
          const utr = `4356${Math.floor(10000000 + Math.random() * 89999999)}`;
          return {
            ...s,
            lastFlight: f,
            availableBalance: Math.max(0, s.availableBalance - f.price),
            transactions: [
              {
                id: `tx-fl-${Date.now()}`,
                merchant: `${f.code} · DEL → BOM`,
                subtitle: `Just now · UTR ${utr}`,
                time: 'Just now',
                dateGroup: 'TODAY',
                amount: f.price,
                type: 'debit',
                utr,
                category: 'Travel',
                iconBg: '#1E3A8A',
                iconColor: '#FFFFFF',
                iconText: 'FL',
                upiTo: 'flights@onebanc',
                note: `Flight booking (${f.depart})`,
                detailRoute: 'tx-detail-chaayos',
              },
              ...s.transactions,
            ],
            bookedTravel: [
              {
                id: `fl-${Date.now()}`,
                title: `DEL → BOM · ${f.code}`,
                subtitle: `24 Dec · ${f.depart} → ${f.arrive}`,
                status: 'Confirmed',
                route: 'flights',
              },
              ...s.bookedTravel.filter((b) => !b.title.startsWith('DEL → BOM')),
            ],
          };
        }),
      setLastTrain: (t: { name: string; num: string; cls: string; price: number; depart: string; arrive: string; date?: string; passengers?: number; routeLabel?: string }) =>
        setState((s) => {
          const utr = `4356${Math.floor(10000000 + Math.random() * 89999999)}`;
          const rLabel = t.routeLabel || 'NDLS → BCT';
          const dateLabel = t.date || '24 Dec';
          const pax = t.passengers || 1;
          return {
            ...s,
            lastTrain: t,
            availableBalance: Math.max(0, s.availableBalance - t.price),
            transactions: [
              {
                id: `tx-tr-${Date.now()}`,
                merchant: `IRCTC · ${t.num} ${t.name}`,
                subtitle: `Just now · UTR ${utr}`,
                time: 'Just now',
                dateGroup: 'TODAY',
                amount: t.price,
                type: 'debit',
                utr,
                category: 'Travel',
                iconBg: '#1E3A8A',
                iconColor: '#FFFFFF',
                iconText: 'TR',
                upiTo: 'irctc.rail@sbi',
                note: `${rLabel} · ${dateLabel} · ${t.cls} · ${pax} pax`,
                detailRoute: 'tx-detail-chaayos',
              },
              ...s.transactions,
            ],
            bookedTravel: [
              {
                id: `tr-${Date.now()}`,
                title: `${rLabel} · ${t.num} ${t.name}`,
                subtitle: `${dateLabel} · ${t.cls} · ${pax} ${pax === 1 ? 'Adult' : 'Adults'} · ${t.depart}`,
                status: 'Confirmed',
                route: 'trains',
              },
              ...s.bookedTravel.filter((b) => !b.title.includes(t.num) && !b.title.startsWith(rLabel)),
            ],
          };
        }),
      setLastPayAmount: (amt: number) => setState((s) => ({ ...s, lastPayAmount: amt })),
      setScannedMerchant: (m: { name: string; upiId: string; initials: string }) =>
        setState((s) => ({ ...s, lastScannedMerchant: m })),
      createGoal: (name: string, target: number, date: string) =>
        setState((s) => ({
          ...s,
          lastGoalCreated: { name, target, date },
          goals: [
            ...s.goals,
            {
              id: `goal-${Date.now()}`,
              name,
              saved: 0,
              target,
              targetDate: date,
              weeklySip: 1000,
              milestoneNote: 'Auto-round-up active',
              accent: '#14805A',
            },
          ],
        })),
      updateGoaSip: (sip: number) =>
        setState((s) => ({
          ...s,
          goals: s.goals.map((g) => (g.id === 'goa' ? { ...g, weeklySip: sip } : g)),
        })),
      setLastMfOrder: (o: { name: string; amount: number; mode: 'sip' | 'onetime' }) =>
        setState((s) => ({ ...s, lastMfOrder: o })),
      setLastFdOrder: (o: { amount: number; tenure: number; rate: string; maturity: number }) =>
        setState((s) => ({ ...s, lastFdOrder: o })),
      addSupportTicket: (category: SupportTicket['category'], note: string) =>
        setState((s) => ({
          ...s,
          tickets: [
            {
              id: `#OB-${Math.floor(8500 + Math.random() * 400)}`,
              title: note.trim() || `${category} request`,
              subtitle: 'Priority Gurugram desk · SLA < 4 hrs',
              category,
              status: 'In Review',
              date: 'Just now',
              iconText: category[0],
              iconBg: '#0D1120',
            },
            ...s.tickets,
          ],
        })),
      resetDemo: (restartToSplash = false) => {
        setState(DEFAULT_STATE);
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        if (restartToSplash) {
          setTimeModeRaw('9am');
          setNavTransition('fade');
          setHistory(['onboarding-splash']);
        }
        showToast('Demo state reset to defaults');
      },
    }),
    []
  );

  return (
    <AppContext.Provider
      value={{
        state,
        route,
        timeMode,
        viewMode,
        navTransition,
        setViewMode,
        setTimeMode,
        navigate,
        replace,
        switchTab,
        goBack,
        canGoBack: history.length > 1,
        openInPrototype,
        ...actions,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
