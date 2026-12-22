import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ScanFace,
  ShieldCheck,
  Snowflake,
  Lock,
  PiggyBank,
  TrendingUp,
  Award,
  QrCode,
  Users,
} from 'lucide-react';
import { StatusBar } from '../components/ui/StatusBar';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { Avatar, OneBancLogo } from '../components/ui/Avatar';
import { useApp } from '../state/AppContext';
import { USER_PROFILE } from '../data/mockData';

export const OnboardingSplash: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div
      className="w-full h-full flex flex-col"
      style={{ background: 'linear-gradient(180deg, #F9E6D2 0%, #FDF4EA 42%, #FFFFFF 100%)' }}
    >
      <StatusBar />
      <div className="flex-1 px-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.78, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="w-[96px] h-[96px] rounded-[28px] bg-white shadow-[0_14px_30px_-10px_rgba(13,17,32,0.14)] flex items-center justify-center mb-5 border border-white p-2 overflow-hidden"
        >
          <OneBancLogo size={78} showText />
        </motion.div>
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="text-[11px] font-bold px-3.5 py-1 rounded-full bg-white/90 border border-[#EDE2D4] text-[#9A5B22] mb-3"
        >
          #DemandMore
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="text-[36px] font-extrabold tracking-tight text-[#0D1120]"
        >
          OneBanc
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          className="text-[13.5px] text-[#5F687B] mt-2 max-w-[260px] leading-relaxed"
        >
          Your salary companion for every rupee — morning to evening.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32 }}
          className="mt-6 bg-white/90 border border-[#ECEAE6] rounded-full px-4 py-2.5 flex items-center gap-3 text-[11px] font-bold text-[#0D1120] shadow-xs"
        >
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F97316]" /> 9 AM Plan
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#0EA5E9]" /> 2 PM Pulse
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C2410C]" /> 5 PM Sunset
          </span>
        </motion.div>
      </div>

      <div className="px-6 pb-8 space-y-2.5">
        <button
          type="button"
          onClick={() => navigate('onboarding-rhythm')}
          className="w-full min-h-[54px] rounded-full bg-[#0D1120] text-white text-[14.5px] font-bold flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
        >
          Get started <ArrowRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => navigate('signin-faceid')}
          className="w-full min-h-[44px] rounded-full bg-white/80 border border-[#E6E0D8] text-[#0D1120] text-[13px] font-bold flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          <ScanFace className="w-4 h-4 text-[#14805A]" />
          Sign in with Face ID
        </button>
        <p className="text-[11px] text-[#646D80] text-center flex items-center justify-center gap-1.5 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#14805A]" />
          Gurugram · Salaried Neo-Bank · NPCI UPI
        </p>
      </div>
    </div>
  );
};

export const OnboardingRhythm: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F9FAFB] flex flex-col">
      <StatusBar />
      <div className="px-5 pt-2 flex items-center justify-between">
        <OneBancLogo size={34} />
        <button
          type="button"
          onClick={() => navigate('signin-faceid')}
          className="min-h-[44px] px-3 text-[13px] font-semibold text-[#646D80]"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 px-6 flex flex-col justify-center">
        <div className="bg-white rounded-[26px] p-5 border border-[#ECEFF4] shadow-[0_14px_34px_-16px_rgba(13,17,32,0.12)] mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase">
              DAILY RHYTHM
            </span>
            <span className="text-[11px] font-bold text-[#9A5B22]">#DemandMore</span>
          </div>
          <div className="space-y-4">
            {[
              { dot: '#F97316', t: '9:00 AM · Plan', d: 'Safe-to-spend & bill readiness', v: '₹1,240' },
              { dot: '#0EA5E9', t: '2:00 PM · Pulse', d: 'Live spend pace & split lunch', v: '50% used' },
              { dot: '#C2410C', t: '5:00 PM · Wrap', d: 'Golden-hour recap & round-up save', v: '+₹300', green: true },
            ].map((item) => (
              <div key={item.t} className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.dot }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-bold text-[#0D1120]">{item.t}</div>
                  <div className="text-[11px] text-[#646D80]">{item.d}</div>
                </div>
                <span
                  className={`text-[13px] font-extrabold tabular-nums ${
                    item.green ? 'text-[#14805A]' : 'text-[#0D1120]'
                  }`}
                >
                  {item.v}
                </span>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-[24px] font-extrabold tracking-tight text-[#0D1120] leading-tight">
          A banking home that moves with your day.
        </h2>
        <p className="text-[13px] text-[#646D80] mt-2.5 leading-relaxed">
          Plan your morning budget, track your afternoon pace, and sweep spare change into Goa Trip by 5 PM.
        </p>
      </div>

      <div className="px-6 pb-8 space-y-5">
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-6 h-1.5 rounded-full bg-[#0D1120]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
        </div>
        <button
          type="button"
          onClick={() => navigate('onboarding-upi')}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold active:scale-[0.98]"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export const OnboardingUpi: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F9FAFB] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title=""
        right={
          <button
            type="button"
            onClick={() => navigate('signin-faceid')}
            className="min-h-[44px] px-3 text-[13px] font-semibold text-[#646D80]"
          >
            Skip
          </button>
        }
      />
      <div className="flex-1 px-6 flex flex-col justify-center">
        <div className="bg-white rounded-[26px] p-5 border border-[#ECEFF4] shadow-[0_14px_34px_-16px_rgba(13,17,32,0.12)] mb-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase">
              INSTANT UPI & SPLITS
            </span>
            <span className="text-[10.5px] font-bold text-[#14805A] bg-[#E7F6EF] px-2.5 py-1 rounded-full">
              ⚡ 0.4s settle
            </span>
          </div>
          <div className="bg-[#F6F7F9] rounded-[18px] p-3.5 flex items-center gap-3">
            <Avatar initials="AK" size={38} />
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold text-[#0D1120]">Lunch at Burma Burma</div>
              <div className="text-[11px] text-[#646D80]">Split with Ananya & Kabir</div>
            </div>
            <span className="text-[14px] font-extrabold text-[#0D1120] tabular-nums">₹420</span>
          </div>
          <div className="flex items-center justify-between text-[12px] pt-1">
            <span className="flex items-center gap-2 text-[#334155] font-medium">
              <QrCode className="w-4 h-4 text-[#0D1120]" /> Scan any BharatQR or UPI ID
            </span>
            <span className="font-bold text-[#14805A]">Zero fee</span>
          </div>
          <div className="flex items-center justify-between text-[12px]">
            <span className="flex items-center gap-2 text-[#334155] font-medium">
              <Users className="w-4 h-4 text-[#0D1120]" /> One-tap split & polite nudges
            </span>
            <span className="font-semibold text-[#646D80]">Auto-track</span>
          </div>
        </div>
        <h2 className="text-[24px] font-extrabold tracking-tight text-[#0D1120] leading-tight">
          Pay anyone, split effortlessly.
        </h2>
        <p className="text-[13px] text-[#646D80] mt-2.5 leading-relaxed">
          Scan merchant QRs in milliseconds, settle dinner splits in chat, and keep every rupee accounted for.
        </p>
      </div>
      <div className="px-6 pb-8 space-y-5">
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-6 h-1.5 rounded-full bg-[#0D1120]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
        </div>
        <button
          type="button"
          onClick={() => navigate('onboarding-wealth')}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold active:scale-[0.98]"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export const OnboardingWealth: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F9FAFB] flex flex-col">
      <StatusBar />
      <ScreenHeader
        title=""
        right={
          <button
            type="button"
            onClick={() => navigate('signin-faceid')}
            className="min-h-[44px] px-3 text-[13px] font-semibold text-[#646D80]"
          >
            Skip
          </button>
        }
      />
      <div className="flex-1 px-6 flex flex-col justify-center">
        <div className="bg-white rounded-[26px] p-5 border border-[#ECEFF4] shadow-[0_14px_34px_-16px_rgba(13,17,32,0.12)] mb-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase">
              AUTO-WEALTH
            </span>
            <span className="text-[10.5px] font-bold text-[#9A5B22] bg-[#FEF3C7] px-2.5 py-1 rounded-full">
              From ₹100
            </span>
          </div>
          {[
            { icon: <PiggyBank className="w-4 h-4" />, t: 'Piggy Bank Vault', d: 'Round up UPI spends automatically', v: '+₹420/wk', green: true },
            { icon: <TrendingUp className="w-4 h-4" />, t: 'Direct Mutual Funds & SIP', d: '0% commission · Nifty 50 & ELSS', v: '14.2% p.a.' },
            { icon: <Award className="w-4 h-4" />, t: '24K Gold & 999 Silver', d: 'Insured vault · Sell anytime', v: '99.9% Pure' },
          ].map((x) => (
            <div key={x.t} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F3F5F8] flex items-center justify-center text-[#0D1120] shrink-0">
                {x.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#0D1120]">{x.t}</div>
                <div className="text-[11px] text-[#646D80]">{x.d}</div>
              </div>
              <span className={`text-[11.5px] font-extrabold shrink-0 ${x.green ? 'text-[#14805A]' : 'text-[#0D1120]'}`}>
                {x.v}
              </span>
            </div>
          ))}
        </div>
        <h2 className="text-[24px] font-extrabold tracking-tight text-[#0D1120] leading-tight">
          Grow spare change into real wealth.
        </h2>
        <p className="text-[13px] text-[#646D80] mt-2.5 leading-relaxed">
          Sweep daily UPI round-ups into your Piggy Bank, start zero-commission SIPs, or buy 24K Gold & Silver in seconds.
        </p>
      </div>
      <div className="px-6 pb-8 space-y-5">
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-6 h-1.5 rounded-full bg-[#0D1120]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
        </div>
        <button
          type="button"
          onClick={() => navigate('onboarding-security')}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold active:scale-[0.98]"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export const OnboardingSecurity: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="w-full h-full bg-[#F9FAFB] flex flex-col">
      <StatusBar />
      <ScreenHeader title="" right={<OneBancLogo size={32} />} />
      <div className="flex-1 px-6 flex flex-col justify-center">
        <div className="bg-[#0D1120] text-white rounded-[26px] p-5 shadow-xl mb-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-bold px-2.5 py-1 rounded-full bg-white/10 text-[#6EE7B7] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> RBI-Regulated Partner Bank
            </span>
            <span className="text-[10px] font-bold text-white/55 tracking-widest">256-BIT</span>
          </div>
          {[
            { icon: <ScanFace className="w-4 h-4 text-[#6EE7B7]" />, t: 'Face ID & SIM Binding', d: 'Only your trusted device can approve' },
            { icon: <Snowflake className="w-4 h-4 text-[#7DD3FC]" />, t: 'Instant Card Freeze', d: 'Lock or set daily caps in one tap' },
            { icon: <Lock className="w-4 h-4 text-[#A5B4FC]" />, t: 'DICGC Insured up to ₹5 Lakh', d: 'Zero hidden fees, zero spam calls' },
          ].map((x) => (
            <div key={x.t} className="flex items-center gap-3 pt-1">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                {x.icon}
              </div>
              <div>
                <div className="text-[13px] font-bold text-white">{x.t}</div>
                <div className="text-[11px] text-white/65">{x.d}</div>
              </div>
            </div>
          ))}
        </div>
        <h2 className="text-[24px] font-extrabold tracking-tight text-[#0D1120] leading-tight">
          Your money, guarded 24/7.
        </h2>
        <p className="text-[13px] text-[#646D80] mt-2.5 leading-relaxed">
          Bank-grade encryption, instant spend alerts, and total control over every card and UPI limit.
        </p>
      </div>
      <div className="px-6 pb-8 space-y-5">
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-6 h-1.5 rounded-full bg-[#0D1120]" />
        </div>
        <button
          type="button"
          onClick={() => navigate('signin-faceid')}
          className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          Get Started <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export const SignInFaceId: React.FC = () => {
  const { navigate, showToast } = useApp();
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="" right={<OneBancLogo size={32} />} />
      <div className="flex-1 px-6 pt-6 flex flex-col">
        <h1 className="text-[26px] font-extrabold tracking-tight text-[#0D1120]">
          Welcome back, Riya
        </h1>
        <p className="text-[12.5px] text-[#646D80] font-medium mt-1">
          OneBanc Salary ••4821 · {USER_PROFILE.phone}
        </p>

        <div className="bg-white rounded-[26px] p-6 border border-[#ECEFF4] shadow-xs mt-7 text-center">
          <div className="w-14 h-14 rounded-full bg-[#F3F5F8] flex items-center justify-center mx-auto mb-3.5 text-[#0D1120]">
            <ScanFace className="w-7 h-7" strokeWidth={1.8} />
          </div>
          <div className="text-[15px] font-extrabold text-[#0D1120]">Unlock with Face ID</div>
          <div className="text-[12px] text-[#646D80] mt-1 mb-5">
            Fastest way into your daily dashboard
          </div>
          <button
            type="button"
            onClick={() => {
              showToast('Face ID verified — welcome back Riya!');
              navigate('home-9am');
            }}
            className="w-full min-h-[50px] rounded-full bg-[#0D1120] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <ScanFace className="w-4 h-4" /> Sign in with Face ID
          </button>
        </div>

        <div className="mt-6 space-y-2.5">
          <p className="text-[11.5px] font-semibold text-[#646D80]">Or sign in with mobile OTP</p>
          <div className="h-[48px] bg-white rounded-[14px] border border-[#E5E9F0] px-4 flex items-center gap-2 text-[14px] font-semibold text-[#0D1120] tabular-nums">
            <span className="text-[#646D80]">+91</span>
            <span>98104 22190</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('signin-otp')}
            className="w-full min-h-[48px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13.5px] font-bold active:scale-[0.98]"
          >
            Send OTP instead
          </button>
        </div>

        <p className="mt-auto pb-8 text-center text-[11px] text-[#646D80]">
          Secured with SIM binding on {USER_PROFILE.phone}
        </p>
      </div>
    </div>
  );
};

export const SignInOtp: React.FC = () => {
  const { navigate } = useApp();
  const [digits, setDigits] = React.useState(['4', '8', '2', '1', '9', '0']);
  return (
    <div className="w-full h-full bg-[#F6F7F9] flex flex-col">
      <StatusBar />
      <ScreenHeader title="Mobile verification" variant="compact" />
      <div className="flex-1 px-6 pt-6 flex flex-col">
        <span className="text-[10.5px] font-extrabold tracking-[0.09em] text-[#646D80] uppercase">
          SECURE SIGN-IN
        </span>
        <h2 className="text-[26px] font-extrabold tracking-tight text-[#0D1120] mt-1">
          Verify your mobile
        </h2>
        <p className="text-[13px] text-[#646D80] mt-1.5">
          We sent a 6-digit code to {USER_PROFILE.phone}.
        </p>

        <div className="grid grid-cols-6 gap-2 mt-6">
          {digits.map((d, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setDigits(['4', '8', '2', '1', '9', '0'])}
              className="h-[52px] rounded-[14px] bg-white border border-[#DCE2EC] text-[18px] font-extrabold text-[#0D1120] flex items-center justify-center tabular-nums"
            >
              {d}
            </button>
          ))}
        </div>
        <p className="text-[11.5px] text-[#646D80] mt-3">
          No text entry is needed in this prototype.
        </p>

        <div className="mt-auto pb-8 space-y-2.5">
          <button
            type="button"
            onClick={() => navigate('home-9am')}
            className="w-full min-h-[52px] rounded-full bg-[#0D1120] text-white text-[14px] font-bold active:scale-[0.98]"
          >
            Verify demo code
          </button>
          <button
            type="button"
            onClick={() => navigate('signin-faceid')}
            className="w-full min-h-[48px] rounded-full bg-white border border-[#DCE2EC] text-[#0D1120] text-[13.5px] font-bold"
          >
            Use Face ID instead
          </button>
        </div>
      </div>
    </div>
  );
};
