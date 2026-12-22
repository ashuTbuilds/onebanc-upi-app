import manifestData from './exactManifest.json';
import detectedCtas from './detectedCtas.json';
import detectedNav from './detectedNav.json';

export interface ScreenMeta {
  id: string;
  file: string;
  name: string;
  orig: string;
  w: number;
  h: number;
}

export interface Hotspot {
  x: number; // % from left
  y: number; // % from top
  w: number; // % width
  h: number; // % height
  to: string; // screen id ('001'..'130') OR '__BACK__' OR '__HOME__'
  label: string;
  transition?: 'push' | 'pop' | 'fade';
}

export const SCREENS: ScreenMeta[] = manifestData as ScreenMeta[];

export const SCREEN_MAP: Record<string, ScreenMeta> = Object.fromEntries(
  SCREENS.map((s) => [s.id, s])
);

const CTAS = detectedCtas as Record<string, { x: number; y: number; w: number; h: number }>;
const NAVS = detectedNav as Record<string, { top: number; height: number }>;

const NO_NAV_SCREENS = new Set(['107', '128', '105', '074', '096', '060', '126']);
const NO_BACK_SCREENS = new Set([
  '107', '128', '055', '003', '001', '002', '106', '022', '077',
]);

// Shared Dashboard hotspots builder (measured directly from 422x1180 / 1156 / 1150 PNGs!)
function homeHotspots(variant: 'base' | '9am' | '2pm' | '5pm'): Hotspot[] {
  const spTop =
    variant === '2pm' ? 44.0 : variant === '5pm' ? 44.0 : 45.2;
  const spH = variant === '2pm' ? 10.0 : 9.6;
  const peopleY =
    variant === '2pm' ? 57.6 : variant === '5pm' ? 57.2 : 58.6;
  const expRow1Y =
    variant === '2pm' ? 67.2 : variant === '5pm' ? 67.0 : 68.1;
  const rowStep = variant === '2pm' ? 7.6 : variant === '5pm' ? 7.7 : 7.5;

  const list: Hotspot[] = [
    // Header Time Switcher (exact Figma top-left pill: 9 AM / 2 PM / 5 PM)
    { x: 8, y: 2.8, w: 13.5, h: 3.4, to: '003', label: '9 AM Plan', transition: 'fade' },
    { x: 21.5, y: 2.8, w: 13.5, h: 3.4, to: '001', label: '2 PM Pulse', transition: 'fade' },
    { x: 35, y: 2.8, w: 13.5, h: 3.4, to: '002', label: '5 PM Wrap', transition: 'fade' },
    // Bell & Riya avatar
    { x: 68, y: 2.4, w: 11.5, h: 4.2, to: '124', label: 'Updates & Perks' },
    { x: 80.5, y: 2.4, w: 12, h: 4.2, to: '077', label: 'Profile & Settings' },

    // Core Action Row (Scan & Pay + To Contact + Bank / UPI)
    { x: 8.2, y: spTop, w: 41.2, h: spH, to: '078', label: 'Scan & Pay' },
    { x: 51.2, y: spTop, w: 40.5, h: spH / 2 - 0.3, to: '073', label: 'To Contact' },
    { x: 51.2, y: spTop + spH / 2 + 0.3, w: 40.5, h: spH / 2 - 0.3, to: '068', label: 'Bank / UPI' },

    // People row (5 real avatars + More)
    { x: 8, y: peopleY, w: 13.5, h: 6.4, to: '072', label: 'Ananya' },
    { x: 22.2, y: peopleY, w: 13.5, h: 6.4, to: '085', label: 'Kabir' },
    { x: 36.2, y: peopleY, w: 13.5, h: 6.4, to: '030', label: 'Meera' },
    { x: 50.2, y: peopleY, w: 13.5, h: 6.4, to: '031', label: 'Rohan' },
    { x: 64.2, y: peopleY, w: 13.5, h: 6.4, to: '029', label: 'Aarav' },
    { x: 78.2, y: peopleY, w: 14, h: 6.4, to: '073', label: 'More Contacts' },

    // Explore Rewards link
    { x: 74, y: expRow1Y - 3.2, w: 20, h: 3, to: '088', label: 'Rewards' },

    // Explore Row 1
    { x: 8.2, y: expRow1Y, w: 20, h: 7.4, to: '004', label: '24K Gold' },
    { x: 29.4, y: expRow1Y, w: 20, h: 7.4, to: '019', label: '999 Silver' },
    { x: 50.6, y: expRow1Y, w: 20, h: 7.4, to: '064', label: 'Mutual Fund' },
    { x: 71.8, y: expRow1Y, w: 20, h: 7.4, to: '127', label: 'Wealth Hub' },

    // Explore Row 2
    { x: 8.2, y: expRow1Y + rowStep, w: 20, h: 7.4, to: '062', label: 'Recharge' },
    { x: 29.4, y: expRow1Y + rowStep, w: 20, h: 7.4, to: '079', label: 'Bills' },
    { x: 50.6, y: expRow1Y + rowStep, w: 20, h: 7.4, to: '037', label: 'Metro' },
    { x: 71.8, y: expRow1Y + rowStep, w: 20, h: 7.4, to: '048', label: 'Flights' },

    // Explore Row 3
    { x: 8.2, y: expRow1Y + rowStep * 2, w: 20, h: 7.4, to: '056', label: 'Trains' },
    { x: 29.4, y: expRow1Y + rowStep * 2, w: 20, h: 7.4, to: '114', label: 'All Tickets' },
    { x: 50.6, y: expRow1Y + rowStep * 2, w: 20, h: 7.4, to: '091', label: 'Goals' },
    { x: 71.8, y: expRow1Y + rowStep * 2, w: 20, h: 7.4, to: '121', label: 'History' },
  ];

  // Contextual Hero card buttons
  if (variant === 'base') {
    list.push(
      { x: 70, y: 26.5, w: 20, h: 3.4, to: '079', label: 'All bills' },
      { x: 10, y: 30.2, w: 80, h: 4.4, to: '061', label: 'DLF Rent AutoPay' },
      { x: 10, y: 34.8, w: 80, h: 4.4, to: '040', label: 'DHBVN Electricity' },
      { x: 10, y: 39.4, w: 80, h: 4.4, to: '062', label: 'Jio Postpaid' }
    );
  } else if (variant === '9am') {
    list.push(
      { x: 63, y: 26.2, w: 26, h: 3.8, to: '098', label: 'Adjust cap' },
      { x: 10, y: 39.0, w: 80, h: 4.4, to: '050', label: 'Sweep ₹300 to Goa Trip' }
    );
  } else if (variant === '2pm') {
    list.push(
      { x: 51, y: 26.8, w: 38, h: 4.0, to: '108', label: 'Split Chaayos ₹1,200' },
      { x: 10, y: 38.2, w: 80, h: 4.4, to: '095', label: '₹25 cashback at CyberHub' }
    );
  } else if (variant === '5pm') {
    list.push(
      { x: 12, y: 36.2, w: 76, h: 5.0, to: '089', label: 'Slide to round up ₹300 to Goa Trip' }
    );
  }

  return list;
}

// Explicit screen-by-screen flow hotspots matching EVERY Figma prototype flow 1:1!
const EXPLICIT_HOTSPOTS: Record<string, Hotspot[]> = {
  // ===== 01 ONBOARDING & SIGN-IN (7) =====
  '107': [ // Splash (Redesigned)
    { x: 5, y: 84, w: 90, h: 7.5, to: '128', label: 'Get started' },
  ],
  '128': [ // Welcome & Onboarding (Daily Rhythm)
    { x: 82, y: 5.5, w: 15, h: 5, to: '060', label: 'Skip' },
    { x: 5, y: 87.5, w: 90, h: 7.5, to: '105', label: 'Continue' },
  ],
  '105': [ // Smart UPI & Instant Splits
    { x: 82, y: 5.5, w: 15, h: 5, to: '060', label: 'Skip' },
    { x: 5, y: 87.5, w: 90, h: 7.5, to: '074', label: 'Continue' },
  ],
  '074': [ // Piggy Bank & Wealth
    { x: 82, y: 5.5, w: 15, h: 5, to: '060', label: 'Skip' },
    { x: 5, y: 87.5, w: 90, h: 7.5, to: '096', label: 'Continue' },
  ],
  '096': [ // Security & Get Started
    { x: 5, y: 87.5, w: 90, h: 7.5, to: '060', label: 'Get Started' },
  ],
  '060': [ // Login & Authentication (Face ID)
    { x: 10, y: 52, w: 80, h: 7.5, to: '003', label: 'Sign in with Face ID', transition: 'fade' },
    { x: 5, y: 74, w: 90, h: 6.5, to: '126', label: 'Send OTP instead' },
  ],
  '126': [ // Verify mobile OTP
    { x: 5, y: 82, w: 90, h: 7, to: '003', label: 'Verify demo code', transition: 'fade' },
    { x: 5, y: 90, w: 90, h: 6, to: '060', label: 'Use Face ID instead' },
  ],

  // ===== 02 HOME & DAILY CHECK-INS (7) =====
  '055': homeHotspots('base'),
  '003': homeHotspots('9am'),
  '001': homeHotspots('2pm'),
  '002': homeHotspots('5pm'),
  '098': [ // Set Today's Limit
    { x: 8, y: 66, w: 84, h: 6.5, to: '035', label: 'Save Daily Limit' },
  ],
  '035': [ // Daily limit saved
    { x: 5, y: 80, w: 90, h: 7, to: '003', label: 'Back to 9 AM check-in', transition: 'fade' },
  ],
  '129': [ // Why this insight?
    { x: 5, y: 80, w: 90, h: 7, to: '106', label: 'Back to Insights' },
  ],

  // ===== 03 SCAN & PAY (7) =====
  '078': [ // QR Scanner
    { x: 82, y: 4.5, w: 12, h: 5.5, to: '078', label: 'Torch' },
    { x: 18, y: 26, w: 64, h: 28, to: '093', label: 'Tap QR frame to pay' },
    { x: 20, y: 58, w: 29, h: 5.2, to: '125', label: 'Upload QR' },
    { x: 51, y: 58, w: 29, h: 5.2, to: '066', label: 'My QR' },
    { x: 8, y: 78, w: 84, h: 8, to: '093', label: 'Last scanned Chaayos' },
  ],
  '125': [ // Upload a QR code
    { x: 5, y: 80, w: 90, h: 7, to: '093', label: 'Scan sample QR' },
  ],
  '093': [ // Scan & Pay UPI (keypad amount)
    { x: 8, y: 79, w: 84, h: 6.5, to: '094', label: 'Pay ₹1,200' },
  ],
  '094': [ // Scan Result Confirm
    { x: 8, y: 79, w: 84, h: 6.5, to: '043', label: 'Proceed to pay ₹1,200' },
  ],
  '043': [ // Enter UPI PIN
    { x: 64, y: 80, w: 28, h: 6.5, to: '071', label: 'Submit PIN (✓)' },
    { x: 8, y: 56, w: 84, h: 24, to: '071', label: 'Enter PIN' },
  ],
  '071': [ // Payment Success
    { x: 82, y: 4.5, w: 12, h: 5.5, to: '102', label: 'Share receipt' },
    { x: 8, y: 57, w: 84, h: 7, to: '108', label: 'Split ₹1,200 with 3 teammates' },
    { x: 8, y: 65, w: 84, h: 7, to: '089', label: 'Round up ₹300 to Goa Trip' },
    { x: 8, y: 78.5, w: 84, h: 6.5, to: '__HOME__', label: 'Done' },
  ],
  '102': [ // Share payment receipt
    { x: 5, y: 80, w: 90, h: 7, to: '__HOME__', label: 'Done' },
  ],

  // ===== 04 PAYMENT EXCEPTIONS (3) =====
  '070': [ // Payment Pending & Failed
    { x: 82, y: 4.5, w: 12, h: 5.5, to: '054', label: 'Help' },
    { x: 8, y: 71, w: 84, h: 6.5, to: '087', label: 'Retry payment' },
    { x: 8, y: 78.5, w: 84, h: 6.5, to: '112', label: 'Raise support ticket' },
  ],
  '087': [ // Retry Zomato payment
    { x: 5, y: 80, w: 90, h: 7, to: '130', label: 'Confirm demo retry' },
  ],
  '130': [ // Zomato payment complete
    { x: 5, y: 80, w: 90, h: 7, to: '121', label: 'Back to History' },
  ],

  // ===== 05 SEND MONEY & CONTACTS (13) =====
  '073': [ // People & Contacts
    { x: 8, y: 17, w: 84, h: 6, to: '069', label: 'Pay to a mobile number' },
    { x: 8, y: 27, w: 84, h: 7.5, to: '072', label: 'Ananya Kapoor' },
    { x: 8, y: 35, w: 84, h: 7.5, to: '085', label: 'Kabir Mehta' },
    { x: 8, y: 43, w: 84, h: 7.5, to: '030', label: 'Meera Nair' },
    { x: 8, y: 51, w: 84, h: 7.5, to: '031', label: 'Rohan Malhotra' },
  ],
  '072': [ // Payment Thread (Ananya)
    { x: 8, y: 80, w: 41, h: 6.5, to: '097', label: 'Pay' },
    { x: 51, y: 80, w: 41, h: 6.5, to: '086', label: 'Request' },
  ],
  '097': [ // Send Money & UPI
    { x: 8, y: 79, w: 84, h: 6.5, to: '012', label: 'Pay ₹300 to Ananya' },
  ],
  '012': [ // Authorize Ananya transfer
    { x: 5, y: 80, w: 90, h: 7, to: '011', label: 'Confirm demo payment' },
  ],
  '011': [ // Ananya transfer complete
    { x: 5, y: 73, w: 90, h: 6.5, to: '__HOME__', label: 'Back to Home' },
    { x: 5, y: 80.5, w: 90, h: 6.5, to: '072', label: 'View payment thread' },
  ],
  '069': [ // Pay to Mobile
    { x: 8, y: 22, w: 84, h: 7.5, to: '072', label: 'Ananya Kapoor' },
    { x: 8, y: 30, w: 84, h: 7.5, to: '085', label: 'Kabir Mehta' },
    { x: 8, y: 79, w: 84, h: 6.5, to: '025', label: 'Continue' },
  ],
  '025': [ // Own number warning
    { x: 5, y: 80, w: 90, h: 7, to: '073', label: 'Choose a contact' },
  ],
  '030': [{ x: 5, y: 80, w: 90, h: 7, to: '073', label: 'Back to Contacts' }],
  '031': [{ x: 5, y: 80, w: 90, h: 7, to: '073', label: 'Back to Contacts' }],
  '029': [{ x: 5, y: 80, w: 90, h: 7, to: '073', label: 'Back to Contacts' }],
  '068': [ // Pay to Bank & UPI ID
    { x: 8, y: 34, w: 84, h: 9, to: '028', label: 'HDFC Savings ••9104' },
    { x: 8, y: 79, w: 84, h: 6.5, to: '028', label: 'Verify & continue' },
  ],
  '028': [{ x: 5, y: 80, w: 90, h: 7, to: '090', label: 'Confirm demo transfer' }],
  '090': [{ x: 5, y: 80, w: 90, h: 7, to: '__HOME__', label: 'Back to Home' }],

  // ===== 06 REQUEST & SPLIT (8) =====
  '108': [ // Split Bill
    { x: 8, y: 79, w: 84, h: 6.5, to: '110', label: 'Request ₹900 from 3 people' },
  ],
  '110': [ // Split Request Sent (receipt)
    { x: 82, y: 4.5, w: 12, h: 5.5, to: '023', label: 'Group details' },
    { x: 8, y: 58, w: 84, h: 18, to: '023', label: 'Chaayos split group' },
    { x: 8, y: 79, w: 84, h: 6.5, to: '__HOME__', label: 'Back to Home' },
  ],
  '109': [ // Split Request Sent-1
    { x: 8, y: 79, w: 84, h: 6.5, to: '__HOME__', label: 'Back to Home' },
  ],
  '023': [{ x: 5, y: 80, w: 90, h: 7, to: '110', label: 'Back to split receipt' }],
  '086': [{ x: 5, y: 80, w: 90, h: 7, to: '010', label: 'Send UPI request' }],
  '010': [{ x: 5, y: 80, w: 90, h: 7, to: '072', label: 'Back to payment thread' }],
  '085': [{ x: 8, y: 79, w: 84, h: 6.5, to: '058', label: 'Send UPI request' }],
  '058': [{ x: 5, y: 80, w: 90, h: 7, to: '073', label: 'Back to Contacts' }],

  // ===== 07 TRANSACTIONS & INSIGHTS (7) =====
  '121': [ // Transaction History
    { x: 74, y: 4, w: 20, h: 5, to: '009', label: 'Statement' },
    { x: 8, y: 20, w: 84, h: 8, to: '116', label: 'Blinkit ₹320' },
    { x: 8, y: 29, w: 84, h: 8, to: '119', label: 'Chaayos ₹1,200' },
    { x: 8, y: 38, w: 84, h: 8, to: '072', label: 'Ananya +₹300' },
    { x: 8, y: 47, w: 84, h: 8, to: '070', label: 'DHBVN Pending' },
    { x: 8, y: 60, w: 84, h: 8, to: '070', label: 'Zomato Failed' },
    { x: 8, y: 69, w: 84, h: 8, to: '117', label: 'Swiggy ₹420' },
  ],
  '120': [ // Transaction History-1
    { x: 74, y: 4, w: 20, h: 5, to: '009', label: 'Statement' },
    { x: 8, y: 20, w: 84, h: 8, to: '116', label: 'Blinkit ₹320' },
    { x: 8, y: 29, w: 84, h: 8, to: '118', label: 'Chaayos ₹1,200' },
    { x: 8, y: 69, w: 84, h: 8, to: '117', label: 'Swiggy ₹420' },
  ],
  '119': [
    { x: 8, y: 78, w: 41, h: 7, to: '108', label: 'Split bill' },
    { x: 51, y: 78, w: 41, h: 7, to: '054', label: 'Need help' },
  ],
  '118': [
    { x: 8, y: 78, w: 41, h: 7, to: '108', label: 'Split bill' },
    { x: 51, y: 78, w: 41, h: 7, to: '054', label: 'Need help' },
  ],
  '116': [
    { x: 8, y: 66, w: 41, h: 8, to: '121', label: 'Back to History' },
    { x: 51, y: 66, w: 41, h: 8, to: '054', label: 'Need help' },
  ],
  '117': [
    { x: 8, y: 66, w: 41, h: 8, to: '121', label: 'Back to History' },
    { x: 51, y: 66, w: 41, h: 8, to: '054', label: 'Need help' },
  ],
  '106': [ // Spending Analytics
    { x: 8, y: 45, w: 45, h: 4, to: '129', label: 'Why am I seeing this?' },
    { x: 58, y: 45, w: 34, h: 4, to: '050', label: 'View Goa goal' },
    { x: 66, y: 50.5, w: 26, h: 4, to: '009', label: 'Full statement' },
    { x: 8, y: 79, w: 41, h: 10, to: '098', label: 'Daily Limit' },
    { x: 51, y: 79, w: 41, h: 10, to: '091', label: 'Savings Goals' },
  ],

  // ===== 08 ACCOUNTS, CARDS & UPI LITE (12) =====
  '022': [ // Cards & Balance
    { x: 68, y: 4, w: 26, h: 5, to: '059', label: '+ Add Bank' },
    { x: 8, y: 12, w: 84, h: 13, to: '024', label: 'Account Balance' },
    { x: 70, y: 15, w: 20, h: 4, to: '009', label: 'Statement' },
    { x: 8, y: 27, w: 84, h: 17, to: '021', label: 'Card Details' },
    { x: 35, y: 46, w: 30, h: 8, to: '039', label: 'Limits' },
    { x: 66, y: 46, w: 26, h: 8, to: '099', label: 'Set PIN' },
    { x: 8, y: 55.5, w: 84, h: 8.5, to: '122', label: 'UPI Lite Wallet' },
    { x: 74, y: 66, w: 18, h: 4, to: '061', label: 'Manage AutoPay' },
    { x: 8, y: 71, w: 84, h: 7.5, to: '024', label: 'HDFC Savings Check' },
    { x: 8, y: 79, w: 84, h: 7.5, to: '061', label: 'DLF Rent AutoPay' },
  ],
  '024': [{ x: 8, y: 78, w: 84, h: 6.5, to: '009', label: 'View December statement' }],
  '009': [ // Account Statement
    { x: 8, y: 29, w: 84, h: 6, to: '111', label: 'Download PDF Statement' },
    { x: 8, y: 40, w: 84, h: 14, to: '111', label: 'Past months PDF' },
  ],
  '111': [{ x: 5, y: 80, w: 90, h: 7, to: '009', label: 'Back to Statement' }],
  '059': [{ x: 8, y: 47, w: 84, h: 6.5, to: '013', label: 'Link HDFC ••9104 to UPI' }],
  '013': [{ x: 5, y: 80, w: 90, h: 7, to: '022', label: 'Back to Cards & Balance' }],
  '021': [ // Card Details
    { x: 72, y: 15, w: 16, h: 7, to: '036', label: 'Reveal masked card' },
    { x: 8, y: 43, w: 84, h: 7, to: '039', label: 'Edit daily limit' },
  ],
  '036': [{ x: 5, y: 80, w: 90, h: 7, to: '021', label: 'Back to Card Details' }],
  '099': [{ x: 5, y: 80, w: 90, h: 7, to: '021', label: 'Save demo PIN' }],
  '039': [{ x: 5, y: 80, w: 90, h: 7, to: '021', label: 'Back to Card Details' }],
  '122': [{ x: 8, y: 79, w: 84, h: 6.5, to: '123', label: 'Add ₹500 to UPI Lite' }],
  '123': [{ x: 5, y: 80, w: 90, h: 7, to: '022', label: 'Back to Cards & Balance' }],

  // ===== 09 PROFILE & SETTINGS (5) =====
  '077': [ // Profile & Settings
    { x: 72, y: 14, w: 18, h: 9, to: '066', label: 'My UPI QR' },
    { x: 8, y: 27, w: 84, h: 7.5, to: '066', label: 'My UPI QR & ID' },
    { x: 8, y: 35, w: 84, h: 7.5, to: '061', label: 'UPI AutoPay Mandates' },
    { x: 8, y: 58, w: 84, h: 7.5, to: '084', label: 'Refer & Earn ₹250' },
    { x: 8, y: 66, w: 84, h: 7.5, to: '054', label: '24/7 OneBanc Concierge' },
  ],
  '066': [ // My UPI QR
    { x: 8, y: 76, w: 41, h: 6.5, to: '101', label: 'Share QR' },
    { x: 51, y: 76, w: 41, h: 6.5, to: '078', label: 'Scan QR' },
  ],
  '101': [{ x: 5, y: 80, w: 90, h: 7, to: '066', label: 'Back to My QR' }],
  '061': [{ x: 66, y: 16, w: 22, h: 6, to: '067', label: '+ New Mandate' }],
  '067': [{ x: 5, y: 80, w: 90, h: 7, to: '061', label: 'Back to AutoPay' }],

  // ===== 10 SAVINGS & ROUND-UPS (8) =====
  '091': [ // Savings & Goals
    { x: 68, y: 4, w: 26, h: 5, to: '032', label: '+ New Goal' },
    { x: 8, y: 34, w: 84, h: 12, to: '050', label: 'Goa Trip Goal' },
    { x: 8, y: 47, w: 84, h: 12, to: '042', label: 'Emergency Fund Goal' },
    { x: 65, y: 62, w: 25, h: 7, to: '089', label: 'Save ₹300' },
    { x: 8, y: 72, w: 84, h: 8, to: '127', label: 'Explore Wealth Hub' },
  ],
  '032': [{ x: 8, y: 79, w: 84, h: 6.5, to: '092', label: 'Create Goal & Start Saving' }],
  '092': [{ x: 5, y: 80, w: 90, h: 7, to: '091', label: 'Back to Savings & Goals' }],
  '050': [ // Goa Trip Goal
    { x: 10, y: 27, w: 40, h: 6, to: '089', label: '+ Save ₹300 now' },
    { x: 52, y: 27, w: 38, h: 6, to: '038', label: 'Edit SIP' },
  ],
  '038': [{ x: 5, y: 80, w: 90, h: 7, to: '050', label: 'Back to Goa Trip' }],
  '089': [{ x: 8, y: 61, w: 84, h: 6.5, to: '051', label: 'View Goa Trip Goal' }],
  '051': [{ x: 5, y: 80, w: 90, h: 7, to: '__HOME__', label: 'Back to Home' }],
  '042': [{ x: 5, y: 80, w: 90, h: 7, to: '091', label: 'Back to Goals' }],

  // ===== 11 WEALTH, FUNDS & DEPOSITS (10) =====
  '127': [ // Wealth & Piggy Bank
    { x: 8, y: 28, w: 84, h: 6.5, to: '064', label: 'Mutual Funds & SIP' },
    { x: 8, y: 35, w: 84, h: 6.5, to: '020', label: 'Buy Mutual Fund' },
    { x: 8, y: 42, w: 84, h: 6.5, to: '004', label: 'Buy 24K Gold' },
    { x: 8, y: 49, w: 84, h: 6.5, to: '019', label: 'Buy 999 Silver' },
    { x: 8, y: 56, w: 84, h: 6.5, to: '046', label: 'Fixed Deposit' },
    { x: 8, y: 63, w: 84, h: 6.5, to: '075', label: 'Piggy Bank Vault' },
  ],
  '075': [{ x: 8, y: 74, w: 84, h: 6.5, to: '076', label: 'Add ₹250 to Piggy Bank' }],
  '076': [{ x: 5, y: 80, w: 90, h: 7, to: '127', label: 'Back to Wealth Hub' }],
  '064': [
    { x: 8, y: 20, w: 84, h: 25, to: '020', label: 'Select fund' },
    { x: 8, y: 79, w: 84, h: 6.5, to: '027', label: 'Start ₹2,500/mo SIP' },
  ],
  '020': [{ x: 8, y: 79, w: 84, h: 6.5, to: '065', label: 'Buy Mutual Fund' }],
  '027': [{ x: 8, y: 79, w: 84, h: 6.5, to: '057', label: 'Confirm & Pay' }],
  '057': [
    { x: 8, y: 71, w: 84, h: 6.5, to: '127', label: 'View Wealth Hub' },
    { x: 8, y: 78.5, w: 84, h: 6.5, to: '__HOME__', label: 'Back to Home' },
  ],
  '065': [{ x: 5, y: 80, w: 90, h: 7, to: '127', label: 'Back to Wealth Hub' }],
  '046': [{ x: 8, y: 79, w: 84, h: 6.5, to: '047', label: 'Open FD · ₹25,000' }],
  '047': [{ x: 5, y: 80, w: 90, h: 7, to: '127', label: 'Back to Wealth Hub' }],

  // ===== 12 GOLD & SILVER (10) =====
  '004': [ // 24K Gold & 999 Silver
    { x: 50, y: 10.5, w: 42, h: 5, to: '019', label: 'Switch to 999 Silver' },
    { x: 8, y: 61, w: 84, h: 8, to: '006', label: 'Order 24K Gold Coin' },
    { x: 8, y: 79, w: 84, h: 6.5, to: '053', label: 'Buy 24K Gold · ₹1,000' },
  ],
  '053': [{ x: 5, y: 80, w: 90, h: 7, to: '004', label: 'Back to Gold' }],
  '019': [ // Buy 999 Silver
    { x: 8, y: 58, w: 84, h: 8, to: '008', label: 'Order 999 Silver Coin' },
    { x: 8, y: 79, w: 84, h: 6.5, to: '104', label: 'Buy 999 Silver · ₹1,000' },
  ],
  '104': [{ x: 5, y: 80, w: 90, h: 7, to: '019', label: 'Back to Silver' }],
  '006': [{ x: 8, y: 78, w: 84, h: 6.5, to: '052', label: 'Order 1g Gold Coin' }],
  '005': [{ x: 8, y: 78, w: 84, h: 6.5, to: '052', label: 'Order Gold Coin' }],
  '052': [{ x: 5, y: 80, w: 90, h: 7, to: '004', label: 'Back to Gold' }],
  '008': [{ x: 8, y: 78, w: 84, h: 6.5, to: '103', label: 'Order 10g Silver Coin' }],
  '007': [{ x: 8, y: 78, w: 84, h: 6.5, to: '103', label: 'Order Silver Coin' }],
  '103': [{ x: 5, y: 80, w: 90, h: 7, to: '019', label: 'Back to Silver' }],

  // ===== 13 BILLS & MOBILE RECHARGE (12) =====
  '079': [ // Recharge & Bills
    { x: 68, y: 15, w: 22, h: 6, to: '061', label: 'Pay Rent' },
    { x: 8, y: 34, w: 27, h: 11, to: '062', label: 'Mobile' },
    { x: 36, y: 34, w: 27, h: 11, to: '040', label: 'Electricity' },
    { x: 64, y: 34, w: 28, h: 11, to: '017', label: 'Broadband' },
    { x: 8, y: 46, w: 27, h: 11, to: '033', label: 'Credit Card' },
    { x: 36, y: 46, w: 27, h: 11, to: '045', label: 'FASTag' },
    { x: 64, y: 46, w: 28, h: 11, to: '034', label: 'DTH' },
    { x: 8, y: 59, w: 84, h: 7.5, to: '114', label: 'Tickets & Travel' },
  ],
  '040': [{ x: 10, y: 38, w: 80, h: 6.5, to: '041', label: 'Pay ₹2,140 via UPI' }],
  '041': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],
  '062': [ // Mobile Recharge (all 4 plan buttons!)
    { x: 66, y: 20, w: 25, h: 6.5, to: '082', label: 'Select ₹299' },
    { x: 66, y: 31, w: 25, h: 6.5, to: '083', label: 'Select ₹719' },
    { x: 66, y: 42, w: 25, h: 6.5, to: '081', label: 'Select ₹239' },
    { x: 66, y: 53, w: 25, h: 6.5, to: '080', label: 'Select ₹15' },
  ],
  '080': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],
  '081': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],
  '082': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],
  '083': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],
  '017': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],
  '033': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],
  '045': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],
  '034': [{ x: 5, y: 80, w: 90, h: 7, to: '079', label: 'Back to Recharge & Bills' }],

  // ===== 14 TRAVEL & ENTERTAINMENT (11) =====
  '114': [ // Tickets & Travel
    { x: 8, y: 12, w: 84, h: 16, to: '015', label: 'Active Metro QR Pass' },
    { x: 8, y: 33, w: 27, h: 11, to: '037', label: 'Metro QR' },
    { x: 36, y: 33, w: 27, h: 11, to: '048', label: 'Flights' },
    { x: 64, y: 33, w: 28, h: 11, to: '056', label: 'Trains' },
    { x: 8, y: 45, w: 27, h: 11, to: '018', label: 'Bus' },
    { x: 36, y: 45, w: 27, h: 11, to: '063', label: 'Movies' },
    { x: 64, y: 45, w: 28, h: 11, to: '044', label: 'Events' },
    { x: 8, y: 79, w: 84, h: 6.5, to: '016', label: 'Book a New Ticket' },
  ],
  '016': [{ x: 8, y: 79, w: 84, h: 6.5, to: '015', label: 'Pay ₹50 & Get QR Pass' }],
  '037': [{ x: 8, y: 79, w: 84, h: 6.5, to: '015', label: 'Pay ₹50 & Generate QR' }],
  '015': [{ x: 8, y: 79, w: 84, h: 6.5, to: '__HOME__', label: 'Back to Home' }],
  '048': [{ x: 8, y: 79, w: 84, h: 6.5, to: '049', label: 'Book IndiGo 6E-214' }],
  '049': [{ x: 5, y: 80, w: 90, h: 7, to: '114', label: 'Back to Tickets & Travel' }],
  '056': [{ x: 8, y: 77, w: 84, h: 6.5, to: '115', label: 'Book 3A · ₹2,480' }],
  '115': [{ x: 5, y: 80, w: 90, h: 7, to: '114', label: 'Back to Tickets & Travel' }],
  '018': [{ x: 5, y: 80, w: 90, h: 7, to: '114', label: 'Back to Tickets & Travel' }],
  '063': [{ x: 5, y: 80, w: 90, h: 7, to: '114', label: 'Back to Tickets & Travel' }],
  '044': [{ x: 5, y: 80, w: 90, h: 7, to: '114', label: 'Back to Tickets & Travel' }],

  // ===== 15 UPDATES, REWARDS & REFERRALS (6) =====
  '124': [ // Updates & Perks
    { x: 66, y: 14, w: 24, h: 6, to: '095', label: 'Claim ₹25 Cashback' },
    { x: 20, y: 45, w: 48, h: 4.5, to: '129', label: 'Why am I seeing this?' },
  ],
  '088': [ // Rewards & Cashback
    { x: 8, y: 34, w: 41, h: 16, to: '095', label: 'Lunch Streak Scratch' },
    { x: 51, y: 34, w: 41, h: 16, to: '014', label: 'Bill Bonus' },
  ],
  '095': [{ x: 8, y: 63, w: 84, h: 6.5, to: '088', label: 'Done · Back to Rewards' }],
  '014': [{ x: 5, y: 80, w: 90, h: 7, to: '088', label: 'Back to Rewards' }],
  '084': [{ x: 8, y: 58, w: 84, h: 6.5, to: '100', label: 'Share Invite Link' }],
  '100': [{ x: 5, y: 80, w: 90, h: 7, to: '084', label: 'Back to Refer & Earn' }],

  // ===== 16 HELP & SUPPORT (4) =====
  '054': [ // Help & Support
    { x: 8, y: 38, w: 84, h: 7, to: '070', label: 'Pending or failed UPI payment' },
    { x: 8, y: 45.5, w: 84, h: 7, to: '021', label: 'Freeze or replace Debit Card' },
    { x: 8, y: 53, w: 84, h: 7, to: '112', label: 'Raise a transaction dispute' },
    { x: 8, y: 61, w: 84, h: 6.5, to: '112', label: 'View & Raise Support Tickets' },
    { x: 8, y: 68.5, w: 84, h: 6.5, to: '026', label: 'Start Live Chat' },
  ],
  '112': [{ x: 8, y: 40, w: 84, h: 6.5, to: '113', label: 'Submit Support Ticket' }],
  '113': [{ x: 5, y: 80, w: 90, h: 7, to: '112', label: 'Back to Support Tickets' }],
  '026': [{ x: 5, y: 80, w: 90, h: 7, to: '112', label: 'Open Support Tickets' }],
};

export function getHotspotsForScreen(id: string): Hotspot[] {
  const result: Hotspot[] = [...(EXPLICIT_HOTSPOTS[id] ?? [])];

  // Auto-add pixel-measured primary CTA fallback if screen has one and wasn't already covered
  if (!EXPLICIT_HOTSPOTS[id] && CTAS[id]) {
    const c = CTAS[id];
    result.push({
      x: c.x,
      y: c.y,
      w: c.w,
      h: Math.max(c.h, 5.5),
      to: '__BACK__',
      label: 'Continue',
      transition: 'pop',
    });
  }

  // Exact Header Back / Close circle hotspot on every inner screen!
  if (!NO_BACK_SCREENS.has(id)) {
    result.push({
      x: 4,
      y: 3.4,
      w: 15,
      h: 6.5,
      to: '__BACK__',
      label: 'Back',
      transition: 'pop',
    });
  }

  // Exact auto-detected Bottom Floating Pill Nav Bar on ALL 123 non-onboarding screens!
  if (!NO_NAV_SCREENS.has(id)) {
    const nav = NAVS[id] ?? { top: 90.5, height: 6.2 };
    const y = Math.min(91.5, Math.max(87.5, nav.top));
    const h = Math.min(7.5, Math.max(nav.height, 5.2));
    result.push(
      { x: 7, y, w: 19, h, to: '__HOME__', label: 'Home', transition: 'fade' },
      { x: 26, y, w: 14.5, h, to: '106', label: 'Insights', transition: 'fade' },
      { x: 40.5, y: y - 0.3, w: 19, h: h + 0.6, to: '078', label: 'Scan QR', transition: 'push' },
      { x: 59.5, y, w: 14.5, h, to: '022', label: 'Cards', transition: 'fade' },
      { x: 74, y, w: 19, h, to: '077', label: 'Profile', transition: 'fade' }
    );
  }

  return result;
}

export const FLOW_SECTIONS = [
  { num: '01', title: 'Onboarding & Sign-in', ids: ['107', '128', '105', '074', '096', '060', '126'] },
  { num: '02', title: 'Home & Daily Check-ins', ids: ['055', '003', '001', '002', '098', '035', '129'] },
  { num: '03', title: 'Scan & Pay', ids: ['078', '125', '093', '094', '043', '071', '102'] },
  { num: '04', title: 'Payment Exceptions', ids: ['070', '087', '130'] },
  { num: '05', title: 'Send Money & Contacts', ids: ['073', '072', '097', '012', '011', '069', '025', '030', '031', '068', '028', '090', '029'] },
  { num: '06', title: 'Request & Split', ids: ['108', '110', '109', '023', '086', '010', '085', '058'] },
  { num: '07', title: 'Transactions & Insights', ids: ['121', '120', '119', '118', '106', '116', '117'] },
  { num: '08', title: 'Accounts, Cards & UPI Lite', ids: ['022', '024', '009', '111', '059', '013', '021', '036', '099', '039', '122', '123'] },
  { num: '09', title: 'UPI Profile & Settings', ids: ['077', '066', '101', '061', '067'] },
  { num: '10', title: 'Savings & Round-ups', ids: ['091', '032', '092', '050', '038', '089', '051', '042'] },
  { num: '11', title: 'Wealth, Funds & Deposits', ids: ['127', '075', '076', '064', '020', '027', '057', '065', '046', '047'] },
  { num: '12', title: 'Gold & Silver', ids: ['004', '053', '019', '104', '006', '005', '052', '008', '007', '103'] },
  { num: '13', title: 'Bills & Mobile Recharge', ids: ['079', '040', '041', '062', '080', '081', '082', '083', '017', '033', '045', '034'] },
  { num: '14', title: 'Travel & Entertainment', ids: ['114', '016', '037', '015', '048', '049', '056', '115', '018', '063', '044'] },
  { num: '15', title: 'Updates, Rewards & Referrals', ids: ['124', '088', '095', '014', '084', '100'] },
  { num: '16', title: 'Help & Support', ids: ['054', '112', '113', '026'] },
];
