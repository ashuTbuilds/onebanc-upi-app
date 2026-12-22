import React from 'react';

export const OneBancLogo: React.FC<{ size?: number; showText?: boolean }> = ({
  size = 44,
  showText = false,
}) => (
  <img
    src={showText ? '/assets/onebanc-logo.png' : '/assets/onebanc-mark.png'}
    alt="OneBanc"
    style={{
      width: size,
      height: showText ? Math.round(size * 0.95) : Math.round(size * 0.66),
    }}
    className="object-contain select-none shrink-0 mix-blend-multiply"
    draggable={false}
  />
);

const AVATAR_BY_INITIALS: Record<string, string> = {
  RS: '/assets/avatars/riya-hq.png',
  AK: '/assets/avatars/ananya.png',
  KM: '/assets/avatars/kabir.png',
  MN: '/assets/avatars/meera.png',
  RM: '/assets/avatars/rohan.png',
  AA: '/assets/avatars/aarav.png',
};

export const Avatar: React.FC<{
  initials: string;
  src?: string;
  bg?: string;
  size?: number;
  ring?: boolean;
}> = ({
  initials,
  src,
  bg = 'linear-gradient(135deg, #2D3652 0%, #6B7898 100%)',
  size = 44,
  ring = false,
}) => {
  const photoSrc = src ?? AVATAR_BY_INITIALS[initials.toUpperCase()];

  if (photoSrc) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-full overflow-hidden shrink-0 select-none bg-[#E5E9F0] ${
          ring ? 'ring-2 ring-white shadow-sm' : ''
        }`}
      >
        <img
          src={photoSrc}
          alt={initials}
          className="w-full h-full object-cover object-top scale-[1.08]"
          draggable={false}
        />
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size, background: bg }}
      className={`rounded-full flex items-center justify-center text-white font-bold shrink-0 select-none ${
        ring ? 'ring-2 ring-white shadow-sm' : ''
      }`}
    >
      <span style={{ fontSize: Math.max(11, Math.round(size * 0.34)) }}>{initials}</span>
    </div>
  );
};

export const QrGraphic: React.FC<{ size?: number; inverted?: boolean }> = ({
  size = 160,
  inverted = false,
}) => {
  const fg = inverted ? '#FFFFFF' : '#0D1120';
  const bg = inverted ? '#0D1120' : '#FFFFFF';
  const grid = [
    '1111111010101111111',
    '1000001001101000001',
    '1011101010101011101',
    '1011101000101011101',
    '1011101011001011101',
    '1000001010101000001',
    '1111111010101111111',
    '0000000011000000000',
    '1011011101011101011',
    '0100100010100010100',
    '1101110111110111010',
    '0000000010010100111',
    '1111111011011011010',
    '1000001000100100101',
    '1011101011101111011',
    '1011101010010001100',
    '1011101001111010111',
    '1000001010100100101',
    '1111111011011011011',
  ];
  const cell = 10;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid[0].length * cell} ${grid.length * cell}`}
      className="rounded-lg"
      role="img"
      aria-label="UPI QR Code"
    >
      <rect width="100%" height="100%" fill={bg} />
      {grid.map((row, r) =>
        row.split('').map((v, c) =>
          v === '1' ? (
            <rect
              key={`${r}-${c}`}
              x={c * cell}
              y={r * cell}
              width={cell - 0.5}
              height={cell - 0.5}
              rx={1.5}
              fill={fg}
            />
          ) : null
        )
      )}
      <circle cx={(grid[0].length * cell) / 2} cy={(grid.length * cell) / 2} r="18" fill={bg} />
      <rect
        x={(grid[0].length * cell) / 2 - 11}
        y={(grid.length * cell) / 2 - 11}
        width="22"
        height="22"
        rx="6"
        fill={fg}
      />
    </svg>
  );
};

export const formatINR = (n: number): string =>
  '₹' + Math.round(n).toLocaleString('en-IN');
