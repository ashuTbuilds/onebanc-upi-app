import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  Utensils,
  Car,
  TrendingDown,
  Gauge,
  PiggyBank,
  X,
} from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { BottomNav } from '../components/ui/BottomNav';
import { Avatar, formatINR } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';
import { Transaction } from '../types';

export const TransactionsScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const [query, setQuery] = useState('');

  const filtered = state.transactions.filter(
    (t) =>
      t.merchant.toLowerCase().includes(query.toLowerCase()) ||
      t.utr.includes(query) ||
      t.category.toLowerCase().includes(query.toLowerCase())
  );

  const today = filtered.filter((t) => t.dateGroup === 'TODAY');
  const yesterday = filtered.filter((t) => t.dateGroup === 'YESTERDAY');

  const renderRow = (t: Transaction) => (
    <button
      key={t.id}
      type="button"
      onClick={() => navigate(t.detailRoute)}
      className="w-full min-h-[64px] px-4 py-2.5 flex items-center gap-3 text-left"
    >
      {t.id === 'tx-ananya' ? (
        <Avatar initials="AK" size={40} />
      ) : (
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-extrabold shrink-0"
          style={{ background: t.iconBg, color: t.iconColor }}
        >
          {t.iconText}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-bold text-[#0D1120] truncate">{t.merchant}</div>
        <div
          className={`text-[11px] truncate ${
            t.type === 'failed'
              ? 'text-[#D13A3A] font-medium'
              : t.type === 'pending'
              ? 'text-[#B45309] font-medium'
              : 'text-[#646D80]'
          }`}
        >
          {t.subtitle}
        </div>
      </div>
      <span
        className={`text-[13.5px] font-extrabold tabular-nums shrink-0 ${
          t.type === 'credit'
            ? 'text-[#14805A]'
            : t.type === 'debit'
            ? 'text-[#C2410C]'
            : t.type === 'failed'
            ? 'text-[#646D80] line-through'
            : 'text-[#0D1120]'
        }`}
      >
        {t.type === 'credit' ? '+' : t.type === 'debit' ? '−' : ''}
        {formatINR(t.amount)}
      </span>
    </button>
  );

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Transactions"
        subtitle="Dec spent ₹24,800 · Received ₹4,300"
        right={
          <button
            type="button"
            onClick={() => navigate('statement')}
            className="min-h-[44px] px-3 text-[12.5px] font-bold text-[#0D1120]"
          >
            Statement
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="h-[46px] rounded-full bg-white border border-[#E5E9F0] px-4 flex items-center gap-2.5">
          <Search className="w-4 h-4 text-[#8B93A5]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search merchant, UTR, or person..."
            className="flex-1 bg-transparent text-[13px] outline-none text-[#0D1120] placeholder:text-[#8B93A5]"
          />
        </div>

        {today.length > 0 && (
          <div>
            <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mb-2 px-1">
              TODAY
            </p>
            <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] shadow-xs">
              {today.map(renderRow)}
            </div>
          </div>
        )}

        {yesterday.length > 0 && (
          <div>
            <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mb-2 px-1">
              YESTERDAY
            </p>
            <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] shadow-xs">
              {yesterday.map(renderRow)}
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
};

export const TxDetailScreen: React.FC<{ txId: string }> = ({ txId }) => {
  const { state, navigate } = useApp();
  const tx = state.transactions.find((t) => t.id === txId) ?? state.transactions[1];
  const isChaayos = tx.id === 'tx-chaayos';

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title=""
        right={
          <span
            className={`text-[11px] font-bold px-3 py-1.5 rounded-full ${
              tx.type === 'pending'
                ? 'bg-[#FEF3C7] text-[#92400E]'
                : tx.type === 'failed'
                ? 'bg-[#FEE2E2] text-[#D13A3A]'
                : 'bg-[#E7F6EF] text-[#14805A]'
            }`}
          >
            {tx.type === 'pending' ? 'Pending' : tx.type === 'failed' ? 'Failed' : 'Completed'}
          </span>
        }
      />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <div className="bg-white rounded-[26px] p-6 border border-[#ECEFF4] shadow-xs text-center">
          <div
            className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center font-extrabold text-[15px] mb-3"
            style={{ background: tx.iconBg, color: tx.iconColor }}
          >
            {tx.iconText}
          </div>
          <h2 className="text-[16px] font-extrabold text-[#0D1120]">{tx.merchant}</h2>
          <div className="text-[38px] font-extrabold text-[#0D1120] tabular-nums mt-2">
            {tx.type === 'debit' ? '−' : tx.type === 'credit' ? '+' : ''}
            {formatINR(tx.amount)}
          </div>
          <p className="text-[12px] text-[#646D80] mt-1">
            {tx.time} · {tx.category}
          </p>
        </div>

        <div className="mt-5 divide-y divide-[#ECEFF4] text-[13px] px-1">
          <div className="py-3 flex justify-between">
            <span className="text-[#646D80]">UPI Ref (UTR)</span>
            <span className="font-bold text-[#0D1120] tabular-nums">{tx.utr}</span>
          </div>
          {tx.upiTo && (
            <div className="py-3 flex justify-between">
              <span className="text-[#646D80]">Debited from</span>
              <span className="font-bold text-[#0D1120]">OneBanc Salary ••4821</span>
            </div>
          )}
          {tx.upiTo && (
            <div className="py-3 flex justify-between">
              <span className="text-[#646D80]">Paid to</span>
              <span className="font-bold text-[#0D1120]">{tx.upiTo}</span>
            </div>
          )}
          {tx.note && (
            <div className="py-3 flex justify-between">
              <span className="text-[#646D80]">Note</span>
              <span className="font-bold text-[#0D1120]">{tx.note}</span>
            </div>
          )}
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2.5 pb-2">
          <button
            type="button"
            onClick={() => navigate(isChaayos ? 'split-bill' : 'transactions')}
            className="min-h-[50px] rounded-full bg-[#0D1120] text-white text-[13.5px] font-bold"
          >
            {isChaayos ? 'Split bill' : 'Back to History'}
          </button>
          <button
            type="button"
            onClick={() => navigate('help-support')}
            className="min-h-[50px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13.5px] font-bold"
          >
            Need help
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const InsightsScreen: React.FC = () => {
  const { state, navigate, dismissInsightTip } = useApp();
  const totalSaved = state.goals.reduce((a, b) => a + b.saved, 0);

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-[20px] font-extrabold tracking-tight text-[#0D1120]">Spending Insights</h1>
          <p className="text-[11.5px] text-[#646D80] font-medium">December 2026 · Gurugram</p>
        </div>
        <span className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#E7F6EF] text-[#14805A]">
          Under budget
        </span>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3.5">
        {/* Dark Monthly Pace Card matching Figma */}
        <div className="bg-[#0D1120] text-white rounded-[26px] p-5 shadow-xl">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10.5px] font-bold tracking-[0.09em] text-white/60 uppercase">
                SPENT IN DECEMBER
              </span>
              <div className="text-[36px] font-extrabold tabular-nums mt-0.5 leading-tight">
                ₹24,800
              </div>
              <p className="text-[12px] text-[#6EE7B7] font-medium mt-0.5">
                ₹11,200 left of ₹36,000 budget
              </p>
            </div>
            {/* 69% ring */}
            <div className="relative w-[54px] h-[54px] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 44 44" className="w-full h-full -rotate-90">
                <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="4" />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="#6EE7B7"
                  strokeWidth="4"
                  strokeDasharray="113"
                  strokeDashoffset="35"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-[11px] font-extrabold tabular-nums">69%</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] mt-5 mb-2.5">
            <span className="text-white/65 font-medium">Weekly pace</span>
            <span className="text-[#6EE7B7] font-bold bg-white/10 px-2.5 py-1 rounded-full">
              Peak: Wk 3 · ₹7,400
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 items-end h-[88px] pt-2">
            {[
              { wk: 'Wk 1', val: '₹5.2k', h: 56, active: false },
              { wk: 'Wk 2', val: '₹6.4k', h: 72, active: false },
              { wk: 'Wk 3', val: '₹7.4k', h: 92, active: true },
              { wk: 'Wk 4', val: '₹5.8k', h: 64, active: false },
            ].map((b) => (
              <div key={b.wk} className="flex flex-col items-center gap-1 h-full justify-end">
                <span className={`text-[10px] font-bold tabular-nums ${b.active ? 'text-[#6EE7B7]' : 'text-white/60'}`}>
                  {b.val}
                </span>
                <div
                  className={`w-full rounded-t-[18px] transition-all ${
                    b.active ? 'bg-[#6EE7B7]' : 'bg-white/25'
                  }`}
                  style={{ height: `${b.h * 0.52}px` }}
                />
                <span className="text-[10px] text-white/60 font-medium">{b.wk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Personalized insight card */}
        {!state.insightTipDismissed && (
          <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] shadow-xs">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center shrink-0">
                <TrendingDown className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-extrabold text-[#0D1120]">
                  Saving ₹300/day vs last week
                </div>
                <p className="text-[11.5px] text-[#646D80] mt-0.5 leading-snug">
                  Keep this pace to hit your Goa Trip Goal 4 days early.
                </p>
              </div>
              <button
                type="button"
                onClick={dismissInsightTip}
                aria-label="Dismiss insight"
                className="w-[44px] h-[44px] -mr-2 -mt-2 flex items-center justify-center text-[#8B93A5]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between pt-2 mt-1 border-t border-[#F0F2F6]">
              <button
                type="button"
                onClick={() => navigate('home-why-insight')}
                className="min-h-[44px] px-1 text-[11.5px] font-bold text-[#0D1120] underline underline-offset-2"
              >
                Why am I seeing this?
              </button>
              <button
                type="button"
                onClick={() => navigate('goal-goa')}
                className="min-h-[44px] px-1 text-[11.5px] font-bold text-[#14805A]"
              >
                View Goa goal →
              </button>
            </div>
          </div>
        )}

        {/* Top categories */}
        <div>
          <div className="flex items-center justify-between px-1 mb-1">
            <h2 className="text-[15px] font-extrabold text-[#0D1120]">Top categories</h2>
            <button
              type="button"
              onClick={() => navigate('statement')}
              className="min-h-[44px] px-2 -mr-2 text-[11.5px] font-bold text-[#525A6C]"
            >
              Full statement
            </button>
          </div>
          <div className="bg-white rounded-[22px] border border-[#ECEFF4] p-4 space-y-4 shadow-xs">
            {[
              { icon: <ShoppingBag className="w-4 h-4" />, name: 'Groceries & Bills', amt: '₹12,200', pct: 49 },
              { icon: <Utensils className="w-4 h-4" />, name: 'Food & Dining', amt: '₹8,400', pct: 34 },
              { icon: <Car className="w-4 h-4" />, name: 'Commute & Cabs', amt: '₹4,200', pct: 17 },
            ].map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between text-[13px] mb-1.5">
                  <span className="flex items-center gap-2 font-bold text-[#0D1120]">
                    {c.icon} {c.name}
                  </span>
                  <span className="font-extrabold text-[#0D1120] tabular-nums">{c.amt}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex-1 h-[6px] rounded-full bg-[#ECEFF4] overflow-hidden">
                    <div className="h-full rounded-full bg-[#0D1120]" style={{ width: `${c.pct}%` }} />
                  </div>
                  <span className="text-[11px] font-bold text-[#646D80] w-7 text-right tabular-nums">{c.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quick cards — LIVE synced Daily Limit & Goals! */}
        <div className="grid grid-cols-2 gap-2.5 pb-1">
          <button
            type="button"
            onClick={() => navigate('home-set-limit')}
            className="bg-white rounded-[20px] p-4 border border-[#ECEFF4] text-left shadow-xs"
          >
            <Gauge className="w-4 h-4 text-[#0D1120] mb-2" />
            <div className="text-[13px] font-extrabold text-[#0D1120]">Daily Limit</div>
            <div className="text-[11.5px] text-[#646D80] font-medium tabular-nums">
              {formatINR(state.dailyLimit)} / day
            </div>
          </button>
          <button
            type="button"
            onClick={() => navigate('savings-goals')}
            className="bg-white rounded-[20px] p-4 border border-[#ECEFF4] text-left shadow-xs"
          >
            <PiggyBank className="w-4 h-4 text-[#0D1120] mb-2" />
            <div className="text-[13px] font-extrabold text-[#0D1120]">Savings Goals</div>
            <div className="text-[11.5px] text-[#646D80] font-medium tabular-nums">
              {formatINR(totalSaved)} saved
            </div>
          </button>
        </div>
      </div>

      <BottomNav active="insights" />
    </div>
  );
};
