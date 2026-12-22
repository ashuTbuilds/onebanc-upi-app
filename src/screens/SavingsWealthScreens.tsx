import React, { useState } from 'react';
import {
  ChevronRight,
  Plane,
  Laptop,
  Shield,
  CheckCircle2,
  PiggyBank,
  TrendingUp,
  Award,
  Coins,
  Landmark,
  Truck,
} from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { BottomNav } from '../components/ui/BottomNav';
import { formatINR } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';
import { MUTUAL_FUNDS } from '../data/mockData';

/* ===========================
   FLOW 10: Savings & round-ups (8)
   =========================== */
export const SavingsGoalsScreen: React.FC = () => {
  const { state, navigate, saveRoundUpToGoa } = useApp();
  const totalSaved = state.goals.reduce((a, b) => a + b.saved, 0);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Savings & Goals"
        subtitle="Growing at 7.2% p.a. · Auto-save active"
        right={
          <button
            type="button"
            onClick={() => navigate('new-goal')}
            className="min-h-[44px] px-3.5 rounded-full bg-[#0D1120] text-white text-[12px] font-bold"
          >
            + New Goal
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 shadow-lg">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold tracking-[0.09em] text-white/60 uppercase">TOTAL IN GOALS</span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-[#6EE7B7]">+7.2% p.a.</span>
          </div>
          <div className="text-[36px] font-extrabold tabular-nums mt-1">{formatINR(totalSaved)}</div>
          <p className="text-[11.5px] text-white/65 mt-1">Auto-save round-ups added ₹1,850 this month</p>
        </div>

        <p className="text-[13px] font-extrabold text-[#0D1120] px-1">Active goals</p>
        {state.goals.map((g) => {
          const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => navigate(g.id === 'emergency' ? 'goal-emergency' : 'goal-goa')}
              className="w-full bg-white rounded-[22px] p-4 border border-[#ECEFF4] text-left shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-[14px] font-extrabold text-[#0D1120]">{g.name}</div>
                  <div className="text-[11px] text-[#646D80] tabular-nums">
                    {formatINR(g.saved)} of {formatINR(g.target)} · {g.targetDate}
                  </div>
                </div>
                <span className="text-[14px] font-extrabold text-[#0D1120] tabular-nums">{pct}%</span>
              </div>
              <div className="h-[6px] rounded-full bg-[#ECEFF4] overflow-hidden">
                <div className="h-full rounded-full bg-[#14805A]" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex justify-between text-[10.5px] font-semibold text-[#646D80] mt-1.5">
                <span>₹0</span>
                <span className="text-[#14805A]">{g.milestoneNote}</span>
                <span>{formatINR(g.target)}</span>
              </div>
            </button>
          );
        })}

        <div className="bg-white rounded-[20px] p-4 border border-[#ECEFF4] flex items-center justify-between">
          <div>
            <div className="text-[13px] font-bold text-[#0D1120]">Today’s spare change</div>
            <div className="text-[11px] text-[#646D80]">₹300 ready from 4 UPI payments</div>
          </div>
          <button
            type="button"
            onClick={() => {
              saveRoundUpToGoa(300);
              navigate('roundup-saved');
            }}
            className="min-h-[44px] px-4 rounded-full bg-[#0D1120] text-white text-[12px] font-bold"
          >
            Save ₹300
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('wealth-hub')}
          className="w-full min-h-[58px] bg-white rounded-[20px] px-4 border border-[#ECEFF4] flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <TrendingUp className="w-4 h-4 text-[#0D1120] shrink-0" />
            <div className="min-w-0">
              <div className="text-[12.5px] font-bold text-[#0D1120] leading-snug">SIP, 24K Gold & Piggy Bank</div>
              <div className="text-[11px] text-[#646D80] leading-snug">Grow ₹1,42,850 across wealth</div>
            </div>
          </div>
          <span className="text-[12px] font-bold text-[#0D1120] shrink-0 ml-2">Explore</span>
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const NewGoalScreen: React.FC = () => {
  const { createGoal, navigate } = useApp();
  const [cat, setCat] = useState<'Travel' | 'Gadget' | 'Safety Net'>('Travel');
  const [name, setName] = useState('Kashmir Spring Trip');
  const [target, setTarget] = useState(40000);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="New Savings Goal" subtitle="Earn 7.2% p.a. with #DemandMore" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-4">
        <div className="grid grid-cols-3 gap-2">
          {([
            { id: 'Travel', icon: <Plane className="w-4 h-4" /> },
            { id: 'Gadget', icon: <Laptop className="w-4 h-4" /> },
            { id: 'Safety Net', icon: <Shield className="w-4 h-4" /> },
          ] as const).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`min-h-[68px] rounded-[18px] border flex flex-col items-center justify-center gap-1.5 text-[12px] font-bold ${
                cat === c.id
                  ? 'bg-[#0D1120] text-white border-[#0D1120]'
                  : 'bg-white text-[#0D1120] border-[#ECEFF4]'
              }`}
            >
              {c.icon} {c.id}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div>
            <label className="text-[11px] font-bold text-[#646D80] block mb-1">Goal name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-[46px] rounded-[12px] bg-[#F6F7F9] px-3.5 text-[13.5px] font-bold text-[#0D1120] outline-none"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#646D80] block mb-1">Target amount</label>
            <div className="h-[46px] rounded-[12px] bg-[#F6F7F9] px-3.5 flex items-center text-[16px] font-extrabold text-[#0D1120] tabular-nums">
              {formatINR(target)}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[25000, 40000, 75000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setTarget(v)}
                className={`min-h-[44px] rounded-full text-[12px] font-bold tabular-nums ${
                  target === v ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                {formatINR(v)}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#E7F6EF] rounded-[18px] p-3.5 flex items-center justify-between text-[12px]">
          <span className="font-bold text-[#14532D]">Daily UPI round-ups</span>
          <span className="font-extrabold text-[#14805A]">Enabled · 5:00 PM</span>
        </div>

        <button
          type="button"
          onClick={() => {
            createGoal(name || 'New Goal', target, 'March 2027');
            navigate('goal-created');
          }}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Create Goal & Start Saving
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const GoaTripGoalScreen: React.FC = () => {
  const { state, navigate, saveRoundUpToGoa } = useApp();
  const goa = state.goals.find((g) => g.id === 'goa') ?? { saved: 31000, target: 50000, weeklySip: 1500 };
  const pct = Math.min(100, Math.round((goa.saved / goa.target) * 100));

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Goa Trip" subtitle={`Target ${formatINR(goa.target)} · Feb 2027`} />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-4">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 shadow-lg">
          <div className="flex justify-between text-[11px] mb-2">
            <span className="bg-white/15 px-2.5 py-0.5 rounded-full font-bold">{pct}% reached</span>
            <span className="text-white/75 font-semibold">+{formatINR(goa.weeklySip)} / wk SIP</span>
          </div>
          <div className="text-[36px] font-extrabold tabular-nums">
            {formatINR(goa.saved)} <span className="text-[14px] text-white/60 font-semibold">of {formatINR(goa.target)}</span>
          </div>
          <div className="h-[6px] rounded-full bg-white/15 mt-3 mb-4 overflow-hidden">
            <div className="h-full rounded-full bg-[#6EE7B7]" style={{ width: `${pct}%` }} />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                saveRoundUpToGoa(300);
                navigate('roundup-saved');
              }}
              className="min-h-[46px] rounded-full bg-[#6EE7B7] text-[#0D1120] text-[12.5px] font-extrabold"
            >
              + Save ₹300 now
            </button>
            <button
              type="button"
              onClick={() => navigate('edit-goa-sip')}
              className="min-h-[46px] rounded-full bg-white/12 text-white text-[12.5px] font-bold"
            >
              Edit SIP
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4]">
          <h3 className="text-[14px] font-extrabold text-[#0D1120] mb-3">Milestones</h3>
          <div className="grid grid-cols-4 text-center text-[11px] font-semibold text-[#646D80]">
            <div><span className="text-[#14805A] block mb-1">✓</span>₹12.5k</div>
            <div><span className="text-[#14805A] block mb-1">✓</span>₹25k</div>
            <div><span className="text-[#0D1120] font-extrabold block mb-1">75%</span>₹37.5k</div>
            <div><span className="block mb-1">⚑</span>₹50k</div>
          </div>
        </div>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          <div className="p-4 flex justify-between text-[13px]">
            <div>
              <div className="font-bold text-[#0D1120]">5 PM Daily Round-up</div>
              <div className="text-[11px] text-[#646D80]">Yesterday · 5:04 PM</div>
            </div>
            <span className="font-extrabold text-[#14805A] tabular-nums">+₹240</span>
          </div>
          <div className="p-4 flex justify-between text-[13px]">
            <div>
              <div className="font-bold text-[#0D1120]">Weekly SIP Auto-Save</div>
              <div className="text-[11px] text-[#646D80]">19 Dec · Salary ••4821</div>
            </div>
            <span className="font-extrabold text-[#14805A] tabular-nums">+{formatINR(goa.weeklySip)}</span>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   FLOW 11: Wealth, funds & deposits (10)
   =========================== */
export const WealthHubScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const metalVaultVal = Math.round(state.goldGrams * 7840 + state.silverGrams * 96.5);
  const sipVal = 106608;
  const totalWealth = sipVal + metalVaultVal + state.piggyBankBalance;
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Wealth & Piggy Bank" subtitle="SIP, 24K Gold, 999 Silver & Auto-save" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 shadow-lg">
          <div className="flex justify-between items-center text-[10.5px]">
            <span className="font-bold tracking-[0.09em] text-white/60 uppercase">TOTAL WEALTH</span>
            <span className="font-bold text-[#6EE7B7]">+11.1% all-time</span>
          </div>
          <div className="text-[36px] font-extrabold tabular-nums mt-1">{formatINR(totalWealth)}</div>
          <p className="text-[11px] text-white/65 mt-1 tabular-nums">
            SIP {formatINR(sipVal)} · Gold/Silver {formatINR(metalVaultVal)} · Piggy {formatINR(state.piggyBankBalance)}
          </p>
        </div>

        <p className="text-[13.5px] font-extrabold text-[#0D1120] px-1">Invest & Save</p>
        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] shadow-xs">
          {[
            { icon: <TrendingUp className="w-4 h-4" />, t: 'Mutual Funds & SIP', d: 'Direct SIP & One-Time · From ₹100', tag: '0% Fee', r: 'mutual-funds' as const },
            { icon: <TrendingUp className="w-4 h-4" />, t: 'Buy Mutual Fund', d: 'One-time lumpsum · Direct Growth NAV', r: 'buy-mutual-fund' as const },
            { icon: <Award className="w-4 h-4 text-[#C9822B]" />, t: 'Buy 24K Gold', d: 'Buy & Sell 99.9% pure · From ₹10', tag: '₹7,840/g', r: 'gold-buy' as const },
            { icon: <Coins className="w-4 h-4" />, t: 'Buy 999 Silver', d: 'MMTC-PAMP insured silver vault', tag: '₹96.5/g', r: 'silver-buy' as const },
            { icon: <Landmark className="w-4 h-4" />, t: 'Fixed Deposit', d: 'Instant FD · DICGC insured ₹5L', tag: '7.8% p.a.', r: 'fixed-deposit' as const },
            { icon: <PiggyBank className="w-4 h-4 text-[#14805A]" />, t: 'Piggy Bank Vault', d: 'UPI round-ups & daily auto-save active', tag: '6.5% p.a.', r: 'piggy-bank' as const },
          ].map((x) => (
            <button
              key={x.t}
              type="button"
              onClick={() => navigate(x.r)}
              className="w-full min-h-[60px] px-4 flex items-center gap-3 text-left"
            >
              <div className="w-9 h-9 rounded-full bg-[#F4F6FA] flex items-center justify-center shrink-0">{x.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#0D1120] flex items-center gap-1.5">
                  {x.t}
                  {x.tag && <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#E7F6EF] text-[#14805A]">{x.tag}</span>}
                </div>
                <div className="text-[11px] text-[#646D80] truncate">{x.d}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            </button>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const PiggyBankScreen: React.FC = () => {
  const { state, addToPiggyBank, navigate } = useApp();
  const [amt, setAmt] = useState(250);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Piggy Bank Vault" subtitle="6.5% p.a. · Spare-change auto-save" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 shadow-lg">
          <div className="flex justify-between text-[10.5px]">
            <span className="font-bold tracking-wider text-white/65">SPARE-CHANGE VAULT</span>
            <span className="text-[#6EE7B7] font-bold">+₹420 this week</span>
          </div>
          <div className="text-[36px] font-extrabold tabular-nums mt-1">{formatINR(state.piggyBankBalance)}</div>
          <p className="text-[11.5px] text-white/65 mt-1">Goal: ₹10,000</p>
        </div>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] text-[13px]">
          {[
            { t: 'UPI Round-up', d: 'Round every spend to nearest ₹10' },
            { t: 'Daily Smart Drop', d: 'Auto-save ₹50 every morning at 9 AM' },
            { t: 'Payday 5% Sweep', d: 'Move 5% when salary is credited' },
          ].map((r) => (
            <div key={r.t} className="p-4 flex items-center justify-between">
              <div>
                <div className="font-bold text-[#0D1120]">{r.t}</div>
                <div className="text-[11px] text-[#646D80]">{r.d}</div>
              </div>
              <CheckCircle2 className="w-5 h-5 text-[#0D1120]" />
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4]">
          <div className="flex justify-between text-[11px] font-bold text-[#646D80] mb-2.5">
            <span>INSTANT TOP-UP</span>
            <span>Withdraw anytime</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[100, 250, 500].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmt(v)}
                className={`min-h-[44px] rounded-full text-[13px] font-bold tabular-nums ${
                  amt === v ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                +{formatINR(v)}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            addToPiggyBank(amt);
            navigate('piggy-bank-added');
          }}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Add {formatINR(amt)} to Piggy Bank
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const MutualFundsScreen: React.FC = () => {
  const { setLastMfOrder, navigate } = useApp();
  const [sip, setSip] = useState(2500);
  const [filter, setFilter] = useState('All Funds');
  const [mode, setMode] = useState<'sip' | 'onetime'>('sip');
  const [debitDate, setDebitDate] = useState('5th');
  const [selected, setSelected] = useState(MUTUAL_FUNDS[0]);
  const visibleFunds = filter === 'All Funds' ? MUTUAL_FUNDS : MUTUAL_FUNDS.filter((f) => f.category === filter);

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Mutual Funds & SIP" subtitle="Direct plans · 0% commission" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['All Funds', 'Index', 'Flexi Cap', 'Tax Saver'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`min-h-[44px] px-3.5 rounded-full text-[11.5px] font-bold whitespace-nowrap ${
                filter === t ? 'bg-[#0D1120] text-white' : 'bg-white border border-[#E5E9F0] text-[#525A6C]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {visibleFunds.map((f) => {
            const brand =
              f.id === 'ppf'
                ? { code: 'PP', bg: '#15803D' }
                : f.id === 'uti'
                ? { code: 'UT', bg: '#EA580C' }
                : { code: 'MA', bg: '#1D4ED8' };
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelected(f)}
                className={`w-full rounded-[18px] p-3.5 bg-white border flex items-center gap-2.5 text-left ${
                  selected.id === f.id ? 'border-[#0D1120] ring-1 ring-[#0D1120]' : 'border-[#ECEFF4]'
                }`}
              >
                <div
                  className="w-9 h-9 rounded-xl text-white text-[11px] font-extrabold flex items-center justify-center shrink-0"
                  style={{ background: brand.bg }}
                >
                  {brand.code}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[12.5px] font-bold text-[#0D1120] truncate">{f.name}</span>
                    <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] shrink-0">
                      {f.tag}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#646D80] mt-0.5">Min {f.min} · {f.risk}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[13px] font-extrabold text-[#14805A] tabular-nums">{f.cagr}</div>
                  <div className="text-[9.5px] text-[#646D80]">3Y CAGR</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div className="grid grid-cols-2 bg-[#F3F5F8] p-1 rounded-full">
            {([
              { id: 'sip', label: 'Monthly SIP' },
              { id: 'onetime', label: 'One-Time Buy' },
            ] as const).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`min-h-[44px] rounded-full text-[12px] font-bold transition-colors ${
                  mode === m.id ? 'bg-[#0D1120] text-white' : 'text-[#525A6C]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <div>
              <div className="text-[10px] font-bold text-[#646D80] uppercase">{mode === 'sip' ? 'MONTHLY SIP' : 'ONE-TIME'}</div>
              <div className="text-[13px] font-bold text-[#0D1120]">{selected.name}</div>
            </div>
            <span className="text-[20px] font-extrabold text-[#0D1120] tabular-nums">{formatINR(sip)}</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[500, 1000, 2500, 5000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setSip(v)}
                className={`min-h-[44px] rounded-full text-[11.5px] font-bold tabular-nums ${
                  sip === v ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                {formatINR(v)}
              </button>
            ))}
          </div>

          <div className="bg-[#F3F6FA] rounded-[14px] p-3 flex justify-between items-center text-[12px]">
            <div>
              <div className="text-[#525A6C] font-medium">Est. value in 5 years</div>
              <div className="text-[10.5px] text-[#646D80]">Invested {formatINR(mode === 'sip' ? sip * 60 : sip)}</div>
            </div>
            <span className="text-[16px] font-extrabold text-[#14805A] tabular-nums">
              {formatINR(Math.round(mode === 'sip' ? sip * 60 * 1.71 : sip * 2.15))}
            </span>
          </div>

          {mode === 'sip' && (
            <div className="flex items-center justify-between pt-1">
              <span className="text-[12px] font-semibold text-[#525A6C]">SIP Debit Date</span>
              <div className="flex gap-1.5">
                {['5th', '10th', '15th'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDebitDate(d)}
                    className={`min-h-[44px] px-3 rounded-full text-[11.5px] font-bold ${
                      debitDate === d ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#525A6C]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setLastMfOrder({ name: selected.name, amount: sip, mode });
            navigate(mode === 'sip' ? 'confirm-mf-order' : 'mf-onetime-placed');
          }}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          {mode === 'sip' ? `Start ${formatINR(sip)}/mo SIP` : `Invest ${formatINR(sip)} Now`}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const RoundupSavedScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const goa = state.goals.find((g) => g.id === 'goa') ?? { saved: 31300, target: 50000 };
  const totalSaved = state.goals.reduce((a, b) => a + b.saved, 0);
  const amt = state.roundUpAmountSaved || 300;
  const pct = Math.min(100, Math.round((goa.saved / goa.target) * 100));

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Round-up Saved" subtitle="5 PM daily surplus swept" />
      <div className="flex-1 px-5 pt-2 flex flex-col">
        <div className="bg-[#0D1120] text-white rounded-[26px] p-6 text-center shadow-xl">
          <div className="w-12 h-12 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#6EE7B7] uppercase">
            MOVED TO GOA TRIP GOAL
          </span>
          <div className="text-[40px] font-extrabold tabular-nums mt-1">+{formatINR(amt)}</div>
          <p className="text-[12px] text-white/70 mt-1.5 tabular-nums">
            Goa Trip is now at <b className="text-white">{pct}%</b> ({formatINR(goa.saved)} / {formatINR(goa.target)})
          </p>
        </div>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] mt-5 text-[13px]">
          <div className="p-4 flex justify-between"><span className="text-[#646D80]">From account</span><span className="font-bold text-[#0D1120]">OneBanc Salary ••4821</span></div>
          <div className="p-4 flex justify-between"><span className="text-[#646D80]">Goal vault</span><span className="font-bold text-[#0D1120]">Goa Trip (Feb 2027)</span></div>
          <div className="p-4 flex justify-between"><span className="text-[#646D80]">Updated total in goals</span><span className="font-extrabold text-[#14805A] tabular-nums">{formatINR(totalSaved)}</span></div>
        </div>

        <div className="mt-auto mb-2 space-y-2">
          <button
            type="button"
            onClick={() => navigate('goal-goa-updated')}
            className="w-full min-h-[48px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13px] font-bold"
          >
            View Updated Summary
          </button>
          <button
            type="button"
            onClick={() => navigate('goal-goa')}
            className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
          >
            View Goa Trip Goal
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const BuyMutualFundScreen: React.FC = () => {
  const { setLastMfOrder, navigate } = useApp();
  const [amt, setAmt] = useState(5000);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Buy Mutual Fund" subtitle="Direct Growth · 0% Commission" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5">
          <div className="flex justify-between text-[11px]">
            <span className="text-white/70">Flexi Cap · Direct Growth</span>
            <span className="text-[#6EE7B7] font-extrabold">19.8% 3Y</span>
          </div>
          <div className="text-[19px] font-extrabold mt-1">Parag Parikh Flexi Cap Fund</div>
          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/10 text-[12px]">
            <div><span className="text-white/55 block text-[10px]">NAV (20 Dec)</span><b>₹86.42</b></div>
            <div><span className="text-white/55 block text-[10px]">Expense Ratio</span><b>0.63%</b></div>
            <div><span className="text-white/55 block text-[10px]">Min Lumpsum</span><b>₹1,000</b></div>
          </div>
        </div>
        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4]">
          <span className="text-[10.5px] font-bold text-[#646D80] uppercase">One-time investment</span>
          <div className="text-[28px] font-extrabold text-[#0D1120] tabular-nums mt-1">{formatINR(amt)}</div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {[1000, 5000, 10000, 25000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmt(v)}
                className={`min-h-[44px] rounded-full text-[11.5px] font-bold tabular-nums ${
                  amt === v ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                ₹{v / 1000}k
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setLastMfOrder({ name: 'Parag Parikh Flexi Cap', amount: amt, mode: 'onetime' });
            navigate('mf-onetime-placed');
          }}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Buy Mutual Fund · {formatINR(amt)}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const FixedDepositScreen: React.FC = () => {
  const { setLastFdOrder, navigate } = useApp();
  const [tenure, setTenure] = useState(24);
  const amount = 25000;
  const rate = tenure === 12 ? '7.2%' : tenure === 24 ? '7.8%' : '7.5%';
  const maturity = tenure === 12 ? 26800 : tenure === 24 ? 29177 : 31020;

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Fixed Deposit" subtitle="Up to 7.8% p.a. · DICGC insured ₹5L" />
      <div className="flex-1 px-4 pt-2 flex flex-col space-y-4">
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4]">
          <div className="flex justify-between text-[11.5px]">
            <span className="font-bold text-[#646D80] uppercase">Deposit amount</span>
            <span className="font-bold text-[#14805A]">{rate} p.a.</span>
          </div>
          <div className="text-[32px] font-extrabold text-[#0D1120] tabular-nums mt-1">{formatINR(amount)}</div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {[
              { m: 12, label: '12M · 7.2%' },
              { m: 24, label: '24M · 7.8%' },
              { m: 36, label: '36M · 7.5%' },
            ].map((t) => (
              <button
                key={t.m}
                type="button"
                onClick={() => setTenure(t.m)}
                className={`min-h-[44px] rounded-full text-[11.5px] font-bold ${
                  tenure === t.m ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="bg-[#F6F7F9] rounded-[14px] p-3.5 mt-4 flex justify-between items-center">
            <span className="text-[12px] text-[#646D80]">Maturity value</span>
            <span className="text-[18px] font-extrabold text-[#0D1120] tabular-nums">{formatINR(maturity)}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setLastFdOrder({ amount, tenure, rate, maturity });
            navigate('fd-opened');
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Open FD · {formatINR(amount)}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   FLOW 12: Gold & silver (10)
   =========================== */
export const MetalBuyScreen: React.FC<{ metal: 'gold' | 'silver' }> = ({ metal }) => {
  const { state, buyDigitalMetal, sellDigitalMetal, navigate, replace, showToast } = useApp();
  const [amt, setAmt] = useState(1000);
  const [gramInput, setGramInput] = useState(metal === 'gold' ? 0.5 : 10);
  const [tradeMode, setTradeMode] = useState<'buy' | 'sell'>('buy');
  const [unitMode, setUnitMode] = useState<'inr' | 'gm'>('inr');
  const isGold = metal === 'gold';
  const rate = isGold ? 7840 : 96.5;
  const effectiveInr = unitMode === 'inr' ? amt : Math.round(gramInput * rate);
  const grams = (effectiveInr / rate).toFixed(isGold ? 4 : 3);
  const gst = tradeMode === 'buy' ? (effectiveInr * 0.03).toFixed(2) : '0.00';
  const base = tradeMode === 'buy' ? (effectiveInr - effectiveInr * 0.03).toFixed(2) : effectiveInr.toFixed(2);
  const coinSrc = isGold ? '/assets/gold-coin.png' : '/assets/silver-coin.png';
  const vaultValue = Math.round(state.goldGrams * 7840 + state.silverGrams * 96.5);

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title={isGold ? '24K Gold & 999 Silver' : 'Buy 999 Silver'}
        subtitle={isGold ? 'MMTC-PAMP insured vault · 99.9% pure' : 'MMTC-PAMP 99.99% fine silver vault'}
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="grid grid-cols-2 gap-1.5 bg-white p-1 rounded-full border border-[#ECEFF4]">
          <button
            type="button"
            onClick={() => !isGold && replace('gold-buy')}
            className={`min-h-[44px] rounded-full text-[12px] font-bold transition-colors ${
              isGold ? 'bg-[#0D1120] text-white' : 'text-[#525A6C] hover:text-[#0D1120]'
            }`}
          >
            24K Gold
          </button>
          <button
            type="button"
            onClick={() => isGold && replace('silver-buy')}
            className={`min-h-[44px] rounded-full text-[12px] font-bold transition-colors ${
              !isGold ? 'bg-[#0D1120] text-white' : 'text-[#525A6C] hover:text-[#0D1120]'
            }`}
          >
            999 Silver
          </button>
        </div>

        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-bold text-[#6EE7B7] uppercase tracking-wider">
              ● LIVE {isGold ? '24K GOLD (99.9%)' : '999 PURE SILVER'}
            </span>
            <div className="text-[28px] font-extrabold tabular-nums mt-1">
              ₹{rate.toLocaleString('en-IN')} <span className="text-[13px] text-white/65">/ gm</span>
            </div>
            <p className="text-[11px] text-white/65 mt-0.5">
              {isGold ? '+1.4% today · BIS Hallmarked' : '+0.8% today · Assay Certified'}
            </p>
          </div>
          <img
            src={coinSrc}
            alt={isGold ? '24K Gold Lotus Coin' : '999 Silver Coin'}
            className="w-[74px] h-[74px] rounded-[16px] object-cover border border-white/10 shrink-0 shadow-lg"
          />
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex bg-[#F3F5F8] p-1 rounded-full">
              {(['buy', 'sell'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTradeMode(m)}
                  className={`min-h-[44px] px-3.5 rounded-full text-[11.5px] font-bold capitalize transition-colors ${
                    tradeMode === m ? 'bg-[#0D1120] text-white' : 'text-[#525A6C]'
                  }`}
                >
                  {m === 'buy' ? 'Buy' : 'Sell'}
                </button>
              ))}
            </div>
            <div className="inline-flex bg-[#F3F5F8] p-1 rounded-full">
              {(['inr', 'gm'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnitMode(u)}
                  className={`min-h-[44px] px-3 rounded-full text-[11px] font-bold transition-colors ${
                    unitMode === u ? 'bg-white text-[#0D1120] shadow-xs' : 'text-[#646D80]'
                  }`}
                >
                  {u === 'inr' ? 'In ₹' : 'In Grams'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-between text-[12px]">
            <span className="font-bold text-[#646D80] uppercase">Amount in {unitMode === 'inr' ? 'rupees' : 'grams'}</span>
            <span className="font-bold text-[#0D1120] tabular-nums">
              {unitMode === 'inr' ? `≈ ${grams} gm` : `≈ ${formatINR(effectiveInr)}`}
            </span>
          </div>
          <div className="text-[28px] font-extrabold text-[#0D1120] tabular-nums">
            {unitMode === 'inr' ? formatINR(amt) : `${gramInput} gm`}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {unitMode === 'inr'
              ? [500, 1000, 2500, 5000].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setAmt(v)}
                    className={`min-h-[44px] rounded-full text-[11.5px] font-bold tabular-nums ${
                      amt === v ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                    }`}
                  >
                    {formatINR(v)}
                  </button>
                ))
              : (isGold ? [0.1, 0.5, 1, 2] : [5, 10, 25, 50]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGramInput(g)}
                    className={`min-h-[44px] rounded-full text-[11.5px] font-bold tabular-nums ${
                      gramInput === g ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                    }`}
                  >
                    {g}g
                  </button>
                ))}
          </div>
          <div className="pt-2 border-t border-[#F0F2F6] text-[12px] space-y-1.5">
            <div className="flex justify-between"><span className="text-[#646D80]">Metal value</span><span className="font-semibold tabular-nums">₹{base}</span></div>
            <div className="flex justify-between">
              <span className="text-[#646D80]">{tradeMode === 'buy' ? '3% GST (Govt. tax)' : 'Exit fee'}</span>
              <span className="font-semibold tabular-nums">{tradeMode === 'buy' ? `₹${gst}` : '₹0 (Instant)'}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(isGold ? 'gold-coin' : 'silver-coin')}
          className="w-full min-h-[64px] bg-white rounded-[18px] px-4 border border-[#ECEFF4] flex items-center gap-3 text-left"
        >
          <img
            src={coinSrc}
            alt="Coin"
            className="w-10 h-10 rounded-full object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-bold text-[#0D1120]">
              Order {isGold ? '24K Gold Coin' : '999 Silver Coin'}
            </div>
            <div className="text-[11px] text-[#646D80]">
              {isGold ? '1g, 2g, 5g, 10g · Insured delivery' : '10g, 20g, 50g, 100g · Insured delivery'}
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
        </button>

        <div className="bg-white rounded-[18px] px-4 py-3 border border-[#ECEFF4] flex justify-between text-[12px] tabular-nums">
          <span className="text-[#646D80]">Vault: {state.goldGrams}g Gold · {state.silverGrams}g Silver</span>
          <span className="font-extrabold text-[#0D1120]">{formatINR(vaultValue)}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (tradeMode === 'buy') {
              buyDigitalMetal(metal, effectiveInr);
              navigate(isGold ? 'gold-added' : 'silver-added');
            } else {
              sellDigitalMetal(metal, effectiveInr);
              showToast(`Sold ${grams}g ${isGold ? 'Gold' : 'Silver'} for ${formatINR(effectiveInr)}`);
            }
          }}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          {tradeMode === 'buy' ? 'Buy' : 'Sell'} {isGold ? '24K Gold' : '999 Silver'} · {formatINR(effectiveInr)}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const MetalCoinScreen: React.FC<{ metal: 'gold' | 'silver' }> = ({ metal }) => {
  const { setLastGoldOrder, navigate } = useApp();
  const isGold = metal === 'gold';
  const weights = isGold ? [1, 2, 5, 10] : [10, 20, 50, 100];
  const [w, setW] = useState(weights[0]);
  const metalVal = Math.round(w * (isGold ? 7840 : 96.5));
  const mint = isGold ? 250 : 150;
  const gst = Math.round((metalVal + mint) * 0.03);
  const total = metalVal + mint + gst;

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title={isGold ? '24K Gold Coin' : '999 Silver Coin'}
        subtitle={isGold ? 'MMTC-PAMP 999.9 pure · BIS Hallmarked' : 'MMTC-PAMP 999.9 fine · Assay Certified'}
      />
      <div className="flex-1 px-4 pt-2 flex flex-col space-y-4">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 flex items-center gap-4 shadow-lg">
          <img
            src={isGold ? '/assets/gold-coin.png' : '/assets/silver-coin.png'}
            alt={isGold ? '24K Gold Lotus Coin' : '999 Silver Coin'}
            className="w-[84px] h-[84px] rounded-[16px] object-cover border border-white/10 shrink-0 shadow-lg"
          />
          <div>
            <span className="text-[10px] font-bold text-[#6EE7B7] uppercase">
              {isGold ? '999.9 Pure · Assay Pack' : '999.9 Fine · Mirror Proof'}
            </span>
            <div className="text-[15px] font-extrabold mt-0.5">
              {w}g {isGold ? '24K Lotus Coin' : '999 Silver Coin'}
            </div>
            <div className="text-[22px] font-extrabold tabular-nums">{formatINR(total)}</div>
          </div>
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div className="flex justify-between text-[11px] font-bold text-[#646D80] uppercase">
            <span>Select coin weight</span>
            <span>₹{isGold ? '7,840' : '96.50'} / gm</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {weights.map((x) => (
              <button
                key={x}
                type="button"
                onClick={() => setW(x)}
                className={`min-h-[44px] rounded-full text-[12.5px] font-bold ${
                  w === x ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                {x}g
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-[#F0F2F6] text-[12px] space-y-1.5">
            <div className="flex justify-between"><span className="text-[#646D80]">Metal value</span><span className="font-semibold tabular-nums">{formatINR(metalVal)}</span></div>
            <div className="flex justify-between"><span className="text-[#646D80]">Minting & Assay pack</span><span className="font-semibold tabular-nums">{formatINR(mint)}</span></div>
            <div className="flex justify-between"><span className="text-[#646D80]">3% GST</span><span className="font-semibold tabular-nums">{formatINR(gst)}</span></div>
          </div>
        </div>

        <div className="bg-white rounded-[18px] p-3.5 border border-[#ECEFF4] flex items-center gap-3 text-[12px]">
          <Truck className="w-4 h-4 text-[#0D1120] shrink-0" />
          <div className="flex-1">
            <div className="font-bold text-[#0D1120]">Insured Doorstep Delivery</div>
            <div className="text-[11px] text-[#646D80]">2–4 business days · Tamper-proof pack</div>
          </div>
          <span className="text-[11px] font-bold text-[#14805A]">Free</span>
        </div>

        <button
          type="button"
          onClick={() => {
            setLastGoldOrder({ weight: w, total, metal });
            navigate(isGold ? 'gold-coin-ordered' : 'silver-coin-ordered');
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Order {w}g {isGold ? 'Gold' : 'Silver'} Coin · {formatINR(total)}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};
