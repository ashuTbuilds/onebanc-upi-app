import React, { useState } from 'react';
import {
  Smartphone,
  Zap,
  Wifi,
  CreditCard,
  Car,
  Tv,
  ChevronRight,
  Plane,
  TrainFront,
  Bus,
  Film,
  Calendar,
  Trophy,
  Gift,
  Copy,
  Share2,
  Headphones,
  MessageSquare,
  CheckCircle2,
  TrendingDown,
  Users,
} from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { BankLogo } from '../components/ui/BrandIcons';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { BottomNav } from '../components/ui/BottomNav';
import { QrGraphic, formatINR } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';
import { FLIGHTS, RECHARGE_PLANS } from '../data/mockData';

/* ===========================
   FLOW 13: Bills & mobile recharge (12)
   =========================== */
export const BillsHubScreen: React.FC = () => {
  const { navigate } = useApp();
  const cats = [
    { label: 'Mobile', icon: <Smartphone className="w-4 h-4" />, route: 'mobile-recharge' as const },
    { label: 'Electricity', icon: <Zap className="w-4 h-4" />, route: 'bill-electricity' as const },
    { label: 'Broadband', icon: <Wifi className="w-4 h-4" />, route: 'bill-broadband' as const },
    { label: 'Credit Card', icon: <CreditCard className="w-4 h-4" />, route: 'bill-creditcard' as const },
    { label: 'FASTag', icon: <Car className="w-4 h-4" />, route: 'bill-fastag' as const },
    { label: 'DTH', icon: <Tv className="w-4 h-4" />, route: 'bill-dth' as const },
  ];
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Recharge & Bills" subtitle="Instant billers · Zero convenience fee" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-4">
        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          <div className="p-4 flex items-center gap-3">
            <div className="flex-1">
              <div className="text-[13.5px] font-bold text-[#0D1120]">DLF Phase 3 Rent</div>
              <div className="text-[11px] text-[#646D80]">₹18,000 · Due tomorrow</div>
            </div>
            <button
              type="button"
              onClick={() => navigate('upi-autopay')}
              className="min-h-[44px] px-4 rounded-full bg-[#0D1120] text-white text-[12px] font-bold"
            >
              Pay Now
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate('mobile-recharge')}
            className="w-full p-4 flex items-center gap-3 text-left"
          >
            <div className="w-8 h-8 rounded-full bg-[#DC2626] text-white text-[9.5px] font-extrabold flex items-center justify-center">Jio</div>
            <div className="flex-1">
              <div className="text-[13.5px] font-bold text-[#0D1120]">Jio Postpaid</div>
              <div className="text-[11px] text-[#646D80]">₹399 · AutoPay active</div>
            </div>
            <span className="text-[11.5px] font-semibold text-[#646D80]">Scheduled</span>
          </button>
        </div>

        <div>
          <h3 className="text-[14px] font-extrabold text-[#0D1120] mb-2 px-1">Categories</h3>
          <div className="grid grid-cols-3 gap-2">
            {cats.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => navigate(c.route)}
                className="min-h-[72px] rounded-[18px] bg-white border border-[#ECEFF4] flex flex-col items-center justify-center gap-1.5 text-[11.5px] font-bold text-[#0D1120]"
              >
                {c.icon}
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('travel-hub')}
          className="w-full min-h-[58px] bg-white rounded-[18px] px-4 border border-[#ECEFF4] flex items-center justify-between text-left"
        >
          <div>
            <div className="text-[13px] font-bold text-[#0D1120]">Tickets & Travel</div>
            <div className="text-[11px] text-[#646D80]">Metro QR, Flights, Trains & Movies</div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const ElectricityBillScreen: React.FC = () => {
  const { payElectricity, navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Electricity Bill" subtitle="DHBVN · Dakshin Haryana Bijli Vitran" />
      <div className="flex-1 px-4 pt-2 space-y-4">
        <div className="bg-white rounded-[24px] p-5 border border-[#ECEFF4] shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center font-bold">⚡</div>
            <div className="flex-1">
              <div className="text-[13.5px] font-bold text-[#0D1120]">DLF Phase 3 Flat</div>
              <div className="text-[11px] text-[#646D80]">CA: 8821049302</div>
            </div>
            <span className="text-[11px] font-bold text-[#B45309]">Due in 3 days</span>
          </div>
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹2,140</div>
          <div className="flex justify-between text-[12px] pt-3 mt-3 border-t border-[#F0F2F6] mb-4">
            <span className="text-[#646D80]">Consumer name</span>
            <span className="font-bold text-[#0D1120]">Riya Sharma</span>
          </div>
          <button
            type="button"
            onClick={() => {
              payElectricity();
              navigate('bill-receipt');
            }}
            className="w-full min-h-[50px] rounded-full bg-[#0D1120] text-white text-[13.5px] font-bold"
          >
            Pay ₹2,140 via UPI
          </button>
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4]">
          <div className="flex justify-between text-[12px] mb-4">
            <span className="font-bold text-[#0D1120]">6-month bill trend</span>
            <span className="text-[#14805A] font-bold">12% lower</span>
          </div>
          <div className="grid grid-cols-6 gap-2 items-end h-[56px]">
            {[
              { m: 'Jul', h: 60 },
              { m: 'Aug', h: 76 },
              { m: 'Sep', h: 54 },
              { m: 'Oct', h: 42 },
              { m: 'Nov', h: 36 },
              { m: 'Dec', h: 86, active: true },
            ].map((b) => (
              <div key={b.m} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-full rounded-t-md ${b.active ? 'bg-[#0D1120]' : 'bg-[#E2E8F0]'}`}
                  style={{ height: `${b.h * 0.44}px` }}
                />
                <span className="text-[10px] text-[#646D80] font-semibold">{b.m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const MobileRechargeScreen: React.FC = () => {
  const { setRechargePlan, navigate } = useApp();
  const [tab, setTab] = useState('Popular');
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Mobile Recharge"
        subtitle="+91 98104 22190 · Jio Prepaid"
        right={<BankLogo bank="jio" size={36} />}
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-3">
        <div className="flex gap-2">
          {['Popular', '5G Unlimited', 'Data Add-on'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`min-h-[44px] px-3.5 rounded-full text-[12px] font-bold whitespace-nowrap ${
                tab === t ? 'bg-[#0D1120] text-white' : 'bg-white border border-[#E5E9F0] text-[#525A6C]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          {RECHARGE_PLANS.filter((p) =>
            tab === 'Popular' ? p.category === 'Popular' : tab === '5G Unlimited' ? p.is5g : p.category === 'Data Add-on'
          ).map((p) => (
            <div key={p.price} className="p-4 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[18px] font-extrabold text-[#0D1120] tabular-nums">₹{p.price}</span>
                  {p.label && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E7F6EF] text-[#14805A]">
                      {p.label}
                    </span>
                  )}
                </div>
                <div className="text-[12px] font-bold text-[#334155] mt-0.5">{p.data}</div>
                <div className="text-[11px] text-[#646D80]">{p.perk}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRechargePlan(p);
                  navigate('recharge-done');
                }}
                className="min-h-[44px] px-4 rounded-full bg-[#0D1120] text-white text-[12px] font-bold shrink-0"
              >
                Select
              </button>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   FLOW 14: Travel & entertainment (11)
   =========================== */
export const TravelHubScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const tiles = [
    { label: 'Metro QR', icon: <TrainFront className="w-4 h-4 text-[#1D4ED8]" />, r: 'metro-qr' as const },
    { label: 'Flights', icon: <Plane className="w-4 h-4 text-[#2563EB]" />, r: 'flights' as const },
    { label: 'Trains', icon: <TrainFront className="w-4 h-4 text-[#0D1120]" />, r: 'trains' as const },
    { label: 'Bus', icon: <Bus className="w-4 h-4 text-[#DC2626]" />, r: 'bus-tickets' as const },
    { label: 'Movies', icon: <Film className="w-4 h-4 text-[#D97706]" />, r: 'movie-ticket' as const },
    { label: 'Events', icon: <Calendar className="w-4 h-4 text-[#7C3AED]" />, r: 'events' as const },
  ];
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Tickets & Travel" subtitle="Zero fee · Instant QR passes" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-4">
        <button
          type="button"
          onClick={() => navigate('metro-qr-pass')}
          className="w-full bg-[#0D1120] text-white rounded-[24px] p-5 text-left shadow-lg"
        >
          <div className="flex justify-between text-[11px] mb-2">
            <span className="text-[#6EE7B7] font-bold">● Active Metro QR</span>
            <span className="text-white/65">Valid till 11:59 PM</span>
          </div>
          <div className="text-[17px] font-extrabold">Huda City → Rajiv Chowk</div>
          <p className="text-[11.5px] text-white/65 mt-0.5 tabular-nums">
            Yellow Line · {state.metroQty} {state.metroQty === 1 ? 'Adult' : 'Adults'} · {formatINR(state.metroQty * 50)} paid
          </p>
        </button>

        <div>
          <h3 className="text-[14px] font-extrabold text-[#0D1120] mb-2 px-1">Book tickets</h3>
          <div className="grid grid-cols-3 gap-2">
            {tiles.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => navigate(t.r)}
                className="min-h-[72px] rounded-[18px] bg-white border border-[#ECEFF4] flex flex-col items-center justify-center gap-1.5 text-[11.5px] font-bold text-[#0D1120]"
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          {state.bookedTravel.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => navigate(b.route)}
              className="w-full min-h-[60px] px-4 flex items-center justify-between text-left"
            >
              <div className="min-w-0 pr-2">
                <div className="text-[13px] font-bold text-[#0D1120] truncate">{b.title}</div>
                <div className="text-[11px] text-[#646D80] truncate">{b.subtitle}</div>
              </div>
              <span
                className={`text-[11px] font-bold shrink-0 ${
                  b.status === 'Confirmed' ? 'text-[#14805A]' : 'text-[#B45309]'
                }`}
              >
                {b.status}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate('book-ticket')}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Book a New Ticket
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const BookTicketScreen: React.FC = () => {
  const { state, setMetroQty, navigate } = useApp();
  const [tab, setTab] = useState<'Metro QR' | 'Flights' | 'Movies'>('Metro QR');
  const qty = state.metroQty;
  const setQty = (fn: (q: number) => number) => setMetroQty(fn(qty));
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Book Ticket" subtitle="Instant confirmation · Zero markup" />
      <div className="flex-1 px-4 pt-1 flex flex-col space-y-4">
        <div className="grid grid-cols-3 bg-white p-1 rounded-full border border-[#ECEFF4]">
          {(['Metro QR', 'Flights', 'Movies'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                if (t === 'Flights') navigate('flights');
                else if (t === 'Movies') navigate('movie-ticket');
                else setTab(t);
              }}
              className={`min-h-[44px] rounded-full text-[12px] font-bold ${
                tab === t ? 'bg-[#0D1120] text-white' : 'text-[#525A6C]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold px-2.5 py-1 rounded-full bg-[#E7F6EF] text-[#14805A]">Delhi Metro · Yellow Line</span>
            <span className="font-bold text-[#646D80]">DMRC</span>
          </div>
          <div className="p-3 rounded-[14px] bg-[#F6F7F9]">
            <span className="text-[10.5px] text-[#646D80] font-medium">From station</span>
            <div className="text-[13.5px] font-bold text-[#0D1120]">Huda City Centre (Gurugram)</div>
          </div>
          <div className="p-3 rounded-[14px] bg-[#F6F7F9]">
            <span className="text-[10.5px] text-[#646D80] font-medium">To station</span>
            <div className="text-[13.5px] font-bold text-[#0D1120]">Rajiv Chowk (Connaught Place)</div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <div>
              <div className="text-[13.5px] font-bold text-[#0D1120]">Passengers</div>
              <div className="text-[11px] text-[#646D80]">₹50 per ticket</div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] font-bold text-[16px]"
              >
                −
              </button>
              <span className="w-5 text-center font-extrabold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(6, q + 1))}
                className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] font-bold text-[16px]"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-4 border border-[#ECEFF4] space-y-2 text-[13px]">
          <div className="flex justify-between"><span className="text-[#646D80]">Base fare</span><span className="font-bold tabular-nums">{formatINR(qty * 50)}</span></div>
          <div className="flex justify-between"><span className="text-[#646D80]">OneBanc convenience fee</span><span className="font-bold text-[#14805A]">₹0 (Free)</span></div>
          <div className="flex justify-between pt-2 border-t border-[#F0F2F6] font-extrabold text-[14px]">
            <span>Total payable</span>
            <span className="tabular-nums">{formatINR(qty * 50)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('metro-qr-pass')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Pay {formatINR(qty * 50)} & Get QR Pass
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const TrainsScreen: React.FC = () => {
  const { state, setLastTrain, navigate, showToast } = useApp();
  const [swapped, setSwapped] = useState(false);
  const [date, setDate] = useState('24 Dec');
  const [pax, setPax] = useState(1);
  const [selectedTrainId, setSelectedTrainId] = useState('12952');
  const [cls, setCls] = useState<'3A' | '2A' | '1A'>('3A');

  const trains = [
    {
      num: '12952',
      name: 'Mumbai Rajdhani',
      depart: swapped ? '17:00' : '16:55',
      arrive: swapped ? '08:32' : '08:35',
      dur: '15h 40m',
      prices: { '3A': 2480, '2A': 3540, '1A': 5890 },
      avail: { '3A': 'AVL 18', '2A': 'AVL 7', '1A': 'WL 2' },
    },
    {
      num: '12954',
      name: 'August Kranti Raj',
      depart: swapped ? '17:10' : '17:15',
      arrive: swapped ? '09:43' : '10:05',
      dur: '16h 50m',
      prices: { '3A': 2390, '2A': 3380, '1A': 5640 },
      avail: { '3A': 'AVL 24', '2A': 'AVL 11', '1A': 'AVL 3' },
    },
    {
      num: '12956',
      name: 'Tejas Rajdhani',
      depart: swapped ? '16:25' : '16:30',
      arrive: swapped ? '08:05' : '08:10',
      dur: '15h 40m',
      prices: { '3A': 2590, '2A': 3680, '1A': 6020 },
      avail: { '3A': 'AVL 9', '2A': 'AVL 4', '1A': 'AVL 2' },
    },
  ];

  const activeTrain = trains.find((t) => t.num === selectedTrainId) ?? trains[0];
  const fromCode = swapped ? 'BCT' : 'NDLS';
  const fromCity = swapped ? 'Mumbai Central' : 'New Delhi';
  const toCode = swapped ? 'NDLS' : 'BCT';
  const toCity = swapped ? 'New Delhi' : 'Mumbai Central';
  const total = activeTrain.prices[cls] * pax;

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="IRCTC Trains"
        subtitle="Zero PG charges · Instant PNR"
        right={
          <div className="w-9 h-9 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center">
            <TrainFront className="w-4 h-4" />
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-3 flex flex-col space-y-3">
        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#0D1120]">IRCTC Authorized Partner</span>
            <button
              type="button"
              onClick={() => setSwapped((v) => !v)}
              className="min-h-[44px] px-3 -my-2 rounded-full bg-[#F3F5F8] text-[11px] font-bold text-[#0D1120]"
            >
              ⇄ Swap
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div><div className="text-[17px] font-extrabold text-[#0D1120]">{fromCode}</div><div className="text-[11px] text-[#646D80]">{fromCity}</div></div>
            <span className="text-[#646D80] font-bold">→</span>
            <div className="text-right"><div className="text-[17px] font-extrabold text-[#0D1120]">{toCode}</div><div className="text-[11px] text-[#646D80]">{toCity}</div></div>
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0F2F6]">
            <div className="flex gap-1.5">
              {['24 Dec', '25 Dec', '26 Dec'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDate(d)}
                  className={`min-h-[44px] px-2.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
                    date === d ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#525A6C]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Remove passenger"
                onClick={() => setPax((p) => Math.max(1, p - 1))}
                className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] font-extrabold text-[15px]"
              >
                −
              </button>
              <span className="w-4 text-center text-[12.5px] font-extrabold tabular-nums">{pax}</span>
              <button
                type="button"
                aria-label="Add passenger"
                onClick={() => setPax((p) => Math.min(4, p + 1))}
                className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] font-extrabold text-[15px]"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-[14px] font-extrabold text-[#0D1120] px-1">Available trains</h3>
          {trains.map((t) => {
            const isSel = t.num === activeTrain.num;
            return (
              <div
                key={t.num}
                className={`bg-white rounded-[22px] p-4 border-2 space-y-2.5 transition-all ${
                  isSel ? 'border-[#0D1120] shadow-sm' : 'border-[#ECEFF4]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedTrainId(t.num)}
                  className="w-full text-left flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-[13.5px] font-extrabold text-[#0D1120]">{t.num} · {t.name}</div>
                    <div className="text-[11px] text-[#646D80] tabular-nums">
                      {t.depart} {fromCode} → {t.arrive} {toCode} ({t.dur})
                    </div>
                  </div>
                  <span className="text-[13.5px] font-extrabold text-[#0D1120] tabular-nums shrink-0">
                    {formatINR(t.prices[cls])}
                  </span>
                </button>
                {isSel && (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {(['3A', '2A', '1A'] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCls(c)}
                        className={`min-h-[50px] rounded-[14px] p-2 text-left transition-colors ${
                          cls === c ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#0D1120]'
                        }`}
                      >
                        <div className="text-[11px] font-bold tabular-nums">{c} · {formatINR(t.prices[c])}</div>
                        <div className={`text-[9.5px] font-bold ${c === '1A' && t.avail[c].startsWith('WL') ? 'text-[#B45309]' : cls === c ? 'text-[#6EE7B7]' : 'text-[#14805A]'}`}>
                          {t.avail[c]}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setLastTrain({
              name: activeTrain.name,
              num: activeTrain.num,
              cls,
              price: total,
              depart: activeTrain.depart,
              arrive: `${activeTrain.arrive} next day`,
              date,
              passengers: pax,
              routeLabel: `${fromCode} → ${toCode}`,
            });
            showToast(`PNR confirmed · ${activeTrain.num} ${cls} (${formatINR(total)})`);
            navigate('train-confirmed');
          }}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold shrink-0"
        >
          Book {activeTrain.num} · {cls} · {pax} {pax === 1 ? 'Adult' : 'Adults'} · {formatINR(total)}
        </button>
        <p className="text-[10.5px] text-[#646D80] text-center tabular-nums">
          Debits from Salary ••4821 · Balance {formatINR(state.availableBalance)}
        </p>
      </div>
      <BottomNav />
    </div>
  );
};

export const MetroQrScreen: React.FC = () => {
  const { state, setMetroQty, navigate } = useApp();
  const qty = state.metroQty;
  const setQty = (fn: (q: number) => number) => setMetroQty(fn(qty));
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Metro QR Ticket" subtitle="DMRC & Rapid Metro Gurugram" />
      <div className="flex-1 px-4 pt-2 flex flex-col space-y-4">
        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div className="flex justify-between text-[11px] font-bold">
            <span className="text-[#B45309]">Yellow Line · 18 stops</span>
            <span className="text-[#646D80]">~38 mins</span>
          </div>
          <div className="p-3 rounded-[14px] bg-[#F6F7F9]">
            <span className="text-[10px] text-[#646D80]">Origin station</span>
            <div className="text-[13.5px] font-bold text-[#0D1120]">Huda City Centre</div>
          </div>
          <div className="p-3 rounded-[14px] bg-[#F6F7F9]">
            <span className="text-[10px] text-[#646D80]">Destination station</span>
            <div className="text-[13.5px] font-bold text-[#0D1120]">Rajiv Chowk (Gate 3)</div>
          </div>
          <div className="flex items-center justify-between pt-2">
            <div>
              <div className="text-[13px] font-bold text-[#0D1120]">QR Tickets</div>
              <div className="text-[11px] text-[#646D80]">₹50 per passenger · 10% off</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] font-bold text-[16px]"
              >
                −
              </button>
              <span className="w-6 text-center font-extrabold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(6, q + 1))}
                className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] font-bold text-[16px]"
              >
                +
              </button>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('metro-qr-pass')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Pay {formatINR(qty * 50)} & Generate QR
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const MetroQrPassScreen: React.FC = () => {
  const { state, navigate, timeMode } = useApp();
  const qty = state.metroQty;
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Your QR Pass" subtitle="Scan at AFC gate or boarding kiosk" />
      <div className="flex-1 px-5 pt-2 flex flex-col">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 text-center shadow-xl">
          <div className="flex justify-between text-[11px] text-[#6EE7B7] font-bold mb-3">
            <span>Confirmed Pass</span>
            <span>PNR #DMRC-90482</span>
          </div>
          <div className="text-[22px] font-extrabold tracking-wide mb-4">HCC → RCK</div>
          <div className="bg-white rounded-[20px] p-4 inline-flex mx-auto">
            <QrGraphic size={156} />
          </div>
          <div className="grid grid-cols-3 gap-2 mt-5 text-[11px] pt-3 border-t border-white/10">
            <div><span className="text-white/55 block">Traveller</span><b>{qty} {qty === 1 ? 'Adult' : 'Adults'}</b></div>
            <div><span className="text-white/55 block">Paid</span><b className="tabular-nums">{formatINR(qty * 50)}</b></div>
            <div><span className="text-white/55 block">Valid</span><b>Today</b></div>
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

export const FlightsScreen: React.FC = () => {
  const { setLastFlight, navigate } = useApp();
  const [sel, setSel] = useState(FLIGHTS[0]);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Flight Tickets" subtitle="DEL → BOM · 24 Dec · 1 Adult" />
      <div className="flex-1 px-4 pt-2 flex flex-col space-y-3">
        <div className="bg-[#0D1120] text-white rounded-[20px] p-4 flex items-center justify-between">
          <div><div className="text-[18px] font-extrabold">DEL</div><div className="text-[10.5px] text-white/65">New Delhi (T3)</div></div>
          <span className="text-[11px] text-[#6EE7B7] font-bold">Non-stop →</span>
          <div className="text-right"><div className="text-[18px] font-extrabold">BOM</div><div className="text-[10.5px] text-white/65">Mumbai (T2)</div></div>
        </div>
        <div className="space-y-2">
          {FLIGHTS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSel(f)}
              className={`w-full rounded-[18px] p-3.5 bg-white border flex items-center justify-between text-left ${
                sel.id === f.id ? 'border-[#0D1120] ring-1 ring-[#0D1120]' : 'border-[#ECEFF4]'
              }`}
            >
              <div>
                <div className="text-[13.5px] font-extrabold text-[#0D1120] tabular-nums">
                  {f.depart} → {f.arrive}
                </div>
                <div className="text-[11px] text-[#646D80]">{f.code} · {f.duration}</div>
              </div>
              <div className="text-right">
                <div className="text-[15px] font-extrabold text-[#0D1120] tabular-nums">{formatINR(f.price)}</div>
                <div className="text-[10px] font-bold text-[#14805A]">{f.tag}</div>
              </div>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setLastFlight(sel);
            navigate('flight-confirmed');
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Book {sel.code} · {formatINR(sel.price)}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   FLOW 15: Updates, rewards & referrals (6)
   =========================== */
export const UpdatesScreen: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [allRead, setAllRead] = useState(false);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Updates & Perks"
        right={
          <button
            type="button"
            onClick={() => {
              setAllRead(true);
              showToast('All updates marked as read');
            }}
            className={`min-h-[44px] px-2 -mr-1 text-[12px] font-bold ${
              allRead ? 'text-[#14805A]' : 'text-[#525A6C] hover:text-[#0D1120]'
            }`}
          >
            {allRead ? 'All read ✓' : 'Mark read'}
          </button>
        }
      />
      <div className="flex-1 px-4 pt-1 space-y-3">
        <div className="rounded-[22px] p-4 gold-shimmer border border-[#E5CFA0] flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#C9822B] text-white flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="text-[13px] font-extrabold text-[#0D1120]">₹25 Cashback Ready</div>
            <div className="text-[11px] text-[#5C4520]">5-day budget streak · Claim before 6 PM</div>
          </div>
          <button
            type="button"
            onClick={() => navigate('scratch-win')}
            className="min-h-[44px] px-4 rounded-full bg-[#0D1120] text-white text-[12px] font-bold"
          >
            Claim
          </button>
        </div>

        <p className="text-[13.5px] font-extrabold text-[#0D1120] px-1 pt-1">Recent alerts</p>
        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] text-[13px]">
          <div className="p-4">
            <div className="flex justify-between"><b>Rent ₹18,000 due tomorrow</b><span className="text-[11px] text-[#8B93A5]">2h ago</span></div>
            <p className="text-[11.5px] text-[#646D80] mt-0.5">Scheduled via UPI AutoPay from Salary ••4821.</p>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 font-bold text-[#0D1120]">
              <TrendingDown className="w-4 h-4 text-[#14805A]" /> 18% lower spend today
            </div>
            <p className="text-[11.5px] text-[#646D80] mt-0.5">You saved ₹300 compared to yesterday.</p>
            <button
              type="button"
              onClick={() => navigate('home-why-insight')}
              className="min-h-[44px] text-[11.5px] font-bold text-[#0D1120] underline underline-offset-2"
            >
              Why am I seeing this?
            </button>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 font-bold text-[#0D1120]">
              <Users className="w-4 h-4" /> Split sent for Chaayos lunch
            </div>
            <p className="text-[11.5px] text-[#646D80] mt-0.5">₹300 each requested from Ananya, Kabir & Meera.</p>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const RewardsScreen: React.FC = () => {
  const { state, navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Rewards" subtitle="Real cashback, zero spam" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-4">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-bold tracking-[0.09em] text-white/60 uppercase">TOTAL EARNED</span>
            <div className="text-[36px] font-extrabold tabular-nums mt-0.5">{formatINR(state.rewardsEarned)}</div>
            <p className="text-[11.5px] text-white/65 tabular-nums">{formatINR(state.rewardsThisMonth)} earned this month</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-[#C9972C] text-white flex items-center justify-center">
            <Trophy className="w-6 h-6" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate('scratch-win')}
            className="min-h-[120px] rounded-[22px] p-4 gold-shimmer border border-[#E5CFA0] text-left flex flex-col justify-between"
          >
            <Gift className="w-5 h-5 text-[#8A5A19]" />
            <div>
              <div className="text-[13.5px] font-extrabold text-[#0D1120]">Lunch Streak</div>
              <div className="text-[11px] text-[#5C4520]">Tap to scratch →</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => navigate('bill-bonus')}
            className="min-h-[120px] rounded-[22px] p-4 bg-white border border-[#ECEFF4] text-left flex flex-col justify-between"
          >
            <Zap className="w-5 h-5 text-[#0D1120]" />
            <div>
              <div className="text-[13.5px] font-extrabold text-[#0D1120]">Bill Bonus</div>
              <div className="text-[11px] text-[#646D80]">Up to ₹50</div>
            </div>
          </button>
        </div>

        <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] text-[13px]">
          <div className="p-4 flex justify-between"><div><b>Chaayos CyberHub</b><div className="text-[11px] text-[#646D80]">Today, 2:14 PM</div></div><span className="font-extrabold text-[#14805A]">+₹25</span></div>
          <div className="p-4 flex justify-between"><div><b>5-day Budget Streak</b><div className="text-[11px] text-[#646D80]">Yesterday</div></div><span className="font-extrabold text-[#14805A]">+₹50</span></div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const ScratchWinScreen: React.FC = () => {
  const { state, revealScratch, navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Scratch & Win" subtitle="5-day streak reward unlocked" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <button
          type="button"
          onClick={revealScratch}
          className="w-full rounded-[26px] p-7 gold-shimmer border border-[#E5CFA0] text-center shadow-md"
        >
          <div className="w-14 h-14 rounded-full bg-[#C9822B] text-white flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-7 h-7" />
          </div>
          {state.scratchRevealed ? (
            <>
              <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#E7F6EF] text-[#14805A]">
                Cashback Revealed
              </span>
              <div className="text-[44px] font-extrabold text-[#0D1120] tabular-nums mt-2">₹25</div>
              <p className="text-[12.5px] font-bold text-[#0D1120]">Credited to OneBanc Salary ••4821</p>
              <p className="text-[11px] text-[#6E5324] mt-1">Unlocked for Chaayos CyberHub UPI payment</p>
            </>
          ) : (
            <>
              <div className="text-[20px] font-extrabold text-[#0D1120]">Tap to Reveal Cashback</div>
              <p className="text-[12px] text-[#6E5324] mt-1">5-day under-budget streak unlocked!</p>
            </>
          )}
        </button>

        <div className="bg-white rounded-[20px] p-4 border border-[#ECEFF4] mt-5 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-[#646D80] font-semibold">Total rewards earned</div>
            <div className="text-[20px] font-extrabold text-[#0D1120] tabular-nums">{formatINR(state.rewardsEarned)}</div>
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] tabular-nums">{formatINR(state.rewardsThisMonth)} this month</span>
        </div>

        <button
          type="button"
          onClick={() => navigate('rewards')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Done · Back to Rewards
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const ReferEarnScreen: React.FC = () => {
  const { navigate, showToast } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Refer & Earn" subtitle="Invite teammates to #DemandMore" />
      <div className="flex-1 px-5 pt-2 flex flex-col space-y-4">
        <div className="bg-[#0D1120] text-white rounded-[26px] p-6 text-center shadow-xl">
          <div className="w-12 h-12 rounded-full bg-[#C9822B] text-white flex items-center justify-center mx-auto mb-3">
            <Gift className="w-6 h-6" />
          </div>
          <span className="text-[10.5px] font-bold tracking-[0.09em] text-[#FCD34D] uppercase">FLAT ₹250 EACH</span>
          <h2 className="text-[22px] font-extrabold mt-1">Invite a colleague, earn ₹250</h2>
          <p className="text-[12px] text-white/65 mt-1.5">
            You both get ₹250 when they activate their OneBanc Salary account & make 1st UPI payment.
          </p>
          <button
            type="button"
            onClick={() => showToast('Referral code RIYA250 copied!')}
            className="w-full min-h-[48px] mt-5 rounded-[14px] bg-white/10 border border-white/15 px-4 flex items-center justify-between text-[13.5px] font-bold"
          >
            <span className="tracking-widest">RIYA250</span>
            <span className="flex items-center gap-1.5 text-[12px] text-[#6EE7B7]">
              <Copy className="w-3.5 h-3.5" /> Copy code
            </span>
          </button>
        </div>

        <div className="bg-white rounded-[20px] p-4 border border-[#ECEFF4] flex items-center justify-between">
          <div>
            <div className="text-[11px] text-[#646D80]">Referral earnings so far</div>
            <div className="text-[16px] font-extrabold text-[#0D1120]">₹500 (2 friends joined)</div>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#E7F6EF] text-[#14805A]">Credited</span>
        </div>

        <button
          type="button"
          onClick={() => navigate('share-invite')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold flex items-center justify-center gap-2"
        >
          <Share2 className="w-4 h-4" /> Share Invite Link
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   FLOW 16: Help & support (4)
   =========================== */
export const HelpSupportScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Help & Support" subtitle="24×7 Gurugram priority desk" />
      <div className="flex-1 px-4 pt-2 flex flex-col space-y-4">
        <div className="bg-[#0D1120] text-white rounded-[24px] p-5 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#6EE7B7] uppercase">INSTANT ASSIST</span>
            <h2 className="text-[18px] font-extrabold mt-1">Need help with a UPI payment?</h2>
            <p className="text-[11.5px] text-white/65 mt-1">Average reply under 2 minutes</p>
          </div>
          <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
        </div>

        <div>
          <h3 className="text-[14px] font-extrabold text-[#0D1120] mb-2 px-1">Common topics</h3>
          <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6] text-[13px] font-bold">
            {[
              { label: 'Pending or failed UPI payment', r: 'payment-failed' as const },
              { label: 'Freeze or replace Debit Card ••9042', r: 'card-details' as const },
              { label: 'Raise a transaction dispute', r: 'support-tickets' as const },
            ].map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => navigate(t.r)}
                className="w-full min-h-[56px] px-4 flex items-center justify-between text-left"
              >
                <span>{t.label}</span>
                <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto space-y-2.5 pb-2">
          <button
            type="button"
            onClick={() => navigate('support-tickets')}
            className="w-full min-h-[50px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13.5px] font-bold"
          >
            View & Raise Support Tickets
          </button>
          <button
            type="button"
            onClick={() => navigate('concierge-chat')}
            className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" /> Start Live Chat
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const SupportTicketsScreen: React.FC = () => {
  const { state, addSupportTicket, navigate } = useApp();
  const [cat, setCat] = useState<'UPI Pending' | 'Card Dispute' | 'KYC / Limit'>('UPI Pending');
  const [note, setNote] = useState('');

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Support Tickets" subtitle="Track disputes & priority requests" />
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-3 space-y-4">
        <div className="bg-white rounded-[22px] p-4 border border-[#ECEFF4] space-y-3">
          <div className="flex justify-between text-[13px]">
            <b>Raise a new ticket</b>
            <span className="text-[11px] font-semibold text-[#646D80]">SLA &lt; 4 hrs</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['UPI Pending', 'Card Dispute', 'KYC / Limit'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`min-h-[44px] px-3.5 rounded-full text-[11.5px] font-bold ${
                  cat === c ? 'bg-[#0D1120] text-white' : 'bg-[#F3F5F8] text-[#334155]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Describe what happened (e.g. ₹2,400 debited at Blue Tokai, merchant didn’t receive)..."
            rows={2}
            className="w-full rounded-[14px] bg-[#F6F7F9] p-3 text-[12.5px] outline-none resize-none"
          />
          <button
            type="button"
            onClick={() => {
              addSupportTicket(cat, note);
              navigate('ticket-submitted');
            }}
            className="w-full min-h-[48px] rounded-full bg-[#0D1120] text-white text-[13px] font-bold"
          >
            + Submit Support Ticket
          </button>
        </div>

        <div>
          <div className="flex justify-between text-[13px] px-1 mb-2">
            <b>Your tickets</b>
            <span className="text-[11px] text-[#646D80]">{state.tickets.length} total</span>
          </div>
          <div className="bg-white rounded-[22px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
            {state.tickets.map((t) => (
              <div key={t.id} className="p-4">
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-[#646D80] font-semibold">{t.id} · {t.date}</span>
                  <span
                    className={`font-bold px-2 py-0.5 rounded-full ${
                      t.status === 'Resolved' ? 'bg-[#E7F6EF] text-[#14805A]' : 'bg-[#FEF3C7] text-[#92400E]'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <div className="text-[13px] font-bold text-[#0D1120]">{t.title}</div>
                <div className="text-[11px] text-[#646D80] mt-0.5">{t.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

/* Reusable clean confirmation / info card screen matching Figma's exact template */
export const SimpleFlowScreen: React.FC<{
  header: string;
  kicker: string;
  title: string;
  description: string;
  bigValue?: string;
  rows?: [string, string][];
  cta: string;
  ctaAction: () => void;
  successIcon?: boolean;
}> = ({ header, kicker, title, description, bigValue, rows, cta, ctaAction, successIcon }) => (
  <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
    <StatusBar />
    <ScreenHeader title={header} variant="compact" />
    <div className="flex-1 px-5 pt-4 flex flex-col">
      {successIcon && (
        <div className="w-10 h-10 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
      )}
      <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
        {kicker}
      </span>
      <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1 leading-tight">
        {title}
      </h2>
      <p className="text-[13px] text-[#646D80] mt-1.5 leading-relaxed">{description}</p>

      {(bigValue || rows) && (
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5 space-y-2.5">
          {bigValue && (
            <div className="text-[32px] font-extrabold text-[#0D1120] tabular-nums">{bigValue}</div>
          )}
          {rows?.map(([k, v], i) => (
            <div
              key={k}
              className={`flex justify-between gap-3 text-[13px] ${
                i === 0 && bigValue ? 'pt-3 border-t border-[#F0F2F6]' : ''
              }`}
            >
              <span className="text-[#646D80] font-medium">{k}</span>
              <span className="font-bold text-[#0D1120] text-right">{v}</span>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={ctaAction}
        className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold active:scale-[0.99]"
      >
        {cta}
      </button>
    </div>
    <BottomNav />
  </div>
);
