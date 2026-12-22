import React, { useState } from 'react';
import {
  Snowflake,
  SlidersHorizontal,
  KeyRound,
  Zap,
  ChevronRight,
  Eye,
  EyeOff,
  CheckCircle2,
  QrCode,
  Repeat,
  Clock,
  ScanFace,
  Gift,
  Headphones,
  Copy,
  Share2,
  ShieldCheck,
  Download,
  Mail,
} from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { BottomNav } from '../components/ui/BottomNav';
import { Avatar, OneBancLogo, QrGraphic, formatINR } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';
import { USER_PROFILE } from '../data/mockData';

/* ===========================
   FLOW 08: Accounts, cards & UPI Lite (12)
   =========================== */
export const CardsBalanceScreen: React.FC = () => {
  const { state, navigate, toggleCardFrozen } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-[20px] font-extrabold tracking-tight text-[#0D1120]">Cards & Balance</h1>
          <p className="text-[11.5px] text-[#646D80] font-medium">Salary account & RuPay Select</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('link-bank')}
          className="min-h-[44px] px-3.5 rounded-full bg-white border border-[#DCE2EC] text-[12px] font-bold text-[#0D1120]"
        >
          + Add Bank
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        {/* Account summary */}
        <button
          type="button"
          onClick={() => navigate('account-balance')}
          className="w-full bg-white rounded-[22px] p-4 border border-[#ECEFF4] text-left shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold tracking-[0.09em] text-[#646D80] uppercase">
              ONEBANC SALARY ••4821
            </span>
            <span
              onClick={(e) => {
                e.stopPropagation();
                navigate('statement');
              }}
              className="text-[11.5px] font-bold text-[#0D1120]"
            >
              Statement
            </span>
          </div>
          <div className="text-[32px] font-extrabold text-[#0D1120] tabular-nums mt-1">
            {formatINR(state.availableBalance)}.00
          </div>
          <div className="text-[11px] text-[#646D80] font-semibold mt-0.5">IFSC {USER_PROFILE.ifsc}</div>
        </button>

        {/* Dark RuPay Select Card */}
        <button
          type="button"
          onClick={() => navigate('card-details')}
          className={`w-full rounded-[22px] p-5 text-white text-left shadow-xl transition-all ${
            state.cardFrozen ? 'bg-[#334155]' : 'bg-gradient-to-br from-[#0D1120] via-[#1B2238] to-[#0B0F1A]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-bold flex items-center gap-2 text-[#F5C451]">
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center overflow-hidden">
                <OneBancLogo size={20} />
              </span>
              OneBanc
            </span>
            <span className="text-[11.5px] font-semibold text-white/80">
              {state.cardFrozen ? '❄️ FROZEN' : '▸ RuPay Select'}
            </span>
          </div>
          <div className="text-[17px] font-bold tracking-[0.18em] mt-6 tabular-nums">
            6521 •••• •••• {USER_PROFILE.cardMask}
          </div>
          <div className="flex items-center justify-between mt-4 text-[10.5px] text-white/70 font-semibold tracking-wider">
            <span>RIYA SHARMA</span>
            <span>EXP {USER_PROFILE.cardExpiry}</span>
          </div>
        </button>

        {/* Quick actions */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: <Snowflake className="w-4 h-4" />, label: state.cardFrozen ? 'Unfreeze' : 'Freeze', fn: toggleCardFrozen },
            { icon: <SlidersHorizontal className="w-4 h-4" />, label: 'Limits', fn: () => navigate('edit-card-limit') },
            { icon: <KeyRound className="w-4 h-4" />, label: 'Set PIN', fn: () => navigate('set-card-pin') },
          ].map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={a.fn}
              className="min-h-[60px] rounded-[16px] bg-white border border-[#ECEFF4] flex flex-col items-center justify-center gap-1.5 text-[11.5px] font-bold text-[#0D1120]"
            >
              {a.icon}
              {a.label}
            </button>
          ))}
        </div>

        {/* UPI Lite card */}
        <button
          type="button"
          onClick={() => navigate('upi-lite')}
          className="w-full min-h-[60px] rounded-[18px] bg-white border border-[#ECEFF4] px-4 flex items-center gap-3 text-left"
        >
          <Zap className="w-4 h-4 text-[#0D1120]" />
          <div className="flex-1">
            <div className="text-[13px] font-bold text-[#0D1120] tabular-nums">
              UPI Lite · {formatINR(state.upiLiteBalance)}
            </div>
            <div className="text-[11px] text-[#646D80]">PIN-less payments under ₹500</div>
          </div>
          <span className="text-[12px] font-bold text-[#0D1120]">+ Top up</span>
        </button>

        {/* Linked & AutoPay */}
        <div className="flex items-center justify-between px-1 pt-1">
          <span className="text-[14px] font-extrabold text-[#0D1120]">Linked & AutoPay</span>
          <button
            type="button"
            onClick={() => navigate('upi-autopay')}
            className="min-h-[44px] px-2 text-[12px] font-bold text-[#525A6C]"
          >
            Manage
          </button>
        </div>
        <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          <button
            type="button"
            onClick={() => navigate('account-balance')}
            className="w-full min-h-[58px] px-4 flex items-center gap-3 text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-[#004C8F] text-white text-[9px] font-extrabold flex items-center justify-center">HDFC</div>
            <div className="flex-1">
              <div className="text-[13px] font-bold text-[#0D1120]">HDFC Savings ••9104</div>
              <div className="text-[11px] text-[#646D80]">Linked via UPI</div>
            </div>
            <span className="text-[11.5px] font-bold text-[#0D1120]">Check</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('upi-autopay')}
            className="w-full min-h-[58px] px-4 flex items-center justify-between text-left"
          >
            <div>
              <div className="text-[13px] font-bold text-[#0D1120]">DLF Phase 3 Rent</div>
              <div className="text-[11px] text-[#646D80]">₹18,000 / month · Due tomorrow</div>
            </div>
            <span className="text-[11.5px] font-bold text-[#B45309]">Due</span>
          </button>
        </div>
      </div>

      <BottomNav active="cards" />
    </div>
  );
};

export const AccountBalanceScreen: React.FC = () => {
  const { state, navigate, checkHdfcBalance } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Account Balance" subtitle="Updated 2 min ago" />
      <div className="flex-1 px-5 pt-2 flex flex-col">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 shadow-lg">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold tracking-[0.09em] text-white/60 uppercase">ONEBANC SALARY ••4821</span>
            <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-white/15">Primary</span>
          </div>
          <div className="text-[36px] font-extrabold tabular-nums mt-2">
            {formatINR(state.availableBalance)}<span className="text-[20px] text-white/70">.00</span>
          </div>
          <p className="text-[11.5px] text-white/65 mt-2">IFSC {USER_PROFILE.ifsc} · {USER_PROFILE.upiId}</p>
        </div>

        <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mt-5 mb-2 px-1">
          LINKED ACCOUNTS
        </p>
        <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          <button
            type="button"
            onClick={checkHdfcBalance}
            className="w-full p-4 flex items-center gap-3 text-left active:bg-[#F8FAFC]"
          >
            <div className="w-8 h-8 rounded-lg bg-[#004C8F] text-white text-[9px] font-extrabold flex items-center justify-center">HDFC</div>
            <div className="flex-1">
              <div className="text-[13px] font-bold text-[#0D1120]">HDFC Savings ••9104</div>
              <div className="text-[11px] text-[#646D80]">
                {state.hdfcBalanceChecked ? 'Fetched via UPI · Updated just now' : 'Tap to fetch UPI balance'}
              </div>
            </div>
            <span className="text-[12px] font-bold text-[#0D1120] tabular-nums">
              {state.hdfcBalanceChecked ? '₹24,680.00' : 'Check'}
            </span>
          </button>
          <div className="p-4 flex justify-between text-[13px]">
            <span className="text-[#646D80] font-medium">UPI Lite Wallet</span>
            <span className="font-extrabold text-[#0D1120] tabular-nums">{formatINR(state.upiLiteBalance)}.00</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('statement')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[14px] font-bold"
        >
          View December statement
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const StatementScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Statement" subtitle="OneBanc Salary ••4821" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-4">
        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] shadow-xs">
          <div className="flex justify-between text-[12px] mb-3">
            <span className="font-bold text-[#0D1120]">December 2026</span>
            <span className="text-[#646D80]">1 – 21 Dec</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 mb-3">
            <div className="bg-[#E7F6EF] rounded-[14px] p-3">
              <div className="text-[11px] font-semibold text-[#14805A]">Credits</div>
              <div className="text-[18px] font-extrabold text-[#14805A] tabular-nums">+₹4,300</div>
            </div>
            <div className="bg-[#FEF2F2] rounded-[14px] p-3">
              <div className="text-[11px] font-semibold text-[#D13A3A]">Debits</div>
              <div className="text-[18px] font-extrabold text-[#D13A3A] tabular-nums">−₹24,800</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('statement-preview')}
            className="w-full min-h-[48px] rounded-full bg-[#0D1120] text-white text-[13px] font-bold flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> Download PDF Statement
          </button>
        </div>

        <div>
          <h3 className="text-[14px] font-extrabold text-[#0D1120] mb-2 px-1">Past months</h3>
          <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
            {[
              { m: 'November 2026', bal: 'Closing balance ₹63,390' },
              { m: 'October 2026', bal: 'Closing balance ₹58,120' },
            ].map((p) => (
              <button
                key={p.m}
                type="button"
                onClick={() => navigate('statement-preview')}
                className="w-full min-h-[58px] px-4 flex items-center justify-between text-left"
              >
                <div>
                  <div className="text-[13px] font-bold text-[#0D1120]">{p.m}</div>
                  <div className="text-[11px] text-[#646D80]">{p.bal}</div>
                </div>
                <span className="text-[11px] font-bold text-[#646D80]">PDF</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2 px-1">
            <h3 className="text-[14px] font-extrabold text-[#0D1120]">Recent Dec entries</h3>
            <button
              type="button"
              onClick={() => navigate('transactions')}
              className="min-h-[44px] px-2 -mr-2 text-[12px] font-bold text-[#0D1120]"
            >
              View all
            </button>
          </div>
          <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
            <button
              type="button"
              onClick={() => navigate('tx-detail-chaayos')}
              className="w-full min-h-[60px] px-4 flex items-center gap-3 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-[#14805A] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                CH
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#0D1120]">Chaayos CyberHub</div>
                <div className="text-[11px] text-[#646D80]">21 Dec · 2:14 PM · UPI</div>
              </div>
              <span className="text-[13.5px] font-extrabold text-[#0D1120] tabular-nums">−₹1,200</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('transactions')}
              className="w-full min-h-[60px] px-4 flex items-center gap-3 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-[#0D1120] text-white text-[9.5px] font-extrabold flex items-center justify-center shrink-0">
                Uber
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#0D1120]">Uber Auto · CyberCity</div>
                <div className="text-[11px] text-[#646D80]">21 Dec · 10:15 AM · UPI</div>
              </div>
              <span className="text-[13.5px] font-extrabold text-[#0D1120] tabular-nums">−₹240</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#ECEFF4] p-3.5 flex items-center gap-2.5 text-[11.5px] text-[#525A6C]">
          <Mail className="w-4 h-4 text-[#0D1120] shrink-0" />
          Monthly PDF statements are auto-sent to riya@onebanc on the 1st.
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const LinkBankScreen: React.FC = () => {
  const { navigate } = useApp();
  const [selected, setSelected] = useState('HDFC Bank');
  const banks = [
    { name: 'HDFC Bank', code: 'HDFC', bg: '#004C8F' },
    { name: 'ICICI Bank', code: 'ICICI', bg: '#F37021' },
    { name: 'SBI', code: 'SBI', bg: '#280071' },
    { name: 'Axis Bank', code: 'AXIS', bg: '#97144D' },
    { name: 'Kotak', code: 'KOTAK', bg: '#ED1C24' },
    { name: 'Yes Bank', code: 'YES', bg: '#0057A0' },
  ];
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Link Bank Account" subtitle={`Searching on ${USER_PROFILE.phone}`} />
      <div className="flex-1 px-4 pt-2 flex flex-col space-y-4">
        <div className="grid grid-cols-3 gap-2.5">
          {banks.map((b) => (
            <button
              key={b.name}
              type="button"
              onClick={() => setSelected(b.name)}
              className={`min-h-[82px] rounded-[18px] bg-white border flex flex-col items-center justify-center gap-2 p-2 ${
                selected === b.name ? 'border-[#0D1120] ring-1 ring-[#0D1120]' : 'border-[#ECEFF4]'
              }`}
            >
              <div
                className="w-8 h-8 rounded-lg text-white text-[9px] font-extrabold flex items-center justify-center"
                style={{ background: b.bg }}
              >
                {b.code}
              </div>
              <span className="text-[11px] font-bold text-[#0D1120]">{b.name}</span>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-[18px] p-4 border border-[#ECEFF4] flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#004C8F] text-white text-[10px] font-extrabold flex items-center justify-center">
            HDFC
          </div>
          <div className="flex-1">
            <div className="text-[13px] font-bold text-[#0D1120]">HDFC Savings ••9104</div>
            <div className="text-[11px] text-[#646D80]">IFSC {USER_PROFILE.linkedIfsc} · Gurugram</div>
          </div>
          <CheckCircle2 className="w-5 h-5 text-[#14805A]" />
        </div>

        <button
          type="button"
          onClick={() => navigate('bank-linked')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Link HDFC ••9104 to UPI
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const CardDetailsScreen: React.FC = () => {
  const { state, navigate, toggleCardFrozen, toggleCardInternational, toggleCardMasked } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Card Details" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="bg-[#0D1120] text-white rounded-[22px] p-5 shadow-lg">
          <div className="flex justify-between items-center text-[11px]">
            <span className="font-bold tracking-wider text-white/80">ONEBANC RUPAY SELECT</span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-bold">
              {state.cardFrozen ? 'Frozen' : 'Active'}
            </span>
          </div>
          <div className="flex items-center justify-between mt-6">
            <span className="text-[17px] font-bold tracking-[0.14em] tabular-nums">
              {state.cardMaskedRevealed ? '6521 8840 1129 9042' : '6521 •••• •••• 9042'}
            </span>
            <button
              type="button"
              onClick={toggleCardMasked}
              aria-label="Reveal card number"
              className="w-[44px] h-[44px] -mr-2 rounded-full flex items-center justify-center text-white/80 hover:text-white"
            >
              {state.cardMaskedRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex justify-between mt-4 text-[10.5px] text-white/65 font-semibold">
            <span>RIYA SHARMA</span>
            <span>EXP 09/29 · CVV {state.cardMaskedRevealed ? '418' : '•••'}</span>
          </div>
        </div>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          <div className="min-h-[56px] px-4 flex items-center justify-between">
            <span className="text-[13.5px] font-bold text-[#0D1120]">Freeze card</span>
            <button
              type="button"
              onClick={toggleCardFrozen}
              aria-label="Toggle freeze card"
              className={`w-[50px] h-[30px] rounded-full p-0.5 transition-colors flex items-center ${
                state.cardFrozen ? 'bg-[#0D1120] justify-end' : 'bg-[#CBD5E1] justify-start'
              }`}
            >
              <span className="w-[26px] h-[26px] rounded-full bg-white shadow-sm" />
            </button>
          </div>
          <div className="min-h-[56px] px-4 flex items-center justify-between">
            <span className="text-[13.5px] font-bold text-[#0D1120]">International spends</span>
            <button
              type="button"
              onClick={toggleCardInternational}
              aria-label="Toggle international spends"
              className={`w-[50px] h-[30px] rounded-full p-0.5 transition-colors flex items-center ${
                state.cardInternational ? 'bg-[#0D1120] justify-end' : 'bg-[#CBD5E1] justify-start'
              }`}
            >
              <span className="w-[26px] h-[26px] rounded-full bg-white shadow-sm" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate('edit-card-limit')}
            className="w-full min-h-[58px] px-4 flex items-center justify-between text-left"
          >
            <div>
              <div className="text-[13.5px] font-bold text-[#0D1120]">Daily POS & online limit</div>
              <div className="text-[11px] text-[#646D80] tabular-nums">
                ₹1,839 used of {formatINR(state.cardDailyLimit)}
              </div>
            </div>
            <span className="text-[12px] font-bold text-[#0D1120]">Edit</span>
          </button>
        </div>

        <div>
          <h3 className="text-[14px] font-extrabold text-[#0D1120] px-1 mb-2">Recent card activity</h3>
          <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
            <div className="p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FF9900] text-white font-extrabold text-[14px] flex items-center justify-center shrink-0">
                a
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#0D1120]">Amazon India</div>
                <div className="text-[11px] text-[#646D80]">19 Dec · Online Tap</div>
              </div>
              <span className="text-[13.5px] font-extrabold text-[#0D1120] tabular-nums">−₹1,499</span>
            </div>
            <div className="p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F3F5F8] border border-[#E5E9F0] text-[#0D1120] font-extrabold text-[8px] leading-tight text-center flex items-center justify-center shrink-0">
                BLUE<br />TOKAI
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#0D1120]">Blue Tokai Coffee</div>
                <div className="text-[11px] text-[#646D80]">18 Dec · Contactless POS</div>
              </div>
              <span className="text-[13.5px] font-extrabold text-[#0D1120] tabular-nums">−₹340</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('debit-details-masked')}
          className="w-full min-h-[48px] bg-[#E7F6EF] rounded-[18px] p-3.5 flex items-center gap-2.5 text-[11.5px] text-[#14532D] font-medium text-left"
        >
          <ShieldCheck className="w-4 h-4 text-[#14805A] shrink-0" />
          <span className="flex-1">Zero-liability protection active. Tap to view masked card details preview.</span>
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const UpiLiteScreen: React.FC = () => {
  const { state, topUpUpiLite, navigate } = useApp();
  const [amt, setAmt] = useState(500);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="UPI Lite Wallet" subtitle="PIN-less instant pay up to ₹500" />
      <div className="flex-1 px-5 pt-2 flex flex-col space-y-4">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 shadow-lg">
          <div className="flex justify-between items-center">
            <span className="text-[10.5px] font-bold tracking-[0.09em] text-white/65">⚡ UPI LITE BALANCE</span>
            <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-white/15">Active</span>
          </div>
          <div className="text-[38px] font-extrabold tabular-nums mt-1">
            {formatINR(state.upiLiteBalance)}
          </div>
          <p className="text-[11.5px] text-white/65 mt-1">Max wallet limit ₹2,000 · Zero bank statement clutter</p>
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4]">
          <div className="flex justify-between text-[11.5px] mb-3">
            <span className="font-extrabold text-[#646D80] uppercase tracking-wider">ADD MONEY</span>
            <span className="text-[#646D80]">From Salary ••4821</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[200, 500, 1000].map((v) => (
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

        <div className="bg-white rounded-[20px] p-4 border border-[#ECEFF4] flex items-center justify-between">
          <div>
            <div className="text-[13.5px] font-bold text-[#0D1120]">Auto Top-Up ₹500</div>
            <div className="text-[11px] text-[#646D80]">When balance drops below ₹200</div>
          </div>
          <span className="w-7 h-7 rounded-full bg-[#0D1120] text-white flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            topUpUpiLite(amt);
            navigate('upi-lite-added');
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Add {formatINR(amt)} to UPI Lite
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   FLOW 09: UPI profile & settings (5)
   =========================== */
export const ProfileScreen: React.FC = () => {
  const { state, navigate, toggleCheckins, toggleBiometric } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[20px] font-extrabold tracking-tight text-[#0D1120]">Profile & Settings</h1>
        <p className="text-[11.5px] text-[#646D80] font-medium">OneBanc Salary Member · Gurugram</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-4 flex items-center gap-3.5 shadow-lg">
          <Avatar initials="RS" bg="linear-gradient(135deg,#334155,#64748B)" size={48} ring />
          <div className="flex-1 min-w-0">
            <div className="text-[15.5px] font-extrabold">{USER_PROFILE.name}</div>
            <div className="text-[11.5px] text-white/70">{USER_PROFILE.upiId}</div>
            <div className="text-[11px] text-white/55 tabular-nums">{USER_PROFILE.phone}</div>
          </div>
          <button
            type="button"
            onClick={() => navigate('my-upi-qr')}
            aria-label="Open My UPI QR"
            className="w-[44px] h-[44px] rounded-full bg-white/15 flex items-center justify-center"
          >
            <QrCode className="w-4 h-4 text-white" />
          </button>
        </div>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] shadow-xs">
          {[
            { icon: <QrCode className="w-4 h-4" />, label: 'My UPI QR & ID', route: 'my-upi-qr' as const },
            { icon: <Repeat className="w-4 h-4" />, label: 'UPI AutoPay Mandates', right: `${state.mandates.filter((m) => !m.paused).length} active`, route: 'upi-autopay' as const },
          ].map((row) => (
            <button
              key={row.label}
              type="button"
              onClick={() => navigate(row.route)}
              className="w-full min-h-[56px] px-4 flex items-center gap-3 text-left"
            >
              <span className="text-[#0D1120]">{row.icon}</span>
              <span className="flex-1 text-[13.5px] font-bold text-[#0D1120]">{row.label}</span>
              {row.right && <span className="text-[11.5px] text-[#646D80] font-semibold">{row.right}</span>}
              <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            </button>
          ))}

          <div className="min-h-[56px] px-4 flex items-center gap-3">
            <Clock className="w-4 h-4 text-[#0D1120]" />
            <span className="flex-1 text-[13.5px] font-bold text-[#0D1120]">Daily Check-ins (9a, 2p, 5p)</span>
            <button
              type="button"
              onClick={toggleCheckins}
              aria-label="Toggle daily check-ins"
              className={`w-[48px] h-[28px] rounded-full p-0.5 flex items-center transition-colors ${
                state.dailyCheckinsEnabled ? 'bg-[#0D1120] justify-end' : 'bg-[#CBD5E1] justify-start'
              }`}
            >
              <span className="w-[24px] h-[24px] rounded-full bg-white shadow-sm" />
            </button>
          </div>

          <div className="min-h-[56px] px-4 flex items-center gap-3">
            <ScanFace className="w-4 h-4 text-[#0D1120]" />
            <span className="flex-1 text-[13.5px] font-bold text-[#0D1120]">Face ID & Biometric Lock</span>
            <button
              type="button"
              onClick={toggleBiometric}
              aria-label="Toggle Face ID"
              className={`w-[48px] h-[28px] rounded-full p-0.5 flex items-center transition-colors ${
                state.biometricEnabled ? 'bg-[#0D1120] justify-end' : 'bg-[#CBD5E1] justify-start'
              }`}
            >
              <span className="w-[24px] h-[24px] rounded-full bg-white shadow-sm" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('refer-earn')}
            className="w-full min-h-[56px] px-4 flex items-center gap-3 text-left"
          >
            <Gift className="w-4 h-4 text-[#C9822B]" />
            <span className="flex-1 text-[13.5px] font-bold text-[#0D1120]">Refer & Earn ₹250</span>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
          </button>

          <button
            type="button"
            onClick={() => navigate('help-support')}
            className="w-full min-h-[56px] px-4 flex items-center gap-3 text-left"
          >
            <Headphones className="w-4 h-4 text-[#0D1120]" />
            <span className="flex-1 text-[13.5px] font-bold text-[#0D1120]">24/7 OneBanc Concierge</span>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
          </button>
        </div>
      </div>

      <BottomNav active="profile" />
    </div>
  );
};

export const MyUpiQrScreen: React.FC = () => {
  const { navigate, showToast } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="My UPI QR" subtitle="Receive into Salary ••4821" />
      <div className="flex-1 px-6 flex flex-col items-center justify-center">
        <div className="w-full bg-white rounded-[28px] p-6 border border-[#ECEFF4] shadow-sm text-center">
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <Avatar initials="RS" size={38} />
            <div className="text-left">
              <div className="text-[14px] font-extrabold text-[#0D1120]">{USER_PROFILE.name}</div>
              <div className="text-[11px] text-[#646D80]">OneBanc · Salary ••4821</div>
            </div>
          </div>
          <div className="flex justify-center">
            <QrGraphic size={172} />
          </div>
          <button
            type="button"
            onClick={() => showToast('Copied riya@onebanc')}
            className="mt-5 min-h-[44px] px-4 rounded-full bg-[#F6F7F9] border border-[#E5E9F0] inline-flex items-center gap-2 text-[12.5px] font-bold text-[#0D1120]"
          >
            {USER_PROFILE.upiId} <Copy className="w-3.5 h-3.5 text-[#646D80]" />
          </button>
        </div>

        <div className="w-full grid grid-cols-2 gap-2.5 mt-6">
          <button
            type="button"
            onClick={() => navigate('share-upi-qr')}
            className="min-h-[50px] rounded-full bg-[#0D1120] text-white text-[13.5px] font-bold flex items-center justify-center gap-2"
          >
            <Share2 className="w-4 h-4" /> Share QR
          </button>
          <button
            type="button"
            onClick={() => navigate('scan-qr')}
            className="min-h-[50px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13.5px] font-bold flex items-center justify-center gap-2"
          >
            <QrCode className="w-4 h-4" /> Scan QR
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const UpiAutopayScreen: React.FC = () => {
  const { state, navigate, toggleMandatePause } = useApp();
  const total = state.mandates.filter((m) => !m.paused).reduce((a, b) => a + b.amount, 0);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="UPI AutoPay"
        subtitle={`${state.mandates.filter((m) => !m.paused).length} active mandates · Pause anytime`}
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-bold tracking-[0.09em] text-white/60 uppercase">MONTHLY MANDATES</span>
            <div className="text-[32px] font-extrabold tabular-nums mt-0.5">{formatINR(total)}</div>
            <p className="text-[11px] text-white/65">Debits from Salary ••4821</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('new-autopay')}
            className="min-h-[44px] px-4 rounded-full bg-[#6EE7B7] text-[#0D1120] text-[12.5px] font-extrabold"
          >
            + New
          </button>
        </div>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          {state.mandates.map((m) => (
            <div key={m.id} className="p-4 space-y-2.5">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0"
                  style={{ background: m.iconBg, color: m.iconColor }}
                >
                  {m.iconText}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-bold text-[#0D1120]">{m.name}</div>
                  <div className="text-[11px] text-[#646D80]">{m.schedule}</div>
                </div>
                <span className="text-[14px] font-extrabold text-[#0D1120] tabular-nums">{formatINR(m.amount)}</span>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className={`font-bold ${m.paused ? 'text-[#B45309]' : 'text-[#14805A]'}`}>
                  {m.paused ? 'Paused' : 'Active'}
                </span>
                <button
                  type="button"
                  onClick={() => toggleMandatePause(m.id)}
                  className="min-h-[44px] px-2 -mr-2 font-bold text-[#0D1120] underline underline-offset-2"
                >
                  {m.paused ? 'Resume Mandate' : 'Pause Mandate'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};
