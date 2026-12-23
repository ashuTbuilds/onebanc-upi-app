import React from 'react';

type BankKey = 'hdfc' | 'icici' | 'sbi' | 'axis' | 'kotak' | 'yes' | 'jio' | 'dlf' | 'dhbvn';

const BANK_ASSETS: Record<Exclude<BankKey, 'dhbvn'>, { src: string; alt: string; square?: boolean }> = {
  hdfc: { src: '/assets/banks/hdfc.png', alt: 'HDFC Bank' },
  icici: { src: '/assets/banks/icici.png', alt: 'ICICI Bank' },
  sbi: { src: '/assets/banks/sbi.png', alt: 'State Bank of India', square: true },
  axis: { src: '/assets/banks/axis.png', alt: 'Axis Bank' },
  kotak: { src: '/assets/banks/kotak.png', alt: 'Kotak Mahindra Bank' },
  yes: { src: '/assets/banks/yes.png', alt: 'Yes Bank' },
  jio: { src: '/assets/banks/jio.png', alt: 'Jio', square: true },
  dlf: { src: '/assets/banks/dlf.png', alt: 'DLF' },
};

export const BankLogo: React.FC<{
  bank: BankKey;
  size?: number;
  variant?: 'icon' | 'full';
  className?: string;
}> = ({ bank, size = 36, variant = 'icon', className = '' }) => {
  if (bank === 'dhbvn') {
    return (
      <span
        style={{ width: size, height: size }}
        className={`inline-flex items-center justify-center rounded-[10px] bg-[#1D4ED8] shrink-0 shadow-2xs ${className}`}
        aria-label="DHBVN Electricity"
      >
        <svg viewBox="0 0 36 36" className="w-[66%] h-[66%]">
          <path d="M20.5 4 9 20h7.5L15 32l12-16h-7.5l1-12Z" fill="#FCD34D" />
        </svg>
      </span>
    );
  }

  const asset = BANK_ASSETS[bank];

  // Full crisp wordmark logo for wide cards (e.g. Link Bank Account grid)
  if (variant === 'full') {
    return (
      <span
        className={`inline-flex items-center justify-center h-[36px] w-full px-1.5 shrink-0 ${className}`}
      >
        <img
          src={asset.src}
          alt={asset.alt}
          className={
            asset.square
              ? 'h-[32px] w-[32px] object-contain'
              : 'max-h-[26px] max-w-full w-auto object-contain'
          }
          draggable={false}
        />
      </span>
    );
  }

  // Round brand badges (SBI, Jio)
  if (asset.square) {
    return (
      <span
        style={{ width: size, height: size }}
        className={`inline-flex items-center justify-center rounded-full bg-white shrink-0 overflow-hidden shadow-2xs ${className}`}
      >
        <img
          src={asset.src}
          alt={asset.alt}
          className="w-full h-full object-contain"
          draggable={false}
        />
      </span>
    );
  }

  // Compact list/row emblem showing official bank logo inside crisp white tile
  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-[10px] bg-white border border-[#E5E9F0] p-[3px] shrink-0 overflow-hidden shadow-2xs ${className}`}
    >
      <img
        src={asset.src}
        alt={asset.alt}
        className="w-full h-full object-contain"
        draggable={false}
      />
    </span>
  );
};
