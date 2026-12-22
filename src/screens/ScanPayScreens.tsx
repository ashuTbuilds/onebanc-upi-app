import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flashlight,
  Upload,
  QrCode,
  ChevronRight,
  Lock,
  CheckCircle2,
  Share2,
  Users,
  PiggyBank,
  AlertCircle,
  HelpCircle,
  Delete,
  Check,
} from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { BottomNav } from '../components/ui/BottomNav';
import { QrGraphic, formatINR } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';

export const ScanQrScreen: React.FC = () => {
  const { navigate, goBack } = useApp();
  const [torch, setTorch] = useState(false);

  return (
    <div className="w-full h-full bg-[#090D1C] text-white flex flex-col relative overflow-hidden">
      <StatusBar tone="light" />
      <ScreenHeader
        title="Scan any UPI QR"
        variant="close"
        tone="dark"
        onBack={goBack}
        right={
          <button
            type="button"
            onClick={() => setTorch((t) => !t)}
            aria-label="Toggle flashlight"
            className={`w-[44px] h-[44px] rounded-full flex items-center justify-center border transition-colors ${
              torch ? 'bg-amber-400 text-[#0D1120] border-amber-300' : 'bg-white/10 text-white border-white/15'
            }`}
          >
            <Flashlight className="w-[18px] h-[18px]" />
          </button>
        }
      />

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <button
          type="button"
          onClick={() => navigate('pay-amount')}
          className="relative w-[240px] h-[240px] rounded-[30px] bg-white/5 border border-white/10 p-5 flex items-center justify-center shadow-2xl group active:scale-[0.98] transition-transform"
        >
          {/* Corner brackets */}
          <span className="absolute top-3 left-3 w-7 h-7 border-t-[3px] border-l-[3px] border-[#6EE7B7] rounded-tl-xl" />
          <span className="absolute top-3 right-3 w-7 h-7 border-t-[3px] border-r-[3px] border-[#6EE7B7] rounded-tr-xl" />
          <span className="absolute bottom-3 left-3 w-7 h-7 border-b-[3px] border-l-[3px] border-[#6EE7B7] rounded-bl-xl" />
          <span className="absolute bottom-3 right-3 w-7 h-7 border-b-[3px] border-r-[3px] border-[#6EE7B7] rounded-br-xl" />

          {/* Tilted Chaayos QR card matching Figma exactly */}
          <div className="w-[172px] bg-white rounded-[18px] p-3 flex flex-col items-center shadow-xl -rotate-2">
            <div className="w-full flex items-center justify-between text-[8px] font-extrabold tracking-wider text-[#525A6C] mb-1">
              <span>CHAAYOS</span>
              <span>UPI · BHIM</span>
            </div>
            <QrGraphic size={126} />
            <span className="text-[7.5px] font-medium text-[#646D80] mt-1">chaayos.cyberhub@okaxis</span>
          </div>

          {/* Animated laser scan bar */}
          <motion.div
            animate={{ y: [-62, 62, -62] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-5 right-5 h-[2.5px] rounded-full bg-[#6EE7B7] shadow-[0_0_22px_6px_rgba(110,231,183,0.45)] pointer-events-none"
          />
        </button>

        <p className="text-[12px] text-white/75 mt-5 flex items-center gap-2 font-medium">
          <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
          Scanning UPI QR · Tap frame to pay
        </p>

        <div className="flex items-center gap-3 mt-5">
          <button
            type="button"
            onClick={() => navigate('scan-upload')}
            className="min-h-[44px] px-4 rounded-full bg-white/10 border border-white/15 text-[12.5px] font-semibold flex items-center gap-2 hover:bg-white/15"
          >
            <Upload className="w-4 h-4" /> Upload QR
          </button>
          <button
            type="button"
            onClick={() => navigate('my-upi-qr')}
            className="min-h-[44px] px-4 rounded-full bg-white/10 border border-white/15 text-[12.5px] font-semibold flex items-center gap-2 hover:bg-white/15"
          >
            <QrCode className="w-4 h-4" /> My QR
          </button>
        </div>
      </div>

      {/* Last scanned merchant bar */}
      <div className="px-4 pb-2">
        <button
          type="button"
          onClick={() => navigate('pay-amount')}
          className="w-full min-h-[60px] rounded-[18px] bg-white/10 border border-white/12 px-3.5 flex items-center gap-3 text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-[12px] font-extrabold">
            CH
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-bold text-white truncate">Chaayos - CyberHub Gurugram</div>
            <div className="text-[11px] text-white/60">Last scanned · 2:14 PM</div>
          </div>
          <ChevronRight className="w-4 h-4 text-white/60" />
        </button>
      </div>

      <BottomNav active="scan" variant="dark" />
    </div>
  );
};

export const ScanUploadScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Upload a QR code" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          QR SCANNER
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Choose a QR image
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1.5 leading-relaxed">
          Photo access is not available in the demo. Use the sample QR to continue through Scan & Pay.
        </p>

        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5">
          <div className="text-[28px] font-extrabold text-[#0D1120]">Sample QR</div>
          <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#F0F2F6] text-[13px]">
            <span className="text-[#646D80] font-medium">Merchant</span>
            <span className="font-bold text-[#0D1120]">Chaayos · CyberHub</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('pay-amount')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Scan sample QR
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const PayAmountScreen: React.FC = () => {
  const { state, setLastPayAmount, navigate } = useApp();
  const [val, setVal] = useState(String(state.lastPayAmount || 1200));

  const press = (k: string) => {
    if (k === 'del') {
      setVal((p) => (p.length <= 1 ? '0' : p.slice(0, -1)));
      return;
    }
    if (k === '.' && val.includes('.')) return;
    setVal((p) => (p === '0' && k !== '.' ? k : p.length < 7 ? p + k : p));
  };

  const numeric = Math.max(0, Number(val) || 0);

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Pay via UPI"
        right={
          <button
            type="button"
            onClick={() => navigate('scan-qr')}
            aria-label="Re-scan"
            className="w-[44px] h-[44px] rounded-full bg-white border border-[#E5E9F0] flex items-center justify-center"
          >
            <QrCode className="w-4 h-4 text-[#0D1120]" />
          </button>
        }
      />

      <div className="flex-1 flex flex-col items-center px-5 pt-4">
        <div className="bg-white border border-[#E5E9F0] rounded-full px-3.5 py-2 flex items-center gap-2 shadow-xs">
          <div className="w-6 h-6 rounded-full bg-[#0D1120] text-white text-[9.5px] font-extrabold flex items-center justify-center">
            CH
          </div>
          <span className="text-[12px] font-bold text-[#0D1120]">Chaayos - CyberHub Gurugram</span>
        </div>

        <div className="text-[44px] font-extrabold tracking-tight text-[#0D1120] mt-5 tabular-nums">
          {formatINR(numeric)}
        </div>
        <p className="text-[11.5px] text-[#646D80] font-medium mt-1">
          From OneBanc Salary ••4821 ({formatINR(state.availableBalance)})
        </p>

        <div className="w-full max-w-[240px] h-[44px] rounded-full bg-white border border-[#E5E9F0] flex items-center justify-center text-[12px] font-semibold text-[#525A6C] mt-4">
          Team lunch at CyberHub
        </div>

        {/* Clean Keypad */}
        <div className="w-full grid grid-cols-3 gap-2.5 mt-auto mb-3">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => press(k)}
              className="h-[52px] rounded-[16px] bg-white border border-[#ECEFF4] text-[18px] font-bold text-[#0D1120] flex items-center justify-center active:bg-[#EAEEF3] shadow-2xs tabular-nums"
            >
              {k === 'del' ? <Delete className="w-5 h-5" /> : k}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setLastPayAmount(numeric || 1200);
            navigate('pay-confirm');
          }}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold mb-2 active:scale-[0.98]"
        >
          Pay {formatINR(numeric || 1200)}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const PayConfirmScreen: React.FC = () => {
  const { state, navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title=""
        right={
          <span className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#E7F6EF] text-[#14805A]">
            Verified merchant
          </span>
        }
      />
      <div className="flex-1 px-5 pt-6 flex flex-col">
        <div className="bg-white rounded-[26px] p-6 border border-[#ECEFF4] shadow-xs text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#0D1120] text-white text-[15px] font-extrabold flex items-center justify-center mx-auto mb-3">
            CH
          </div>
          <h2 className="text-[17px] font-extrabold text-[#0D1120]">
            Chaayos - CyberHub Gurugram
          </h2>
          <p className="text-[12px] text-[#646D80] mt-0.5">chaayos.cyberhub@okaxis</p>
          <div className="text-[38px] font-extrabold text-[#0D1120] tabular-nums mt-4">
            {formatINR(state.lastPayAmount)}
          </div>
          <p className="text-[11.5px] text-[#646D80] mt-1">Paying from OneBanc Salary ••4821</p>
        </div>

        <div className="mt-5 divide-y divide-[#ECEFF4] px-1 text-[13px]">
          <div className="py-3 flex justify-between">
            <span className="text-[#646D80]">Note</span>
            <span className="font-semibold text-[#0D1120]">Team lunch at CyberHub</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-[#646D80]">Available balance</span>
            <span className="font-bold text-[#0D1120] tabular-nums">{formatINR(state.availableBalance)}.00</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('pay-pin')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Proceed to pay {formatINR(state.lastPayAmount)}
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const PayPinScreen: React.FC<{ nextRoute?: 'pay-receipt' | 'send-money-receipt'; label?: string; amount?: number }> = ({
  nextRoute = 'pay-receipt',
  label = 'Chaayos - CyberHub',
  amount,
}) => {
  const { state, navigate, completeChaayosPayment } = useApp();
  const [pinLen, setPinLen] = useState(0);
  const amt = amount ?? state.lastPayAmount;

  const finishPay = () => {
    if (nextRoute === 'pay-receipt') completeChaayosPayment(amt);
    navigate(nextRoute);
  };

  const tap = (k: string) => {
    if (k === 'del') setPinLen((p) => Math.max(0, p - 1));
    else if (k === 'ok') finishPay();
    else {
      setPinLen((p) => {
        const next = Math.min(6, p + 1);
        if (next === 6) {
          window.setTimeout(finishPay, 220);
        }
        return next;
      });
    }
  };

  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="UPI PIN" />
      <div className="bg-white border-y border-[#E6EAF0] px-5 py-3 flex items-center justify-between">
        <div>
          <div className="text-[12.5px] font-bold text-[#0D1120]">Paying {label}</div>
          <div className="text-[11px] text-[#646D80]">Salary ••4821 · {formatINR(state.availableBalance)}.00</div>
        </div>
        <span className="text-[16px] font-extrabold text-[#0D1120] tabular-nums">{formatINR(amt)}</span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <p className="text-[14px] font-bold text-[#0D1120]">Enter 6-digit UPI PIN</p>
        <div className="flex items-center gap-3 mt-4">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className={`w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                i < pinLen ? 'bg-[#0D1120] border-[#0D1120]' : 'border-[#94A3B8] bg-transparent'
              }`}
            />
          ))}
        </div>
        <p className="text-[11px] text-[#646D80] mt-3 flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" /> Secured by NPCI 2FA (demo: tap ✓)
        </p>
      </div>

      <div className="px-4 pb-2 grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'].map((k) => (
          <button
            key={k}
            type="button"
            aria-label={k === 'del' ? 'Backspace' : k === 'ok' ? 'Submit PIN' : `Digit ${k}`}
            onClick={() => tap(k)}
            className={`h-[52px] rounded-[16px] flex items-center justify-center text-[18px] font-bold active:scale-95 transition-transform ${
              k === 'ok'
                ? 'bg-[#0D1120] text-white'
                : 'bg-white border border-[#ECEFF4] text-[#0D1120]'
            }`}
          >
            {k === 'del' ? <Delete className="w-5 h-5" /> : k === 'ok' ? <Check className="w-5 h-5" /> : k}
          </button>
        ))}
      </div>
      <BottomNav />
    </div>
  );
};

export const PayReceiptScreen: React.FC = () => {
  const { state, navigate, timeMode } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Receipt"
        variant="close"
        onBack={() => navigate(`home-${timeMode}`)}
        right={
          <button
            type="button"
            onClick={() => navigate('pay-share-receipt')}
            aria-label="Share receipt"
            className="w-[44px] h-[44px] rounded-full bg-white border border-[#E5E9F0] flex items-center justify-center"
          >
            <Share2 className="w-4 h-4 text-[#0D1120]" />
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 flex flex-col">
        <div className="bg-white rounded-[26px] p-6 border border-[#ECEFF4] shadow-xs text-center">
          <div className="w-12 h-12 rounded-full bg-[#E7F6EF] text-[#14805A] flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
            PAYMENT SUCCESSFUL
          </span>
          <div className="text-[38px] font-extrabold text-[#0D1120] tabular-nums mt-1">
            {formatINR(state.lastPayAmount)}
          </div>
          <div className="text-[14px] font-bold text-[#0D1120] mt-1">Chaayos - CyberHub Gurugram</div>
          <div className="text-[11.5px] text-[#646D80] mt-0.5">Today, 2:14 PM · Salary ••4821</div>

          {/* Ticket cutout perforated divider matching Figma Payment Success */}
          <div className="relative -mx-6 my-5 flex items-center">
            <span className="w-3.5 h-7 rounded-r-full bg-[#F6F7F9] shrink-0" />
            <div className="flex-1 border-t-[1.5px] border-dashed border-[#DCE2EC]" />
            <span className="w-3.5 h-7 rounded-l-full bg-[#F6F7F9] shrink-0" />
          </div>
          <div className="space-y-2 text-[12px]">
            <div className="flex justify-between">
              <span className="text-[#646D80]">UPI Ref (UTR)</span>
              <span className="font-bold text-[#0D1120] tabular-nums">435619820411</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#646D80]">Paid to</span>
              <span className="font-bold text-[#0D1120]">chaayos.cyberhub@okaxis</span>
            </div>
          </div>
        </div>

        <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mt-5 mb-2 px-1">
          NEXT BEST STEPS
        </p>
        <div className="bg-white rounded-[20px] border border-[#ECEFF4] divide-y divide-[#F0F2F6]">
          <button
            type="button"
            onClick={() => navigate('split-bill')}
            className="w-full min-h-[58px] px-4 flex items-center gap-3 text-left"
          >
            <div className="w-9 h-9 rounded-full bg-[#F3F5F8] flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-[#0D1120]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold text-[#0D1120]">Split ₹1,200 with 3 teammates</div>
              <div className="text-[11px] text-[#646D80]">₹300 each · Ananya, Kabir, Meera</div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
          </button>
          <button
            type="button"
            onClick={() => navigate('roundup-saved')}
            className="w-full min-h-[58px] px-4 flex items-center gap-3 text-left"
          >
            <div className="w-9 h-9 rounded-full bg-[#F3F5F8] flex items-center justify-center shrink-0">
              <PiggyBank className="w-4 h-4 text-[#0D1120]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold text-[#0D1120]">Round up ₹300 to Goa Trip</div>
              <div className="text-[11px] text-[#646D80]">Moves goal from 62% to 63%</div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate(`home-${timeMode}`)}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Done
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const PayShareReceiptScreen: React.FC = () => {
  const { state, navigate, timeMode } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Share payment receipt" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          PAYMENT RECEIPT
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1 leading-tight">
          Chaayos payment receipt
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1.5">
          Share the payment details using your device in the live app.
        </p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">
            {formatINR(state.lastPayAmount)}
          </div>
          <div className="flex justify-between pt-3 mt-3 border-t border-[#F0F2F6] text-[13px]">
            <span className="text-[#646D80]">Paid to</span>
            <span className="font-bold text-[#0D1120]">Chaayos · CyberHub</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate(`home-${timeMode}`)}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Done
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

/* ===========================
   FLOW 04: Payment Exceptions (3)
   =========================== */
export const PaymentFailedScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title="Payment Status"
        right={
          <button
            type="button"
            onClick={() => navigate('help-support')}
            aria-label="Help"
            className="w-[44px] h-[44px] rounded-full bg-white border border-[#E5E9F0] flex items-center justify-center"
          >
            <HelpCircle className="w-4 h-4 text-[#0D1120]" />
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 flex flex-col">
        <div className="bg-white rounded-[26px] p-6 border border-[#ECEFF4] shadow-xs text-center">
          <div className="w-12 h-12 rounded-full bg-[#FEE2E2] text-[#D13A3A] flex items-center justify-center mx-auto mb-3">
            <AlertCircle className="w-7 h-7" />
          </div>
          <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#D13A3A] uppercase">
            PAYMENT FAILED
          </span>
          <div className="text-[38px] font-extrabold text-[#0D1120] tabular-nums mt-1">₹1,450</div>
          <div className="flex items-center justify-center gap-2 mt-1.5">
            <span className="w-5 h-5 rounded-full bg-[#E23744] text-white text-[9px] font-extrabold flex items-center justify-center">z</span>
            <span className="text-[13.5px] font-bold text-[#0D1120]">Zomato - Hyperpure Gurugram</span>
          </div>
          <p className="text-[11.5px] text-[#646D80] mt-1">Bank server timed out · Salary ••4821</p>

          <div className="border-t border-dashed border-[#DCE2EC] mt-5 pt-4 space-y-2 text-[12px]">
            <div className="flex justify-between">
              <span className="text-[#646D80]">Debit status</span>
              <span className="font-bold text-[#0D1120]">No amount debited</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#646D80]">UPI Ref (UTR)</span>
              <span className="font-bold text-[#0D1120] tabular-nums">435619820199</span>
            </div>
          </div>
        </div>

        <p className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mt-5 mb-2 px-1">
          PENDING CONFIRMATION
        </p>
        <div className="bg-white rounded-[20px] p-4 border border-[#ECEFF4]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center font-bold text-sm">⚡</div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold text-[#0D1120]">DHBVN Electricity - Gurugram</div>
              <div className="text-[11px] text-[#646D80]">UTR 435609112840 · Checking with BBPS</div>
            </div>
            <span className="text-[13.5px] font-extrabold text-[#0D1120] tabular-nums">₹1,840</span>
          </div>
          <div className="flex justify-between text-[12px] pt-3 mt-3 border-t border-[#F0F2F6]">
            <span className="text-[#646D80]">Expected resolution</span>
            <span className="font-bold text-[#0D1120]">Within 30 minutes</span>
          </div>
        </div>

        <div className="mt-auto space-y-2.5 pb-2">
          <button
            type="button"
            onClick={() => navigate('payment-retry')}
            className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
          >
            Retry payment
          </button>
          <button
            type="button"
            onClick={() => navigate('support-tickets')}
            className="w-full min-h-[48px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13.5px] font-bold"
          >
            Raise support ticket
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const PaymentRetryScreen: React.FC = () => {
  const { navigate, retryZomatoPayment } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Retry Zomato payment" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          PAYMENT REVIEW
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Retry Zomato payment
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1.5 leading-relaxed">
          The previous attempt failed and no money was debited.
        </p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹1,450</div>
          <div className="flex justify-between pt-3 mt-3 border-t border-[#F0F2F6] text-[13px]">
            <span className="text-[#646D80]">Pay to</span>
            <span className="font-bold text-[#0D1120] text-right">Zomato · Hyperpure Gurugram</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            retryZomatoPayment();
            navigate('payment-retry-done');
          }}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Confirm demo retry
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export const PaymentRetryDoneScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Zomato payment complete" variant="compact" />
      <div className="flex-1 px-5 pt-4 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#14805A] uppercase">
          PAYMENT COMPLETE
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Payment sent to Zomato
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1.5">Your retry was successful in this demo.</p>
        <div className="bg-white rounded-[22px] p-5 border border-[#ECEFF4] shadow-xs mt-5">
          <div className="text-[36px] font-extrabold text-[#0D1120] tabular-nums">₹1,450</div>
          <div className="flex justify-between pt-3 mt-3 border-t border-[#F0F2F6] text-[13px]">
            <span className="text-[#646D80]">Paid to</span>
            <span className="font-bold text-[#0D1120] text-right">Zomato · Hyperpure Gurugram</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('transactions')}
          className="mt-auto mb-2 w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold"
        >
          Back to History
        </button>
      </div>
      <BottomNav />
    </div>
  );
};
