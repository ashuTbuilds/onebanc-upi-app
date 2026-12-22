import React from 'react';

type BankKey = 'hdfc' | 'icici' | 'sbi' | 'axis' | 'kotak' | 'yes' | 'jio' | 'dlf' | 'dhbvn';

export const BankLogo: React.FC<{ bank: BankKey; size?: number; className?: string }> = ({
  bank,
  size = 36,
  className = '',
}) => {
  const s = { width: size, height: size };

  switch (bank) {
    case 'hdfc':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-[10px] bg-white border border-[#E2E8F0] shrink-0 overflow-hidden shadow-2xs ${className}`}
          aria-label="HDFC Bank"
        >
          <svg viewBox="0 0 36 36" className="w-[82%] h-[82%]">
            <rect x="2" y="2" width="32" height="32" fill="#ED1C24" />
            <rect x="8.5" y="8.5" width="19" height="19" fill="#FFFFFF" />
            <rect x="16.5" y="2" width="3" height="32" fill="#FFFFFF" />
            <rect x="2" y="16.5" width="32" height="3" fill="#FFFFFF" />
            <rect x="13" y="13" width="10" height="10" fill="#004C8F" />
          </svg>
        </span>
      );

    case 'icici':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-[10px] bg-[#FFF4EC] border border-[#FAD4B8] shrink-0 shadow-2xs ${className}`}
          aria-label="ICICI Bank"
        >
          <svg viewBox="0 0 36 36" className="w-[80%] h-[80%]">
            <circle cx="18" cy="18" r="14" fill="#F37021" />
            <path d="M18 7a11 11 0 0 0 0 22c-3.5-2.6-5.2-6.5-5.2-11S14.5 9.6 18 7Z" fill="#9E1B32" />
            <circle cx="20.5" cy="12" r="2.6" fill="#FFFFFF" />
            <path d="M19 16.5h3.2L19.8 27h-3.2l2.4-10.5Z" fill="#FFFFFF" />
          </svg>
        </span>
      );

    case 'sbi':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-[10px] bg-[#E8F4FD] border border-[#C6E2F9] shrink-0 shadow-2xs ${className}`}
          aria-label="State Bank of India"
        >
          <svg viewBox="0 0 36 36" className="w-[78%] h-[78%]">
            <circle cx="18" cy="18" r="14" fill="#29AAE1" />
            <circle cx="18" cy="16.5" r="4.5" fill="#FFFFFF" />
            <rect x="16.2" y="19" width="3.6" height="13" fill="#FFFFFF" />
          </svg>
        </span>
      );

    case 'axis':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-[10px] bg-[#FDF0F5] border border-[#EFC7D8] shrink-0 shadow-2xs ${className}`}
          aria-label="Axis Bank"
        >
          <svg viewBox="0 0 36 36" className="w-[82%] h-[82%]">
            <path d="M18 5 6 29h6.2L18 17.5 14.5 29h0l3.5-5.8L23.8 29H30L18 5Z" fill="#97144D" />
          </svg>
        </span>
      );

    case 'kotak':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-[10px] bg-[#FEF2F2] border border-[#F8CACA] shrink-0 shadow-2xs ${className}`}
          aria-label="Kotak Mahindra Bank"
        >
          <svg viewBox="0 0 36 36" className="w-[84%] h-[84%]">
            <path
              d="M5 18c0-5 3.6-8.5 7.4-8.5 3.2 0 5.6 2.8 5.6 6.2 0 1.4-.6 2.7-.6 2.7s2.8-5.4 6.2-5.4C27.4 13 31 15 31 18s-3.6 8.5-7.4 8.5c-3.2 0-5.6-2.8-5.6-6.2 0-1.4.6-2.7.6-2.7s-2.8 5.4-6.2 5.4C8.6 23 5 21 5 18Z"
              fill="#ED1C24"
            />
            <circle cx="11.5" cy="17.8" r="2.2" fill="#FFFFFF" />
            <circle cx="24.5" cy="18.2" r="2.2" fill="#FFFFFF" />
            <circle cx="18" cy="18" r="1.8" fill="#003874" />
          </svg>
        </span>
      );

    case 'yes':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-[10px] bg-[#EFF6FF] border border-[#C7DCF8] shrink-0 shadow-2xs ${className}`}
          aria-label="Yes Bank"
        >
          <svg viewBox="0 0 36 36" className="w-[82%] h-[82%]">
            <circle cx="18" cy="18" r="14" fill="#0057A0" />
            <path d="M10.5 18.5 15.8 23.5 26 12" fill="none" stroke="#ED1C24" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10.5 17 15.8 22 25 11.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      );

    case 'jio':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-full bg-[#DC2626] shrink-0 shadow-2xs ${className}`}
          aria-label="Jio"
        >
          <svg viewBox="0 0 36 36" className="w-[82%] h-[82%]">
            <text
              x="18"
              y="22.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight="800"
              fontSize="13.5"
              letterSpacing="-0.5"
            >
              Jio
            </text>
          </svg>
        </span>
      );

    case 'dlf':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-[10px] bg-[#0D1120] shrink-0 shadow-2xs ${className}`}
          aria-label="DLF Rent"
        >
          <svg viewBox="0 0 36 36" className="w-[70%] h-[70%]">
            <path d="M7 29V11l9-5v23H7Z" fill="#FFFFFF" opacity="0.95" />
            <path d="M18 29V14l11-4v19H18Z" fill="#6EE7B7" />
            <rect x="10.5" y="13" width="2.5" height="2.5" fill="#0D1120" />
            <rect x="10.5" y="18" width="2.5" height="2.5" fill="#0D1120" />
            <rect x="21.5" y="16" width="2.5" height="2.5" fill="#0D1120" />
            <rect x="21.5" y="21" width="2.5" height="2.5" fill="#0D1120" />
          </svg>
        </span>
      );

    case 'dhbvn':
      return (
        <span
          style={s}
          className={`inline-flex items-center justify-center rounded-[10px] bg-[#1D4ED8] shrink-0 shadow-2xs ${className}`}
          aria-label="DHBVN Electricity"
        >
          <svg viewBox="0 0 36 36" className="w-[68%] h-[68%]">
            <path d="M20.5 4 9 20h7.5L15 32l12-16h-7.5l1-12Z" fill="#FCD34D" />
          </svg>
        </span>
      );
  }
};
