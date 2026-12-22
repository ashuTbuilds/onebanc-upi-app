export type TimeMode = 'default' | '9am' | '2pm' | '5pm' | '8pm';

export type ViewMode = 'showcase' | 'prototype' | 'library';

export type RouteId =
  // 01 Onboarding & sign-in (7)
  | 'onboarding-splash'
  | 'onboarding-rhythm'
  | 'onboarding-upi'
  | 'onboarding-wealth'
  | 'onboarding-security'
  | 'signin-faceid'
  | 'signin-otp'
  // 02 Home & daily check-ins (7)
  | 'home-default'
  | 'home-9am'
  | 'home-2pm'
  | 'home-5pm'
  | 'home-8pm'
  | 'home-set-limit'
  | 'home-limit-saved'
  | 'home-why-insight'
  // 03 Scan & pay (7)
  | 'scan-qr'
  | 'scan-upload'
  | 'pay-amount'
  | 'pay-confirm'
  | 'pay-pin'
  | 'pay-receipt'
  | 'pay-share-receipt'
  // 04 Payment exceptions (3)
  | 'payment-failed'
  | 'payment-retry'
  | 'payment-retry-done'
  // 05 Send money & contacts (13)
  | 'contacts-list'
  | 'contact-thread-ananya'
  | 'send-money'
  | 'send-money-pin'
  | 'send-money-receipt'
  | 'pay-mobile'
  | 'pay-mobile-own'
  | 'contact-meera'
  | 'contact-rohan'
  | 'bank-transfer'
  | 'bank-transfer-review'
  | 'bank-transfer-receipt'
  | 'contact-aarav'
  // 06 Request & split (8)
  | 'split-bill'
  | 'split-receipt'
  | 'split-requests-sent'
  | 'split-group-chaayos'
  | 'request-ananya'
  | 'request-ananya-sent'
  | 'request-kabir'
  | 'request-kabir-sent'
  // 07 Transactions & insights (7)
  | 'transactions'
  | 'tx-detail-chaayos'
  | 'tx-detail-blinkit'
  | 'tx-detail-swiggy'
  | 'tx-detail-ananya'
  | 'tx-detail-dhbvn'
  | 'insights'
  // 08 Accounts, cards & UPI Lite (12)
  | 'cards-balance'
  | 'account-balance'
  | 'statement'
  | 'statement-preview'
  | 'link-bank'
  | 'bank-linked'
  | 'card-details'
  | 'debit-details-masked'
  | 'set-card-pin'
  | 'edit-card-limit'
  | 'upi-lite'
  | 'upi-lite-added'
  // 09 UPI profile & settings (5)
  | 'profile'
  | 'my-upi-qr'
  | 'share-upi-qr'
  | 'upi-autopay'
  | 'new-autopay'
  // 10 Savings & round-ups (8)
  | 'savings-goals'
  | 'new-goal'
  | 'goal-created'
  | 'goal-goa'
  | 'edit-goa-sip'
  | 'roundup-saved'
  | 'goal-goa-updated'
  | 'goal-emergency'
  // 11 Wealth, funds & deposits (10)
  | 'wealth-hub'
  | 'piggy-bank'
  | 'piggy-bank-added'
  | 'mutual-funds'
  | 'buy-mutual-fund'
  | 'confirm-mf-order'
  | 'mf-order-confirmed'
  | 'mf-onetime-placed'
  | 'fixed-deposit'
  | 'fd-opened'
  // 12 Gold & silver (10)
  | 'gold-buy'
  | 'gold-added'
  | 'silver-buy'
  | 'silver-added'
  | 'gold-coin'
  | 'gold-coin-ordered'
  | 'silver-coin'
  | 'silver-coin-ordered'
  // 13 Bills & mobile recharge (12)
  | 'bills-hub'
  | 'bill-electricity'
  | 'bill-receipt'
  | 'mobile-recharge'
  | 'recharge-done'
  | 'bill-broadband'
  | 'bill-creditcard'
  | 'bill-fastag'
  | 'bill-dth'
  // 14 Travel & entertainment (11)
  | 'travel-hub'
  | 'book-ticket'
  | 'metro-qr'
  | 'metro-qr-pass'
  | 'flights'
  | 'flight-confirmed'
  | 'trains'
  | 'train-confirmed'
  | 'bus-tickets'
  | 'movie-ticket'
  | 'events'
  // 15 Updates, rewards & referrals (6)
  | 'updates'
  | 'rewards'
  | 'scratch-win'
  | 'bill-bonus'
  | 'refer-earn'
  | 'share-invite'
  // 16 Help & support (4)
  | 'help-support'
  | 'support-tickets'
  | 'ticket-submitted'
  | 'concierge-chat';

export interface Contact {
  id: string;
  name: string;
  shortName: string;
  upiId: string;
  phone: string;
  avatarBg: string;
  avatarColor: string;
  initials: string;
  accent?: string;
  splitStatus?: 'paid' | 'due';
  splitAmount?: number;
  tag?: string;
  isGoal?: boolean;
  isBiller?: boolean;
  route: RouteId;
}

export interface Transaction {
  id: string;
  merchant: string;
  subtitle: string;
  time: string;
  dateGroup: 'TODAY' | 'YESTERDAY';
  amount: number;
  type: 'debit' | 'credit' | 'pending' | 'failed';
  utr: string;
  category: string;
  iconBg: string;
  iconColor: string;
  iconText: string;
  note?: string;
  upiTo?: string;
  detailRoute: RouteId;
}

export interface SupportTicket {
  id: string;
  title: string;
  subtitle: string;
  category: 'UPI Pending' | 'Card Dispute' | 'KYC / Limit';
  status: 'In Review' | 'Resolved';
  date: string;
  iconText: string;
  iconBg: string;
}

export interface AutoPayMandate {
  id: string;
  name: string;
  schedule: string;
  amount: number;
  paused: boolean;
  iconText: string;
  iconBg: string;
  iconColor: string;
}

export interface GoalItem {
  id: string;
  name: string;
  saved: number;
  target: number;
  targetDate: string;
  weeklySip: number;
  milestoneNote: string;
  accent: string;
}
