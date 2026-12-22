import React, { useState } from 'react';
import { Send, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { BottomNav } from '../components/ui/BottomNav';
import { Avatar, formatINR } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';

export const EditCardLimitScreen: React.FC = () => {
  const { state, setCardDailyLimit, goBack, showToast } = useApp();
  const [lim, setLim] = useState(state.cardDailyLimit);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Edit card limit" subtitle="RuPay Select ••9042 · POS & Online" />
      <div className="flex-1 px-5 pt-3 flex flex-col space-y-4">
        <div className="bg-white rounded-[24px] p-5 border border-[#ECEFF4] shadow-xs">
          <span className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase">
            Daily spending limit
          </span>
          <div className="text-[38px] font-extrabold text-[#0D1120] tabular-nums mt-1">
            {formatINR(lim)}
          </div>
          <input
            type="range"
            min={5000}
            max={100000}
            step={2500}
            value={lim}
            onChange={(e) => setLim(Number(e.target.value))}
            aria-label="Card daily spending limit"
            className="w-full accent-[#0D1120] mt-5 h-2 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-semibold text-[#646D80] mt-1.5 tabular-nums">
            <span>₹5,000</span>
            <span>₹50,000</span>
            <span>₹1,00,000</span>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {[25000, 50000, 75000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setLim(v)}
                className={`min-h-[44px] rounded-full text-[12px] font-bold tabular-nums ${
                  lim === v ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                {formatINR(v)}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setCardDailyLimit(lim);
            showToast(`Card limit updated to ${formatINR(lim)}`);
            goBack();
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Save Limit ({formatINR(lim)})
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const EditGoaSipScreen: React.FC = () => {
  const { state, updateGoaSip, goBack, showToast } = useApp();
  const goa = state.goals.find((g) => g.id === 'goa') ?? { weeklySip: 1500 };
  const [sip, setSip] = useState(goa.weeklySip);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Edit Goa Trip SIP" subtitle="Weekly auto-save · Every Friday" />
      <div className="flex-1 px-5 pt-3 flex flex-col space-y-4">
        <div className="bg-white rounded-[24px] p-5 border border-[#ECEFF4] shadow-xs">
          <span className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase">
            Weekly contribution
          </span>
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums mt-1">
            {formatINR(sip)} <span className="text-[14px] font-semibold text-[#646D80]">/ week</span>
          </div>
          <div className="grid grid-cols-4 gap-2 mt-4">
            {[500, 1000, 1500, 2500].map((v) => (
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
          <div className="mt-4 pt-3 border-t border-[#F0F2F6] flex justify-between text-[13px]">
            <span className="text-[#646D80]">Funding account</span>
            <span className="font-bold text-[#0D1120]">Salary ••4821</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            updateGoaSip(sip);
            showToast(`Goa Trip SIP set to ${formatINR(sip)}/week`);
            goBack();
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Update Weekly SIP ({formatINR(sip)})
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const NewMandateScreen: React.FC = () => {
  const { addMandate, goBack, showToast } = useApp();
  const [name, setName] = useState('Netflix Premium');
  const [amt, setAmt] = useState(649);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="New AutoPay Mandate" subtitle="Recurring UPI debit · Pause anytime" />
      <div className="flex-1 px-5 pt-3 flex flex-col space-y-4">
        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div>
            <label className="text-[11px] font-bold text-[#646D80] block mb-1">Biller / Subscription</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-[46px] rounded-[12px] bg-[#F6F7F9] px-3.5 text-[13.5px] font-bold outline-none"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#646D80] block mb-1">Monthly Amount (₹)</label>
            <input
              type="number"
              value={amt}
              onChange={(e) => setAmt(Math.max(100, Number(e.target.value) || 0))}
              className="w-full h-[46px] rounded-[12px] bg-[#F6F7F9] px-3.5 text-[15px] font-extrabold outline-none tabular-nums"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            addMandate(name.trim() || 'New Mandate', amt || 500, 'Monthly · Next debit 01 Jan');
            showToast(`AutoPay mandate added for ${name}`);
            goBack();
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Authorize Mandate ({formatINR(amt)})
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const ConciergeChatScreen: React.FC = () => {
  const { navigate } = useApp();
  const [msgs, setMsgs] = useState([
    { from: 'agent', text: 'Hi Riya! Average reply under 2 minutes. How can I help today?' },
  ]);
  const [text, setText] = useState('');
  const send = () => {
    const clean = text.trim();
    if (!clean) return;
    setMsgs((prev) => [
      ...prev,
      { from: 'user', text: clean },
      {
        from: 'agent',
        text: 'Got it — checking your Salary ••4821 ledger now. You can also track disputes in Support Tickets.',
      },
    ]);
    setText('');
  };
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="OneBanc Concierge" subtitle="24×7 Gurugram desk · Reply < 2 mins" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-2 space-y-2.5">
        {msgs.map((m, i) => (
          <div
            key={i}
            className={`max-w-[82%] rounded-[18px] px-4 py-3 text-[13px] leading-snug ${
              m.from === 'user'
                ? 'ml-auto bg-[#0D1120] text-white rounded-br-sm'
                : 'bg-white border border-[#ECEFF4] text-[#0D1120] rounded-bl-sm'
            }`}
          >
            {m.text}
          </div>
        ))}
        <button
          type="button"
          onClick={() => navigate('support-tickets')}
          className="min-h-[44px] px-3.5 rounded-full bg-white border border-[#DCE2EC] text-[11.5px] font-bold text-[#0D1120]"
        >
          Open Support Tickets →
        </button>
      </div>
      <div className="px-4 py-2 flex items-center gap-2 shrink-0">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Type your message..."
          className="flex-1 h-[46px] rounded-full bg-white border border-[#DCE2EC] px-4 text-[13px] outline-none"
        />
        <button
          type="button"
          aria-label="Send message"
          onClick={send}
          className="w-[46px] h-[46px] rounded-full bg-[#0D1120] text-white flex items-center justify-center shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const BillerFormScreen: React.FC<{
  header: string;
  label: string;
  placeholder: string;
  providers: string[];
  defaultAmt: number;
}> = ({ header, label, placeholder, providers, defaultAmt }) => {
  const { navigate, showToast } = useApp();
  const [provider, setProvider] = useState(providers[0]);
  const [idVal, setIdVal] = useState('');
  const [paid, setPaid] = useState(false);

  if (paid) {
    return (
      <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
        <StatusBar />
        <ScreenHeader title={header} variant="compact" />
        <div className="flex-1 px-5 pt-6 flex flex-col">
          <div className="w-12 h-12 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mb-3">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="text-[24px] font-extrabold text-[#0D1120]">{provider} Paid</h2>
          <p className="text-[13px] text-[#646D80] mt-1">{formatINR(defaultAmt)} paid via Salary ••4821</p>
          <button
            type="button"
            onClick={() => navigate('bills-hub')}
            className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
          >
            Back to Recharge & Bills
          </button>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title={header} subtitle="Instant BBPS · Zero fee" />
      <div className="flex-1 px-5 pt-2 flex flex-col space-y-4">
        <div className="flex flex-wrap gap-2">
          {providers.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProvider(p)}
              className={`min-h-[44px] px-3.5 rounded-full text-[12px] font-bold ${
                provider === p ? 'bg-[#0D1120] text-white' : 'bg-white border border-[#E5E9F0] text-[#334155]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div>
            <label className="text-[11px] font-bold text-[#646D80] block mb-1">{label}</label>
            <input
              value={idVal}
              onChange={(e) => setIdVal(e.target.value)}
              placeholder={placeholder}
              className="w-full h-[46px] rounded-[12px] bg-[#F6F7F9] px-3.5 text-[13.5px] font-semibold outline-none"
            />
          </div>
          <div className="flex justify-between pt-2 border-t border-[#F0F2F6] text-[13px]">
            <span className="text-[#646D80]">Estimated bill</span>
            <span className="font-extrabold text-[#0D1120] tabular-nums">{formatINR(defaultAmt)}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setPaid(true);
            showToast(`${provider} bill paid (${formatINR(defaultAmt)})`);
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Pay {formatINR(defaultAmt)} · {provider}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const ContactActionScreen: React.FC<{
  initials: string;
  name: string;
  upiId: string;
  phone: string;
}> = ({ initials, name, upiId, phone }) => {
  const { navigate, showToast } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title={name} subtitle={upiId} />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <div className="bg-white rounded-[24px] p-6 border border-[#ECEFF4] shadow-xs text-center flex flex-col items-center">
          <Avatar initials={initials} size={64} ring />
          <h2 className="text-[20px] font-extrabold text-[#0D1120] mt-3">{name}</h2>
          <p className="text-[12.5px] text-[#646D80] mt-0.5">{upiId}</p>
          {phone && <p className="text-[11.5px] text-[#8B93A5] tabular-nums mt-0.5">{phone}</p>}
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2.5 pb-2">
          <button
            type="button"
            onClick={() => navigate('send-money')}
            className="min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
          >
            Pay {name.split(' ')[0]}
          </button>
          <button
            type="button"
            onClick={() => {
              showToast(`UPI collect link sent to ${name.split(' ')[0]}`);
              navigate('request-kabir-sent');
            }}
            className="min-h-[52px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[14px] font-bold"
          >
            Request
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const TravelQuickScreen: React.FC<{ kind: 'bus' | 'movie' | 'events' }> = ({ kind }) => {
  const { navigate, showToast } = useApp();
  const [seats, setSeats] = useState(2);
  const meta =
    kind === 'bus'
      ? { title: 'Bus Tickets', sub: 'Volvo AC · Instant M-Ticket', items: ['Gurugram → Jaipur · ₹699', 'Delhi → Chandigarh · ₹549', 'Delhi → Manali · ₹1,299'], cta: 'Book Seat' }
      : kind === 'movie'
      ? { title: 'Movie Tickets', sub: 'PVR IMAX Ambience Mall · Tonight 08:30 PM', items: ['Recliner · ₹650', 'Prime · ₹390', 'Classic · ₹240'], cta: 'Confirm M-Ticket' }
      : { title: 'Events Near You', sub: 'Gurugram · CyberHub & Leisure Valley', items: ['Standup Night · ₹499', 'Indie Acoustic Live · ₹799', 'Weekend Food Fest · ₹299'], cta: 'Book Pass' };
  const [selected, setSelected] = useState(meta.items[0]);

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title={meta.title} subtitle={meta.sub} />
      <div className="flex-1 px-5 pt-2 flex flex-col space-y-4">
        <div className="space-y-2">
          {meta.items.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSelected(item)}
              className={`w-full min-h-[58px] rounded-[18px] px-4 bg-white border flex items-center justify-between text-left ${
                selected === item ? 'border-[#0D1120] ring-1 ring-[#0D1120]' : 'border-[#ECEFF4]'
              }`}
            >
              <span className="text-[13px] font-bold text-[#0D1120] flex items-center gap-2">
                {kind === 'bus' ? <MapPin className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
                {item}
              </span>
            </button>
          ))}
        </div>
        {kind === 'movie' && (
          <div className="bg-white rounded-[18px] p-4 border border-[#ECEFF4] flex items-center justify-between">
            <span className="text-[13px] font-bold text-[#0D1120]">Seats</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setSeats((s) => Math.max(1, s - 1))} className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] font-bold">−</button>
              <span className="w-6 text-center font-extrabold tabular-nums">{seats}</span>
              <button type="button" onClick={() => setSeats((s) => Math.min(6, s + 1))} className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] font-bold">+</button>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            showToast(`Booked: ${selected}`);
            navigate('travel-hub');
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          {meta.cta}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};
