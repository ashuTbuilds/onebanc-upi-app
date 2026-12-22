import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Clock,
  RotateCcw,
  SlidersHorizontal,
  X,
  ChevronRight,
  Columns2,
} from 'lucide-react';
import { AppProvider, useApp } from './state/AppContext';
import { formatINR } from './components/ui/Avatar';
import { APPROACH_NOTE } from './data/mockData';
import { RouteId, TimeMode } from './types';

// Real interactive coded screen modules (ALL 16 flows!)
import {
  OnboardingSplash,
  OnboardingRhythm,
  OnboardingUpi,
  OnboardingWealth,
  OnboardingSecurity,
  SignInFaceId,
  SignInOtp,
} from './screens/OnboardingScreens';
import {
  HomeDashboard,
  SetLimitScreen,
  LimitSavedScreen,
  WhyInsightScreen,
} from './screens/HomeScreens';
import {
  ScanQrScreen,
  ScanUploadScreen,
  PayAmountScreen,
  PayConfirmScreen,
  PayPinScreen,
  PayReceiptScreen,
  PayShareReceiptScreen,
  PaymentFailedScreen,
  PaymentRetryScreen,
  PaymentRetryDoneScreen,
} from './screens/ScanPayScreens';
import {
  ContactsListScreen,
  ContactThreadAnanya,
  SendMoneyScreen,
  SendMoneyPinScreen,
  SendMoneyReceiptScreen,
  PayMobileScreen,
  PayMobileOwnScreen,
  ContactDetailCard,
  BankTransferScreen,
  BankTransferReviewScreen,
  BankTransferReceiptScreen,
  SplitBillScreen,
  SplitReceiptScreen,
  SplitRequestsSentScreen,
  SplitGroupChaayosScreen,
  RequestMoneyScreen,
  RequestSentScreen,
} from './screens/PeopleSplitScreens';
import {
  TransactionsScreen,
  TxDetailScreen,
  InsightsScreen,
} from './screens/InsightsScreens';
import {
  CardsBalanceScreen,
  AccountBalanceScreen,
  StatementScreen,
  LinkBankScreen,
  CardDetailsScreen,
  UpiLiteScreen,
  ProfileScreen,
  MyUpiQrScreen,
  UpiAutopayScreen,
} from './screens/CardsProfileScreens';
import {
  SavingsGoalsScreen,
  NewGoalScreen,
  GoaTripGoalScreen,
  RoundupSavedScreen,
  WealthHubScreen,
  PiggyBankScreen,
  MutualFundsScreen,
  BuyMutualFundScreen,
  FixedDepositScreen,
  MetalBuyScreen,
  MetalCoinScreen,
} from './screens/SavingsWealthScreens';
import {
  BillsHubScreen,
  ElectricityBillScreen,
  MobileRechargeScreen,
  TravelHubScreen,
  BookTicketScreen,
  TrainsScreen,
  MetroQrScreen,
  MetroQrPassScreen,
  FlightsScreen,
  UpdatesScreen,
  RewardsScreen,
  ScratchWinScreen,
  ReferEarnScreen,
  HelpSupportScreen,
  SupportTicketsScreen,
  SimpleFlowScreen,
} from './screens/BillsTravelMoreScreens';
import {
  EditCardLimitScreen,
  EditGoaSipScreen,
  NewMandateScreen,
  ConciergeChatScreen,
  BillerFormScreen,
  ContactActionScreen,
  TravelQuickScreen,
} from './screens/InteractiveSubScreens';

// Maps every real coded route to its exact original Figma PNG for live side-by-side comparison!
const FIGMA_REF_BY_ROUTE: Partial<Record<RouteId, string>> = {
  'onboarding-splash': '107.png',
  'onboarding-rhythm': '128.png',
  'onboarding-upi': '105.png',
  'onboarding-wealth': '074.png',
  'onboarding-security': '096.png',
  'signin-faceid': '060.png',
  'signin-otp': '126.png',
  'home-default': '055.png',
  'home-9am': '003.png',
  'home-2pm': '001.png',
  'home-5pm': '002.png',
  'home-8pm': '002.png',
  'home-set-limit': '098.png',
  'home-limit-saved': '035.png',
  'home-why-insight': '129.png',
  'scan-qr': '078.png',
  'scan-upload': '125.png',
  'pay-amount': '093.png',
  'pay-confirm': '094.png',
  'pay-pin': '043.png',
  'pay-receipt': '071.png',
  'pay-share-receipt': '102.png',
  'payment-failed': '070.png',
  'payment-retry': '087.png',
  'payment-retry-done': '130.png',
  'contacts-list': '073.png',
  'contact-thread-ananya': '072.png',
  'send-money': '097.png',
  'send-money-pin': '012.png',
  'send-money-receipt': '011.png',
  'pay-mobile': '069.png',
  'pay-mobile-own': '025.png',
  'contact-meera': '030.png',
  'contact-rohan': '031.png',
  'contact-aarav': '029.png',
  'bank-transfer': '068.png',
  'bank-transfer-review': '028.png',
  'bank-transfer-receipt': '090.png',
  'split-bill': '108.png',
  'split-receipt': '110.png',
  'split-requests-sent': '109.png',
  'split-group-chaayos': '023.png',
  'request-ananya': '086.png',
  'request-ananya-sent': '010.png',
  'request-kabir': '085.png',
  'request-kabir-sent': '058.png',
  transactions: '121.png',
  'tx-detail-chaayos': '119.png',
  'tx-detail-blinkit': '116.png',
  'tx-detail-swiggy': '117.png',
  insights: '106.png',
  'cards-balance': '022.png',
  'account-balance': '024.png',
  statement: '009.png',
  'statement-preview': '111.png',
  'link-bank': '059.png',
  'bank-linked': '013.png',
  'card-details': '021.png',
  'debit-details-masked': '036.png',
  'set-card-pin': '099.png',
  'edit-card-limit': '039.png',
  'upi-lite': '122.png',
  'upi-lite-added': '123.png',
  profile: '077.png',
  'my-upi-qr': '066.png',
  'share-upi-qr': '101.png',
  'upi-autopay': '061.png',
  'new-autopay': '067.png',
  'savings-goals': '091.png',
  'new-goal': '032.png',
  'goal-created': '092.png',
  'goal-goa': '050.png',
  'edit-goa-sip': '038.png',
  'roundup-saved': '089.png',
  'goal-goa-updated': '051.png',
  'goal-emergency': '042.png',
  'wealth-hub': '127.png',
  'piggy-bank': '075.png',
  'piggy-bank-added': '076.png',
  'mutual-funds': '064.png',
  'buy-mutual-fund': '020.png',
  'confirm-mf-order': '027.png',
  'mf-order-confirmed': '057.png',
  'mf-onetime-placed': '065.png',
  'fixed-deposit': '046.png',
  'fd-opened': '047.png',
  'gold-buy': '004.png',
  'gold-added': '053.png',
  'silver-buy': '019.png',
  'silver-added': '104.png',
  'gold-coin': '006.png',
  'gold-coin-ordered': '052.png',
  'silver-coin': '008.png',
  'silver-coin-ordered': '103.png',
  'bills-hub': '079.png',
  'bill-electricity': '040.png',
  'bill-receipt': '041.png',
  'mobile-recharge': '062.png',
  'recharge-done': '082.png',
  'bill-broadband': '017.png',
  'bill-creditcard': '033.png',
  'bill-fastag': '045.png',
  'bill-dth': '034.png',
  'travel-hub': '114.png',
  'book-ticket': '016.png',
  'metro-qr': '037.png',
  'metro-qr-pass': '015.png',
  flights: '048.png',
  'flight-confirmed': '049.png',
  trains: '056.png',
  'train-confirmed': '115.png',
  'bus-tickets': '018.png',
  'movie-ticket': '063.png',
  events: '044.png',
  updates: '124.png',
  rewards: '088.png',
  'scratch-win': '095.png',
  'bill-bonus': '014.png',
  'refer-earn': '084.png',
  'share-invite': '100.png',
  'help-support': '054.png',
  'support-tickets': '112.png',
  'ticket-submitted': '113.png',
  'concierge-chat': '026.png',
};

const ActiveScreenRenderer: React.FC = () => {
  const { state, route, navigate, timeMode } = useApp();
  const goa = state.goals.find((g) => g.id === 'goa') ?? { saved: 31000, target: 50000, weeklySip: 1500 };
  const emerg = state.goals.find((g) => g.id === 'emergency') ?? { saved: 93000, target: 120000 };

  switch (route) {
    // 01 Onboarding & sign-in
    case 'onboarding-splash': return <OnboardingSplash />;
    case 'onboarding-rhythm': return <OnboardingRhythm />;
    case 'onboarding-upi': return <OnboardingUpi />;
    case 'onboarding-wealth': return <OnboardingWealth />;
    case 'onboarding-security': return <OnboardingSecurity />;
    case 'signin-faceid': return <SignInFaceId />;
    case 'signin-otp': return <SignInOtp />;

    // 02 Home & daily check-ins
    case 'home-default': return <HomeDashboard mode="default" />;
    case 'home-9am': return <HomeDashboard mode="9am" />;
    case 'home-2pm': return <HomeDashboard mode="2pm" />;
    case 'home-5pm': return <HomeDashboard mode="5pm" />;
    case 'home-8pm': return <HomeDashboard mode="8pm" />;
    case 'home-set-limit': return <SetLimitScreen />;
    case 'home-limit-saved': return <LimitSavedScreen />;
    case 'home-why-insight': return <WhyInsightScreen />;

    // 03 Scan & pay
    case 'scan-qr': return <ScanQrScreen />;
    case 'scan-upload': return <ScanUploadScreen />;
    case 'pay-amount': return <PayAmountScreen />;
    case 'pay-confirm': return <PayConfirmScreen />;
    case 'pay-pin': return <PayPinScreen />;
    case 'pay-receipt': return <PayReceiptScreen />;
    case 'pay-share-receipt': return <PayShareReceiptScreen />;

    // 04 Payment exceptions
    case 'payment-failed': return <PaymentFailedScreen />;
    case 'payment-retry': return <PaymentRetryScreen />;
    case 'payment-retry-done': return <PaymentRetryDoneScreen />;

    // 05 Send money & contacts
    case 'contacts-list': return <ContactsListScreen />;
    case 'contact-thread-ananya': return <ContactThreadAnanya />;
    case 'send-money': return <SendMoneyScreen />;
    case 'send-money-pin': return <SendMoneyPinScreen />;
    case 'send-money-receipt': return <SendMoneyReceiptScreen />;
    case 'pay-mobile': return <PayMobileScreen />;
    case 'pay-mobile-own': return <PayMobileOwnScreen />;
    case 'contact-meera':
      return <ContactActionScreen initials="MN" name="Meera Nair" upiId="meera@paytm" phone="+91 98100 55821" />;
    case 'contact-rohan':
      return <ContactActionScreen initials="RM" name="Rohan Malhotra" upiId="rohan.m@oksbi" phone="+91 99104 77102" />;
    case 'contact-aarav':
      return <ContactActionScreen initials="AA" name="Aarav" upiId="aarav.s@okaxis" phone="+91 98109 33214" />;
    case 'bank-transfer': return <BankTransferScreen />;
    case 'bank-transfer-review': return <BankTransferReviewScreen />;
    case 'bank-transfer-receipt': return <BankTransferReceiptScreen />;

    // 06 Request & split
    case 'split-bill': return <SplitBillScreen />;
    case 'split-receipt': return <SplitReceiptScreen />;
    case 'split-requests-sent': return <SplitRequestsSentScreen />;
    case 'split-group-chaayos': return <SplitGroupChaayosScreen />;
    case 'request-ananya': return <RequestMoneyScreen person="ananya" />;
    case 'request-ananya-sent': return <RequestSentScreen person="ananya" />;
    case 'request-kabir': return <RequestMoneyScreen person="kabir" />;
    case 'request-kabir-sent': return <RequestSentScreen person="kabir" />;

    // 07 Transactions & insights
    case 'transactions': return <TransactionsScreen />;
    case 'tx-detail-chaayos': return <TxDetailScreen txId="tx-chaayos" />;
    case 'tx-detail-blinkit': return <TxDetailScreen txId="tx-blinkit" />;
    case 'tx-detail-swiggy': return <TxDetailScreen txId="tx-swiggy" />;
    case 'tx-detail-ananya': return <TxDetailScreen txId="tx-ananya" />;
    case 'tx-detail-dhbvn': return <TxDetailScreen txId="tx-dhbvn" />;
    case 'insights': return <InsightsScreen />;

    // 08 Accounts, cards & UPI Lite
    case 'cards-balance': return <CardsBalanceScreen />;
    case 'account-balance': return <AccountBalanceScreen />;
    case 'statement': return <StatementScreen />;
    case 'statement-preview':
      return <SimpleFlowScreen header="Statement preview" kicker="DECEMBER STATEMENT" title="Account statement" description="Preview the December statement for your OneBanc Salary account." rows={[['Account', 'OneBanc Salary ••4821'], ['Credits', '+₹4,300'], ['Debits', '−₹24,800']]} cta="Back to Statement" ctaAction={() => navigate('statement')} />;
    case 'link-bank': return <LinkBankScreen />;
    case 'bank-linked':
      return <SimpleFlowScreen header="Linked accounts" kicker="UPI READY" title="HDFC account linked" description="Your HDFC Savings account is now ready to use for UPI payments." rows={[['Account', 'HDFC Savings ••9104'], ['IFSC', 'HDFC0000240']]} cta="Back to Cards & Balance" ctaAction={() => navigate('cards-balance')} successIcon />;
    case 'card-details': return <CardDetailsScreen />;
    case 'debit-details-masked':
      return <SimpleFlowScreen header="Debit card details preview" kicker="CARD SECURITY" title="Debit card details" description="Sensitive card details stay masked in this demo." bigValue="•••• 9042" rows={[['Card network', 'RuPay Select']]} cta="Back to Card Details" ctaAction={() => navigate('card-details')} />;
    case 'set-card-pin':
      return <SimpleFlowScreen header="Set debit card PIN" kicker="CARD SECURITY" title="Set your debit card PIN" description="This is a demo. Never enter your real card PIN." bigValue="••••" rows={[['Card', 'RuPay Select ••9042']]} cta="Save demo PIN" ctaAction={() => navigate('card-details')} />;
    case 'edit-card-limit': return <EditCardLimitScreen />;
    case 'upi-lite': return <UpiLiteScreen />;
    case 'upi-lite-added':
      return <SimpleFlowScreen header="UPI Lite" kicker="TOP-UP COMPLETE" title="Added to UPI Lite" description="Your wallet is ready for eligible PIN-less payments." bigValue={`+${formatINR(state.lastUpiLiteTopUp)}`} rows={[['Updated wallet balance', formatINR(state.upiLiteBalance)], ['From', 'Salary ••4821']]} cta="Back to Cards & Balance" ctaAction={() => navigate('cards-balance')} successIcon />;

    // 09 Profile & settings
    case 'profile': return <ProfileScreen />;
    case 'my-upi-qr': return <MyUpiQrScreen />;
    case 'share-upi-qr':
      return <SimpleFlowScreen header="Share my UPI QR" kicker="UPI COLLECTION" title="Share your UPI details" description="Use this UPI ID to receive a payment in the live app." rows={[['UPI ID', 'riya@onebanc']]} cta="Back to My QR" ctaAction={() => navigate('my-upi-qr')} />;
    case 'upi-autopay': return <UpiAutopayScreen />;
    case 'new-autopay': return <NewMandateScreen />;

    // 10 Savings & round-ups
    case 'savings-goals': return <SavingsGoalsScreen />;
    case 'new-goal': return <NewGoalScreen />;
    case 'goal-created':
      return <SimpleFlowScreen header="Savings & Goals" kicker="NEW GOAL ACTIVE" title={state.lastGoalCreated.name} description="Your savings goal is ready. Daily UPI round-ups are enabled." bigValue={formatINR(state.lastGoalCreated.target)} rows={[['Target date', state.lastGoalCreated.date], ['Saved so far', '₹0'], ['Round-up time', '5:00 PM']]} cta="Back to Savings & Goals" ctaAction={() => navigate('savings-goals')} successIcon />;
    case 'goal-goa': return <GoaTripGoalScreen />;
    case 'edit-goa-sip': return <EditGoaSipScreen />;
    case 'roundup-saved': return <RoundupSavedScreen />;
    case 'goal-goa-updated':
      return <SimpleFlowScreen header="Goa Trip" kicker="GOAL UPDATED" title="Goa Trip" description="Your round-up is now included in your goal balance." bigValue={formatINR(goa.saved)} rows={[['Target', formatINR(goa.target)], ['Progress', `${Math.round((goa.saved / goa.target) * 100)}%`], ['Target date', 'February 2027']]} cta="Back to Home" ctaAction={() => navigate(`home-${timeMode}`)} />;
    case 'goal-emergency':
      return <SimpleFlowScreen header="Emergency fund goal" kicker="SAVINGS GOAL" title="Emergency Fund" description="Your buffer for unexpected expenses." bigValue={`${formatINR(emerg.saved)} saved`} rows={[['Target', formatINR(emerg.target)], ['Progress', `${Math.round((emerg.saved / emerg.target) * 100)}%`]]} cta="Back to Goals" ctaAction={() => navigate('savings-goals')} />;

    // 11 Wealth, funds & deposits
    case 'wealth-hub': return <WealthHubScreen />;
    case 'piggy-bank': return <PiggyBankScreen />;
    case 'piggy-bank-added':
      return <SimpleFlowScreen header="Piggy Bank Vault" kicker="TOP-UP COMPLETE" title="Added to Piggy Bank" description="Your spare-change vault balance has been updated." bigValue={`+${formatINR(state.lastPiggyTopUp)}`} rows={[['Updated vault balance', formatINR(state.piggyBankBalance)], ['From', 'Salary ••4821']]} cta="Back to Wealth Hub" ctaAction={() => navigate('wealth-hub')} successIcon />;
    case 'mutual-funds': return <MutualFundsScreen />;
    case 'buy-mutual-fund': return <BuyMutualFundScreen />;
    case 'confirm-mf-order':
      return <SimpleFlowScreen header="Confirm Order" kicker="MONTHLY SIP · ZERO FEE" title={state.lastMfOrder.name} description="Review & authorize via OneBanc Instant UPI AutoPay." bigValue={formatINR(state.lastMfOrder.amount)} rows={[['Order Type', 'Direct Growth · Monthly'], ['Custody / Vault', 'SEBI & BSE Star MF'], ['Account', 'OneBanc Salary ••4821']]} cta="Confirm & Pay" ctaAction={() => navigate('mf-order-confirmed')} />;
    case 'mf-order-confirmed':
      return <SimpleFlowScreen header="Order Confirmed" kicker="SIP ACTIVE · NEXT 5TH JAN" title={state.lastMfOrder.name} description="You can track allotment from your Wealth Hub." bigValue={formatINR(state.lastMfOrder.amount)} rows={[['Order ID', 'OB-INV-849201'], ['Account', 'OneBanc Salary ••4821'], ['Status', 'Settled']]} cta="View Wealth Hub" ctaAction={() => navigate('wealth-hub')} successIcon />;
    case 'mf-onetime-placed':
      return <SimpleFlowScreen header="Mutual fund order placed" kicker="ORDER PLACED" title="Mutual fund order placed" description="You can track allotment from your Wealth Hub." bigValue={formatINR(state.lastMfOrder.amount)} rows={[['Order type', 'One-time purchase']]} cta="Back to Wealth Hub" ctaAction={() => navigate('wealth-hub')} />;
    case 'fixed-deposit': return <FixedDepositScreen />;
    case 'fd-opened':
      return <SimpleFlowScreen header="Fixed deposit opened" kicker="DEPOSIT ACTIVE" title="Fixed deposit opened" description="Your deposit is now visible in your wealth hub." bigValue={formatINR(state.lastFdOrder.amount)} rows={[['Tenure', `${state.lastFdOrder.tenure} months`], ['Rate', `${state.lastFdOrder.rate} p.a.`], ['Maturity', formatINR(state.lastFdOrder.maturity)]]} cta="Back to Wealth Hub" ctaAction={() => navigate('wealth-hub')} />;

    // 12 Gold & silver
    case 'gold-buy': return <MetalBuyScreen metal="gold" />;
    case 'gold-added':
      return <SimpleFlowScreen header="Gold purchase complete" kicker="VAULT UPDATED" title="24K Gold updated" description="Your digital gold is held in the insured vault." bigValue={formatINR(state.lastGoldOrder.total)} rows={[['Metal', '24K Gold'], ['Added', `${state.lastGoldOrder.weight}g`], ['Vault balance', `${state.goldGrams}g`]]} cta="Back to Gold" ctaAction={() => navigate('gold-buy')} successIcon />;
    case 'silver-buy': return <MetalBuyScreen metal="silver" />;
    case 'silver-added':
      return <SimpleFlowScreen header="Silver purchase complete" kicker="VAULT UPDATED" title="999 Silver updated" description="Your digital silver is held in the insured vault." bigValue={formatINR(state.lastGoldOrder.total)} rows={[['Metal', '999 Silver'], ['Added', `${state.lastGoldOrder.weight}g`], ['Vault balance', `${state.silverGrams}g`]]} cta="Back to Silver" ctaAction={() => navigate('silver-buy')} successIcon />;
    case 'gold-coin': return <MetalCoinScreen metal="gold" />;
    case 'gold-coin-ordered':
      return <SimpleFlowScreen header="Gold coin order confirmed" kicker="ORDER CONFIRMED" title="Gold coin ordered" description="Your coin will be shipped with insured delivery." bigValue={formatINR(state.lastGoldOrder.total)} rows={[['Coin', `${state.lastGoldOrder.weight} g · 24K Gold`]]} cta="Back to Gold" ctaAction={() => navigate('gold-buy')} />;
    case 'silver-coin': return <MetalCoinScreen metal="silver" />;
    case 'silver-coin-ordered':
      return <SimpleFlowScreen header="Silver coin order confirmed" kicker="ORDER CONFIRMED" title="Silver coin ordered" description="Your coin will be shipped with insured delivery." bigValue={formatINR(state.lastGoldOrder.total)} rows={[['Coin', `${state.lastGoldOrder.weight} g · 999 Silver`]]} cta="Back to Silver" ctaAction={() => navigate('silver-buy')} />;

    // 13 Bills & mobile recharge
    case 'bills-hub': return <BillsHubScreen />;
    case 'bill-electricity': return <ElectricityBillScreen />;
    case 'bill-receipt':
      return <SimpleFlowScreen header="Bill receipt" kicker="BILL PAID" title="Electricity bill paid" description="Your payment for the DLF Phase 3 Flat has been recorded." bigValue="₹2,140" rows={[['Biller', 'DHBVN'], ['Consumer account', '8821049302'], ['Paid from', 'Salary ••4821']]} cta="Back to Recharge & Bills" ctaAction={() => navigate('bills-hub')} successIcon />;
    case 'mobile-recharge': return <MobileRechargeScreen />;
    case 'recharge-done':
      return <SimpleFlowScreen header="Recharge complete" kicker="RECHARGE COMPLETE" title="Jio recharge successful" description="Jio Prepaid · +91 98104 22190" bigValue={formatINR(state.lastRechargePlan.price)} rows={[['Plan', state.lastRechargePlan.data]]} cta="Back to Recharge & Bills" ctaAction={() => navigate('bills-hub')} successIcon />;
    case 'bill-broadband':
      return <BillerFormScreen header="Broadband Bill" label="Subscriber ID" placeholder="e.g. 0124-4410293" providers={['Airtel Xstream', 'JioFiber', 'ACT Fibernet']} defaultAmt={999} />;
    case 'bill-creditcard':
      return <BillerFormScreen header="Credit Card Bill" label="Last 4 digits" placeholder="e.g. 4291" providers={['HDFC Millennia', 'ICICI Amazon', 'SBI Cashback']} defaultAmt={4820} />;
    case 'bill-fastag':
      return <BillerFormScreen header="FASTag Recharge" label="Vehicle Registration" placeholder="e.g. HR26DK1024" providers={['Paytm / ICICI', 'HDFC FASTag', 'SBI FASTag']} defaultAmt={500} />;
    case 'bill-dth':
      return <BillerFormScreen header="DTH Recharge" label="Subscriber / VC Number" placeholder="e.g. 1029384756" providers={['Tata Play', 'Airtel Digital', 'DishTV']} defaultAmt={349} />;

    // 14 Travel & entertainment
    case 'travel-hub': return <TravelHubScreen />;
    case 'book-ticket': return <BookTicketScreen />;
    case 'metro-qr': return <MetroQrScreen />;
    case 'metro-qr-pass': return <MetroQrPassScreen />;
    case 'flights': return <FlightsScreen />;
    case 'flight-confirmed':
      return <SimpleFlowScreen header="Flight booking" kicker="BOOKING CONFIRMED" title="New Delhi to Mumbai" description="24 Dec · 1 adult · Non-stop" bigValue={formatINR(state.lastFlight.price)} rows={[['Flight', state.lastFlight.code], ['Departs DEL (T3)', state.lastFlight.depart], ['Arrives BOM (T2)', state.lastFlight.arrive]]} cta="Back to Tickets & Travel" ctaAction={() => navigate('travel-hub')} successIcon />;
    case 'trains': return <TrainsScreen />;
    case 'train-confirmed':
      return <SimpleFlowScreen header="Train booking" kicker="BOOKING CONFIRMED" title={state.lastTrain.routeLabel === 'BCT → NDLS' ? 'Mumbai Central to New Delhi' : 'New Delhi to Mumbai Central'} description={`${state.lastTrain.date || '24 Dec'} · ${state.lastTrain.cls} · ${state.lastTrain.passengers || 1} ${(state.lastTrain.passengers || 1) === 1 ? 'passenger' : 'passengers'}`} bigValue={formatINR(state.lastTrain.price)} rows={[['Train', `${state.lastTrain.num} · ${state.lastTrain.name}`], ['Departs', state.lastTrain.depart], ['Arrives', state.lastTrain.arrive], ['Paid from', 'OneBanc Salary ••4821']]} cta="Back to Tickets & Travel" ctaAction={() => navigate('travel-hub')} successIcon />;
    case 'bus-tickets': return <TravelQuickScreen kind="bus" />;
    case 'movie-ticket': return <TravelQuickScreen kind="movie" />;
    case 'events': return <TravelQuickScreen kind="events" />;

    // 15 Updates, rewards & referrals
    case 'updates': return <UpdatesScreen />;
    case 'rewards': return <RewardsScreen />;
    case 'scratch-win': return <ScratchWinScreen />;
    case 'bill-bonus':
      return <SimpleFlowScreen header="Bill Bonus details" kicker="ONEBANC REWARDS" title="Bill Bonus" description="Eligible bill payments can earn up to ₹50 in cashback." bigValue="Up to ₹50" rows={[['Category', 'Bill payments']]} cta="Back to Rewards" ctaAction={() => navigate('rewards')} />;
    case 'refer-earn': return <ReferEarnScreen />;
    case 'share-invite':
      return <SimpleFlowScreen header="Share OneBanc invite" kicker="REFERRAL" title="Invite someone to OneBanc" description="A friend can use your referral code when signing up." bigValue="RIYA250" rows={[['Referral reward', '₹250']]} cta="Back to Refer & Earn" ctaAction={() => navigate('refer-earn')} />;

    // 16 Help & support
    case 'help-support': return <HelpSupportScreen />;
    case 'support-tickets': return <SupportTicketsScreen />;
    case 'ticket-submitted':
      return <SimpleFlowScreen header="Support Tickets" kicker="REQUEST RECEIVED" title="Ticket submitted" description="The OneBanc support team will review your request." rows={[['Status', 'In review'], ['Response target', 'Within 4 hours']]} cta="Back to Support Tickets" ctaAction={() => navigate('support-tickets')} successIcon />;
    case 'concierge-chat': return <ConciergeChatScreen />;

    default:
      return <OnboardingSplash />;
  }
};

const RealOneBancApp: React.FC = () => {
  const {
    state,
    route,
    timeMode,
    navTransition,
    setTimeMode,
    setDailyLimit,
    navigate,
    resetDemo,
    toast,
  } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [compareFigma, setCompareFigma] = useState(false);

  const transitionMotion =
    navTransition === 'push'
      ? { initial: { opacity: 0.78, x: 18 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0.72, x: -12 } }
      : navTransition === 'pop'
      ? { initial: { opacity: 0.78, x: -18 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0.72, x: 12 } }
      : { initial: { opacity: 0.85, x: 0 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0.85, x: 0 } };

  const figmaFile = FIGMA_REF_BY_ROUTE[route];

  const timeButtons: { mode: TimeMode; label: string; sub: string; icon: React.ReactNode }[] = [
    { mode: 'default', label: 'Base', sub: '9:41 AM', icon: <Clock className="w-4 h-4" /> },
    { mode: '9am', label: '9 AM', sub: 'Plan', icon: <Sunrise className="w-4 h-4 text-[#EA580C]" /> },
    { mode: '2pm', label: '2 PM', sub: 'Pulse', icon: <Sun className="w-4 h-4 text-[#0284C7]" /> },
    { mode: '5pm', label: '5 PM', sub: 'Sunset', icon: <Sunset className="w-4 h-4 text-[#C2410C]" /> },
    { mode: '8pm', label: '8 PM', sub: 'Night', icon: <Moon className="w-4 h-4 text-[#4338CA]" /> },
  ];

  const quickFlows: { label: string; route: RouteId }[] = [
    { label: '01 · Splash & Onboarding', route: 'onboarding-splash' },
    { label: '02 · Home Base (9:41)', route: 'home-default' },
    { label: '02 · Home 9 AM Plan', route: 'home-9am' },
    { label: '02 · Home 2 PM Pulse', route: 'home-2pm' },
    { label: '02 · Home 5 PM Sunset', route: 'home-5pm' },
    { label: '02 · Home 8 PM Night', route: 'home-8pm' },
    { label: '02 · Set Daily Limit', route: 'home-set-limit' },
    { label: '03 · Scan & Pay QR', route: 'scan-qr' },
    { label: '04 · Failed Payment', route: 'payment-failed' },
    { label: '05 · People & Contacts', route: 'contacts-list' },
    { label: '06 · Split Chaayos', route: 'split-bill' },
    { label: '07 · Transactions', route: 'transactions' },
    { label: '07 · Spending Insights', route: 'insights' },
    { label: '08 · Cards & Balance', route: 'cards-balance' },
    { label: '08 · Statement', route: 'statement' },
    { label: '08 · Card Details', route: 'card-details' },
    { label: '08 · UPI Lite Wallet', route: 'upi-lite' },
    { label: '09 · Profile & Settings', route: 'profile' },
    { label: '10 · Savings & Goals', route: 'savings-goals' },
    { label: '10 · Round-up Saved', route: 'roundup-saved' },
    { label: '11 · Wealth & Piggy Bank', route: 'wealth-hub' },
    { label: '11 · Mutual Funds & SIP', route: 'mutual-funds' },
    { label: '12 · 24K Gold & Silver', route: 'gold-buy' },
    { label: '13 · Recharge & Bills', route: 'bills-hub' },
    { label: '14 · Tickets & Travel', route: 'travel-hub' },
    { label: '14 · Book Ticket', route: 'book-ticket' },
    { label: '14 · IRCTC Trains', route: 'trains' },
    { label: '15 · Rewards & Scratch', route: 'rewards' },
    { label: '16 · Help & Support', route: 'help-support' },
  ];

  return (
    <div className="w-screen h-dvh bg-[#ECEFF3] flex items-center justify-center gap-6 relative overflow-hidden px-0 sm:px-4">
      {/* LIVE REAL CODED MOBILE APP */}
      <div className="relative w-full sm:w-[422px] h-dvh sm:h-[min(100dvh,892px)] sm:rounded-[32px] bg-[#F6F7F9] overflow-hidden sm:shadow-[0_24px_72px_-18px_rgba(13,17,32,0.24),0_0_0_1px_rgba(13,17,32,0.06)] flex flex-col shrink-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={route}
            initial={transitionMotion.initial}
            animate={transitionMotion.animate}
            exit={transitionMotion.exit}
            transition={{ duration: navTransition === 'fade' ? 0.14 : 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full flex flex-col"
          >
            <ActiveScreenRenderer />
          </motion.div>
        </AnimatePresence>

        {/* Dynamic-Island top toast — NEVER overlaps page headers or bottom CTAs! */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              className="pointer-events-none absolute top-[8px] left-12 right-12 z-50 flex justify-center"
            >
              <div className="bg-[#0D1120]/96 text-white text-[11px] font-semibold px-3.5 py-1.5 rounded-full shadow-xl text-center backdrop-blur-md truncate max-w-full">
                {toast}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Optional Side-by-Side Exact Figma PNG Reference Panel (desktop only when toggled) */}
      {compareFigma && figmaFile && (
        <div className="hidden lg:flex flex-col w-[422px] h-[min(100dvh,892px)] rounded-[32px] bg-white overflow-hidden shadow-[0_24px_72px_-18px_rgba(13,17,32,0.18)] border border-[#DCE2EC] shrink-0">
          <div className="h-[44px] px-4 bg-[#0D1120] text-white flex items-center justify-between text-[12px] font-bold shrink-0">
            <span>Figma Reference ({figmaFile})</span>
            <button
              type="button"
              onClick={() => setCompareFigma(false)}
              className="min-h-[44px] px-3 text-white/80 hover:text-white"
            >
              Hide
            </button>
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F6F7F9]">
            <img
              src={`/screens/${figmaFile}`}
              alt="Figma reference"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}

      {/* Discreet Floating Controls (Strictly Outside the Real App UI) */}
      <div className="fixed bottom-[98px] right-3 sm:bottom-4 sm:right-4 z-40 flex items-center gap-2">
        {import.meta.env.DEV && figmaFile && (
          <button
            type="button"
            onClick={() => setCompareFigma((v) => !v)}
            className={`hidden lg:flex min-h-[44px] px-3.5 rounded-full border shadow-lg text-[12px] font-bold items-center gap-1.5 transition-colors ${
              compareFigma
                ? 'bg-[#0D1120] text-white border-[#0D1120]'
                : 'bg-white/95 text-[#0D1120] border-[#DCE2EC] hover:bg-[#0D1120] hover:text-white'
            }`}
          >
            <Columns2 className="w-4 h-4" />
            Compare Figma
          </button>
        )}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open controls"
          className="min-h-[44px] px-4 rounded-full bg-white/95 backdrop-blur-md border border-[#DCE2EC] text-[#0D1120] shadow-lg text-[12px] font-bold flex items-center gap-2 hover:bg-[#0D1120] hover:text-white transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden sm:inline">Demo · {timeMode.toUpperCase()}</span>
        </button>
      </div>

      {/* Collapsible Reviewer Slide-Over Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#0D1120]/25 backdrop-blur-[2px] z-50"
            />
            <motion.aside
              initial={{ x: 360 }}
              animate={{ x: 0 }}
              exit={{ x: 360 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[340px] bg-white z-50 shadow-2xl border-l border-[#E2E8F0] flex flex-col"
            >
              <div className="px-5 py-4 border-b border-[#EEF2F6] flex items-center justify-between">
                <div>
                  <h2 className="text-[15px] font-extrabold text-[#0D1120]">Real App Controls</h2>
                  <p className="text-[11px] text-[#646D80]">Outside UI · Live interactive code</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close"
                  className="w-[44px] h-[44px] rounded-full bg-[#F3F5F8] flex items-center justify-center text-[#0D1120]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                <div className="space-y-2">
                  <div className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase">
                    Time of Day
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {timeButtons.map((b) => {
                      const active = timeMode === b.mode && route.startsWith('home-');
                      return (
                        <button
                          key={b.mode}
                          type="button"
                          onClick={() => {
                            setTimeMode(b.mode, true);
                            setDrawerOpen(false);
                          }}
                          className={`min-h-[48px] px-3 rounded-[14px] border flex items-center gap-2 text-left ${
                            active
                              ? 'bg-[#0D1120] text-white border-[#0D1120]'
                              : 'bg-[#F8FAFC] text-[#0D1120] border-[#E5E9F0]'
                          }`}
                        >
                          {b.icon}
                          <div>
                            <div className="text-[12px] font-bold leading-tight">{b.label}</div>
                            <div className={`text-[10px] ${active ? 'text-white/65' : 'text-[#646D80]'}`}>{b.sub}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-[#F8FAFC] rounded-[18px] p-4 border border-[#E5E9F0] space-y-2.5">
                  <div className="flex justify-between text-[12px]">
                    <span className="font-bold text-[#0D1120]">Daily Limit Continuity</span>
                    <span className="font-extrabold text-[#14805A] tabular-nums">{formatINR(state.dailyLimit)}</span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={3000}
                    step={20}
                    value={state.dailyLimit}
                    onChange={(e) => setDailyLimit(Number(e.target.value))}
                    className="w-full accent-[#0D1120] cursor-pointer"
                  />
                  <div className="text-[11px] text-[#525A6C] space-y-0.5 tabular-nums">
                    <div className="flex justify-between"><span>9 AM safe cap</span><b>{formatINR(state.dailyLimit)}</b></div>
                    <div className="flex justify-between"><span>2 PM used</span><b>{Math.min(100, Math.round((state.spentAfternoon / state.dailyLimit) * 100))}%</b></div>
                    <div className="flex justify-between"><span>5 PM saved</span><b>{formatINR(state.roundUpSavedToday ? state.roundUpAmountSaved : Math.max(0, state.dailyLimit - state.spentTotalToday))}</b></div>
                  </div>
                </div>

                <div>
                  <div className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#646D80] uppercase mb-2">
                    Jump to Screen (16 Flows)
                  </div>
                  <div className="space-y-1">
                    {quickFlows.map((f) => (
                      <button
                        key={f.route}
                        type="button"
                        onClick={() => {
                          navigate(f.route);
                          setDrawerOpen(false);
                        }}
                        className={`w-full min-h-[44px] px-3 rounded-[12px] flex items-center justify-between text-[12px] font-semibold ${
                          route === f.route ? 'bg-[#0D1120] text-white' : 'text-[#334155] hover:bg-[#F3F5F8]'
                        }`}
                      >
                        <span className="truncate">{f.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FFF8F2] border border-[#F5C59A] rounded-[18px] p-4 space-y-2">
                  <div className="text-[10.5px] font-extrabold tracking-[0.08em] text-[#9A3412] uppercase">
                    Approach Note
                  </div>
                  <p className="text-[11.5px] text-[#334155] leading-relaxed">{APPROACH_NOTE.approach}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    resetDemo(true);
                    setDrawerOpen(false);
                  }}
                  className="w-full min-h-[44px] rounded-full bg-[#F3F5F8] text-[#0D1120] text-[12px] font-bold flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset & Restart App
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <RealOneBancApp />
    </AppProvider>
  );
}

export default App;
