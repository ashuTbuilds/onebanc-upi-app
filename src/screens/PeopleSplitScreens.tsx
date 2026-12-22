import React, { useState } from 'react';
import {
  Search,
  ChevronRight,
  CheckCircle2,
  Share2,
  Lock,
} from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { BottomNav } from '../components/ui/BottomNav';
import { Avatar, formatINR } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';
import { CONTACTS, USER_PROFILE } from '../data/mockData';

/* ===========================
   FLOW 05: Send money & contacts (13)
   =========================== */
export const ContactsListScreen: React.FC = () => {
  const { navigate } = useApp();
  const [query, setQuery] = useState('');
  const filtered = CONTACTS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.upiId.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="People & Contacts" subtitle="Pay or request via UPI" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 space-y-3 pb-3">
        <div className="h-[46px] rounded-full bg-white border border-[#E5E9F0] px-4 flex items-center gap-2.5">
          <Search className="w-4 h-4 text-[#8B93A5]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, or UPI ID..."
            className="flex-1 bg-transparent text-[13px] outline-none text-[#0D1120] placeholder:text-[#8B93A5]"
          />
        </div>

        <button
          type="button"
          onClick={() => navigate('pay-mobile')}
          className="w-full min-h-[54px] rounded-[18px] bg-white border border-[#ECEFF4] px-4 flex items-center justify-between text-[13.5px] font-bold text-[#0D1120] shadow-2xs"
        >
          <span>Pay to a mobile number</span>
          <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
        </button>

        <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase pt-2 px-1">
          FREQUENT
        </p>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] shadow-xs">
          {filtered.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => navigate(c.route)}
              className="w-full min-h-[64px] px-4 py-2 flex items-center gap-3 text-left"
            >
              <Avatar initials={c.initials} bg={c.avatarBg} size={42} />
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-bold text-[#0D1120] truncate">{c.name}</div>
                <div className="text-[11.5px] text-[#646D80] truncate">{c.upiId}</div>
              </div>
              {c.tag && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    c.splitStatus === 'paid'
                      ? 'bg-[#E7F6EF] text-[#14805A]'
                      : 'bg-[#FEF3C7] text-[#92400E]'
                  }`}
                >
                  {c.tag}
                </span>
              )}
              <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
            </button>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const ContactThreadAnanya: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Ananya Kapoor" subtitle="ananya.k@okicici" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 flex flex-col gap-3">
        <div className="text-center text-[11px] font-semibold text-[#8B93A5]">Today</div>

        <div className="self-start max-w-[78%] bg-white border border-[#ECEFF4] rounded-[20px] rounded-tl-md p-4 shadow-xs">
          <span className="text-[10px] font-bold text-[#14805A] uppercase">Received</span>
          <div className="text-[24px] font-extrabold text-[#0D1120] tabular-nums mt-0.5">₹300</div>
          <div className="text-[11.5px] text-[#525A6C] mt-1">Chaayos CyberHub lunch split</div>
          <div className="text-[10.5px] text-[#8B93A5] mt-1">2:18 PM</div>
        </div>

        <div className="self-end max-w-[78%] bg-[#0D1120] text-white rounded-[20px] rounded-tr-md p-4 shadow-md">
          <span className="text-[10px] font-bold text-[#6EE7B7] uppercase">Paid</span>
          <div className="text-[24px] font-extrabold text-white tabular-nums mt-0.5">₹450</div>
          <div className="text-[11.5px] text-white/80 mt-1">Uber share CyberHub</div>
          <div className="text-[10.5px] text-white/55 mt-1">Yesterday, 6:42 PM</div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2.5 pb-2">
          <button
            type="button"
            onClick={() => navigate('send-money')}
            className="min-h-[50px] rounded-full bg-[#0D1120] text-white text-[13.5px] font-bold"
          >
            Pay
          </button>
          <button
            type="button"
            onClick={() => navigate('request-ananya')}
            className="min-h-[50px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13.5px] font-bold"
          >
            Request
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const SendMoneyScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const [amt, setAmt] = useState(300);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Send Money" subtitle="Instant UPI transfer" />
      <div className="flex-1 px-5 pt-2 flex flex-col">
        <div className="bg-white rounded-[18px] p-3.5 border border-[#ECEFF4] flex items-center gap-3">
          <Avatar initials="AK" size={40} />
          <div className="flex-1">
            <div className="text-[13.5px] font-bold text-[#0D1120]">Ananya Kapoor</div>
            <div className="text-[11px] text-[#646D80]">ananya.k@okicici</div>
          </div>
          <button
            type="button"
            onClick={() => navigate('contacts-list')}
            className="min-h-[44px] px-3 text-[12px] font-bold text-[#525A6C]"
          >
            Change
          </button>
        </div>

        <div className="bg-white rounded-[24px] p-5 border border-[#ECEFF4] shadow-xs mt-4 text-center">
          <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#8B93A5] uppercase">
            AMOUNT
          </span>
          <div className="text-[38px] font-extrabold text-[#0D1120] tabular-nums mt-1">
            {formatINR(amt)}
          </div>
          <div className="grid grid-cols-4 gap-2 mt-4">
            {[100, 300, 500, 1000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmt(v)}
                className={`min-h-[44px] rounded-full text-[12px] font-bold tabular-nums ${
                  amt === v ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                {formatINR(v)}
              </button>
            ))}
          </div>
          <div className="mt-4 h-[44px] rounded-full bg-[#F6F7F9] flex items-center justify-center text-[12px] font-medium text-[#525A6C]">
            Chaayos lunch split share
          </div>
        </div>

        <div className="mt-4 px-1 divide-y divide-[#ECEFF4] text-[13px]">
          <div className="py-3 flex justify-between">
            <span className="text-[#646D80]">Debit from</span>
            <span className="font-bold text-[#0D1120]">Salary ••4821 ({formatINR(state.availableBalance)}.00)</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-[#646D80]">Transfer fee</span>
            <span className="font-bold text-[#14805A]">Free</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('send-money-pin')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Pay {formatINR(amt)} to Ananya
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const SendMoneyPinScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="UPI PIN" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          AUTHORIZE PAYMENT
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Pay Ananya Kapoor
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1">
          Confirm the transfer from your OneBanc Salary account.
        </p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5 space-y-3">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹300</div>
          <div className="flex justify-between text-[13px] pt-3 border-t border-[#F0F2F6]">
            <span className="text-[#646D80]">To</span>
            <span className="font-bold text-[#0D1120]">ananya.k@okicici</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span className="text-[#646D80]">From</span>
            <span className="font-bold text-[#0D1120]">Salary ••4821</span>
          </div>
        </div>
        <div className="mt-5 px-1">
          <p className="text-[12.5px] font-bold text-[#0D1120]">6-digit UPI PIN</p>
          <div className="flex gap-2.5 mt-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="w-3 h-3 rounded-full bg-[#0D1120]" />
            ))}
          </div>
          <p className="text-[11px] text-[#646D80] mt-2 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Use demo confirmation below. Don’t enter a real UPI PIN.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('send-money-receipt')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Confirm demo payment
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const SendMoneyReceiptScreen: React.FC = () => {
  const { navigate, timeMode } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Transfer receipt" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <div className="w-10 h-10 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          PAYMENT SUCCESSFUL
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Sent to Ananya Kapoor
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1">Your Chaayos lunch split has been paid.</p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5 space-y-2.5">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹300</div>
          <div className="flex justify-between text-[13px] pt-3 border-t border-[#F0F2F6]">
            <span className="text-[#646D80]">Paid to</span>
            <span className="font-bold text-[#0D1120]">ananya.k@okicici</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span className="text-[#646D80]">Debited from</span>
            <span className="font-bold text-[#0D1120]">Salary ••4821</span>
          </div>
        </div>
        <div className="mt-auto space-y-2.5 pb-2">
          <button
            type="button"
            onClick={() => navigate(`home-${timeMode}`)}
            className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => navigate('contact-thread-ananya')}
            className="w-full min-h-[48px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13.5px] font-bold"
          >
            View payment thread
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const PayMobileScreen: React.FC = () => {
  const { navigate } = useApp();
  const [phone, setPhone] = useState(USER_PROFILE.phone);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Pay to Mobile" subtitle="Enter 10-digit number or pick contact" />
      <div className="flex-1 px-4 pt-2 flex flex-col">
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full h-[50px] rounded-[16px] bg-white border border-[#DCE2EC] px-4 text-[14px] font-semibold text-[#0D1120] outline-none tabular-nums"
        />
        <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mt-5 mb-2 px-1">
          RECENT NUMBERS
        </p>
        <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          {CONTACTS.slice(0, 2).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => navigate(c.route)}
              className="w-full min-h-[60px] px-4 flex items-center gap-3 text-left"
            >
              <Avatar initials={c.initials} bg={c.avatarBg} size={38} />
              <div className="flex-1">
                <div className="text-[13.5px] font-bold text-[#0D1120]">{c.name}</div>
                <div className="text-[11px] text-[#646D80] tabular-nums">{c.phone}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            navigate(phone.includes('98104') ? 'pay-mobile-own' : 'send-money')
          }
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Continue
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const PayMobileOwnScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Pay to Mobile" variant="compact" />
      <div className="flex-1 px-5 pt-6 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          CHECK MOBILE NUMBER
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1 leading-tight">
          That’s your own number
        </h2>
        <p className="text-[13px] text-[#646D80] mt-2 leading-relaxed">
          The number {USER_PROFILE.phone} belongs to your OneBanc account. Choose a recent contact to send money.
        </p>
        <button
          type="button"
          onClick={() => navigate('contacts-list')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Choose a contact
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const ContactDetailCard: React.FC<{
  headerTitle: string;
  kicker?: string;
  name: string;
  desc: string;
  upiId: string;
  showAvatar?: boolean;
}> = ({ headerTitle, kicker = 'UPI CONTACT', name, desc, upiId, showAvatar }) => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title={headerTitle} variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
              {kicker}
            </span>
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">{name}</h2>
          </div>
          {showAvatar && <Avatar initials="AA" size={44} />}
        </div>
        <p className="text-[13px] text-[#646D80] mt-1.5 leading-relaxed">{desc}</p>
        <div className="bg-white rounded-[20px] p-4 border border-[#ECEFF4] shadow-xs mt-5 flex justify-between text-[13px]">
          <span className="text-[#646D80] font-medium">UPI ID</span>
          <span className="font-bold text-[#0D1120]">{upiId}</span>
        </div>
        <button
          type="button"
          onClick={() => navigate('contacts-list')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Back to Contacts
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const BankTransferScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Bank & UPI Transfer" subtitle="IMPS, NEFT or UPI ID" />
      <div className="flex-1 px-5 pt-3 flex flex-col space-y-4">
        <div>
          <label className="text-[11.5px] font-bold text-[#525A6C] block mb-1.5">UPI ID or Account Number</label>
          <input
            placeholder="e.g. rohan.m@oksbi or A/C number"
            className="w-full h-[48px] rounded-[14px] bg-white border border-[#DCE2EC] px-4 text-[13px] outline-none"
          />
        </div>
        <div>
          <label className="text-[11.5px] font-bold text-[#525A6C] block mb-1.5">IFSC Code (optional for UPI ID)</label>
          <input
            defaultValue="HDFC0000481"
            className="w-full h-[48px] rounded-[14px] bg-white border border-[#DCE2EC] px-4 text-[13px] font-semibold text-[#0D1120] outline-none"
          />
        </div>
        <div>
          <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mb-2">
            SAVED ACCOUNTS
          </p>
          <button
            type="button"
            onClick={() => navigate('bank-transfer-review')}
            className="w-full min-h-[64px] rounded-[18px] bg-white border border-[#ECEFF4] px-4 flex items-center gap-3 text-left"
          >
            <div className="w-9 h-9 rounded-lg bg-[#004C8F] text-white text-[10px] font-extrabold flex items-center justify-center">
              HDFC
            </div>
            <div className="flex-1">
              <div className="text-[13.5px] font-bold text-[#0D1120]">HDFC Savings ••9104</div>
              <div className="text-[11px] text-[#646D80]">Self transfer · Instant</div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => navigate('bank-transfer-review')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Verify & continue
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const BankTransferReviewScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Review transfer" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          SAVED ACCOUNT
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Transfer to HDFC Savings
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1.5">
          Review a ₹1,000 demo transfer to your linked account.
        </p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5 space-y-2.5">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹1,000</div>
          <div className="flex justify-between text-[13px] pt-3 border-t border-[#F0F2F6]">
            <span className="text-[#646D80]">To</span>
            <span className="font-bold text-[#0D1120]">HDFC Savings ••9104</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span className="text-[#646D80]">From</span>
            <span className="font-bold text-[#0D1120]">OneBanc Salary ••4821</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('bank-transfer-receipt')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Confirm demo transfer
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const BankTransferReceiptScreen: React.FC = () => {
  const { navigate, timeMode } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Transfer receipt" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <div className="w-10 h-10 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          TRANSFER COMPLETE
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Sent to HDFC Savings
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1">Your demo transfer to your linked account is complete.</p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5 space-y-2.5">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹1,000</div>
          <div className="flex justify-between text-[13px] pt-3 border-t border-[#F0F2F6]">
            <span className="text-[#646D80]">Credited to</span>
            <span className="font-bold text-[#0D1120]">HDFC Savings ••9104</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span className="text-[#646D80]">Debited from</span>
            <span className="font-bold text-[#0D1120]">Salary ••4821</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate(`home-${timeMode}`)}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Back to Home
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   FLOW 06: Request & split (8)
   =========================== */
export const SplitBillScreen: React.FC = () => {
  const { navigate, sendSplitRequests } = useApp();
  const participants = [
    { name: 'Riya Sharma (You)', sub: 'Paid full bill', initials: 'RS', bg: 'linear-gradient(135deg,#0D1120,#4B5563)' },
    { name: 'Ananya Kapoor', sub: 'ananya.k@okicici', initials: 'AK', bg: CONTACTS[0].avatarBg },
    { name: 'Kabir Mehta', sub: 'kabir.m@ybl', initials: 'KM', bg: CONTACTS[1].avatarBg },
    { name: 'Meera Nair', sub: 'meera@paytm', initials: 'MN', bg: CONTACTS[2].avatarBg },
  ];
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Split Bill" subtitle="Chaayos - CyberHub Gurugram · 2:14 PM" />
      <div className="flex-1 px-5 pt-2 flex flex-col">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-bold tracking-[0.09em] text-white/65 uppercase">
              TOTAL BILL
            </span>
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/12">Equal</span>
          </div>
          <div className="text-[38px] font-extrabold tabular-nums mt-1">₹1,200</div>
          <p className="text-[12px] text-[#6EE7B7] font-medium mt-1">Split 4 ways · ₹300 each</p>
        </div>

        <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mt-5 mb-2 px-1">
          PARTICIPANTS (4)
        </p>
        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] shadow-xs">
          {participants.map((p) => (
            <div key={p.name} className="min-h-[60px] px-4 flex items-center gap-3">
              <Avatar initials={p.initials} bg={p.bg} size={38} />
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#0D1120] truncate">{p.name}</div>
                <div className="text-[11px] text-[#646D80] truncate">{p.sub}</div>
              </div>
              <span className="text-[13.5px] font-extrabold text-[#0D1120] tabular-nums">₹300</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            sendSplitRequests();
            navigate('split-receipt');
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Request ₹900 from 3 people
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const SplitReceiptScreen: React.FC = () => {
  const { navigate, timeMode } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Split Receipt"
        variant="close"
        onBack={() => navigate(`home-${timeMode}`)}
        right={
          <button
            type="button"
            onClick={() => navigate('split-group-chaayos')}
            aria-label="Share split"
            className="w-[44px] h-[44px] rounded-full bg-white border border-[#E5E9F0] flex items-center justify-center"
          >
            <Share2 className="w-4 h-4 text-[#0D1120]" />
          </button>
        }
      />
      <div className="flex-1 px-5 flex flex-col">
        <div className="bg-white rounded-[26px] p-6 border border-[#ECEFF4] shadow-xs text-center">
          <div className="w-12 h-12 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
            SPLIT REQUESTS SENT
          </span>
          <div className="text-[38px] font-extrabold text-[#0D1120] tabular-nums mt-1">₹900</div>
          <div className="text-[13.5px] font-bold text-[#0D1120] mt-1">Chaayos - CyberHub Gurugram</div>
          <div className="text-[11.5px] text-[#646D80] mt-0.5">Requested across 3 teammates · ₹300 each</div>
          <div className="border-t border-dashed border-[#DCE2EC] mt-4 pt-4 space-y-2 text-[12px]">
            <div className="flex justify-between">
              <span className="text-[#646D80]">Total bill</span>
              <span className="font-bold text-[#0D1120]">₹1,200</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#646D80]">Your share</span>
              <span className="font-bold text-[#0D1120]">₹300 (Paid)</span>
            </div>
          </div>
        </div>

        <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mt-5 mb-2 px-1">
          TEAMMATE STATUS
        </p>
        <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] text-[13px]">
          {[
            { name: 'Ananya Kapoor', status: '₹300 · Paid', paid: true },
            { name: 'Kabir Mehta', status: '₹300 · Requested', paid: false },
            { name: 'Meera Nair', status: '₹300 · Requested', paid: false },
          ].map((r) => (
            <button
              key={r.name}
              type="button"
              onClick={() => navigate(r.paid ? 'split-group-chaayos' : 'split-requests-sent')}
              className="w-full min-h-[48px] px-4 flex justify-between items-center"
            >
              <span className="font-bold text-[#0D1120]">{r.name}</span>
              <span className={`font-semibold text-[12px] ${r.paid ? 'text-[#14805A]' : 'text-[#646D80]'}`}>
                {r.status}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate(`home-${timeMode}`)}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Back to Home
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const SplitRequestsSentScreen: React.FC = () => {
  const { navigate, timeMode } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Split requests sent" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <div className="bg-white rounded-[24px] p-6 border border-[#ECEFF4] shadow-xs text-center">
          <div className="w-12 h-12 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="text-[20px] font-extrabold text-[#0D1120]">Split requests sent</h2>
          <p className="text-[12.5px] text-[#646D80] mt-1">
            ₹900 requested across 3 people for Chaayos - CyberHub
          </p>
        </div>
        <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] mt-5 text-[13px]">
          <div className="p-4 flex justify-between"><span className="font-bold">Ananya Kapoor</span><span className="text-[#14805A] font-semibold">₹300 · Paid</span></div>
          <div className="p-4 flex justify-between"><span className="font-bold">Kabir Mehta</span><span className="text-[#646D80]">₹300 · Requested</span></div>
          <div className="p-4 flex justify-between"><span className="font-bold">Meera Nair</span><span className="text-[#646D80]">₹300 · Requested</span></div>
        </div>
        <button
          type="button"
          onClick={() => navigate(`home-${timeMode}`)}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Back to Home
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const SplitGroupChaayosScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Chaayos split group" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          BILL SPLIT
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Chaayos lunch split
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1">Chaayos – CyberHub Gurugram · ₹1,200 total</p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5 space-y-2.5 text-[13px]">
          <div className="text-[26px] font-extrabold text-[#0D1120] mb-2">₹300 per person</div>
          <div className="flex justify-between pt-2 border-t border-[#F0F2F6]"><span className="text-[#646D80]">Ananya</span><span className="font-bold text-[#14805A]">Paid</span></div>
          <div className="flex justify-between"><span className="text-[#646D80]">Kabir</span><span className="font-bold text-[#0D1120]">Requested</span></div>
          <div className="flex justify-between"><span className="text-[#646D80]">Meera</span><span className="font-bold text-[#0D1120]">Requested</span></div>
        </div>
        <button
          type="button"
          onClick={() => navigate('split-receipt')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Back to split receipt
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const RequestMoneyScreen: React.FC<{ person: 'ananya' | 'kabir' }> = ({ person }) => {
  const { navigate } = useApp();
  const c = person === 'ananya' ? CONTACTS[0] : CONTACTS[1];
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Request Money" subtitle="Collect via UPI link" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        {person === 'kabir' ? (
          <>
            <div className="bg-white rounded-[24px] p-6 border border-[#ECEFF4] shadow-xs text-center">
              <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#8B93A5] uppercase">
                REQUESTING
              </span>
              <div className="text-[40px] font-extrabold text-[#0D1120] tabular-nums mt-1">₹300</div>
              <p className="text-[12px] text-[#646D80] mt-1">Chaayos CyberHub lunch share · 2:14 PM</p>
            </div>
            <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mt-5 mb-2 px-1">
              FROM
            </p>
            <div className="bg-white rounded-[18px] p-3.5 border border-[#ECEFF4] flex items-center gap-3">
              <Avatar initials={c.initials} bg={c.avatarBg} size={40} />
              <div className="flex-1">
                <div className="text-[13.5px] font-bold text-[#0D1120]">{c.name}</div>
                <div className="text-[11px] text-[#646D80]">{c.upiId}</div>
              </div>
              <span className="text-[14px] font-extrabold text-[#0D1120]">₹300</span>
            </div>
          </>
        ) : (
          <>
            <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
              UPI COLLECT
            </span>
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
              Request from Ananya
            </h2>
            <p className="text-[13px] text-[#646D80] mt-1.5">
              Send a UPI request for the Chaayos CyberHub lunch share.
            </p>
            <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5 space-y-2.5 text-[13px]">
              <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹300</div>
              <div className="flex justify-between pt-3 border-t border-[#F0F2F6]"><span className="text-[#646D80]">From</span><span className="font-bold">{c.name}</span></div>
              <div className="flex justify-between"><span className="text-[#646D80]">UPI ID</span><span className="font-bold">{c.upiId}</span></div>
            </div>
          </>
        )}
        <button
          type="button"
          onClick={() => navigate(person === 'ananya' ? 'request-ananya-sent' : 'request-kabir-sent')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Send UPI request
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const RequestSentScreen: React.FC<{ person: 'ananya' | 'kabir' }> = ({ person }) => {
  const { navigate } = useApp();
  const c = person === 'ananya' ? CONTACTS[0] : CONTACTS[1];
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Request sent" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <div className="w-10 h-10 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          AWAITING PAYMENT
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Request sent to {c.shortName}
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1.5">
          The request stays pending until {c.shortName} approves it in their UPI app.
        </p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5 space-y-2.5 text-[13px]">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹300</div>
          <div className="flex justify-between pt-3 border-t border-[#F0F2F6]"><span className="text-[#646D80]">Requested from</span><span className="font-bold">{c.upiId}</span></div>
          <div className="flex justify-between"><span className="text-[#646D80]">For</span><span className="font-bold">Chaayos lunch share</span></div>
        </div>
        <button
          type="button"
          onClick={() => navigate(person === 'ananya' ? 'contact-thread-ananya' : 'contacts-list')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          {person === 'ananya' ? 'Back to payment thread' : 'Back to Contacts'}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};
