import React from 'react';

interface IconProps {
  className?: string;
}

export const TreadmillBeltIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="24" width="36" height="12" rx="6" fill="#1e293b" stroke="#090e1a" strokeWidth="3" />
    <path d="M14 30h20" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 4" />
    <path d="M32 24V12l7-2" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23 9l-5 9h6l-3 7 8-10h-6l3-6z" fill="#fde047" stroke="#090e1a" strokeWidth="2.2" strokeLinejoin="round" />
  </svg>
);

export const CompanionPupIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M12 18l-2-9 9 5M36 18l2-9-9 5" fill="#fb923c" stroke="#090e1a" strokeWidth="3" strokeLinejoin="round" />
    <rect x="10" y="14" width="28" height="24" rx="8" fill="#fdba74" stroke="#090e1a" strokeWidth="3" />
    <circle cx="19" cy="24" r="3.4" fill="#090e1a" />
    <circle cx="29" cy="24" r="3.4" fill="#090e1a" />
    <circle cx="18" cy="23" r="1.1" fill="#ffffff" />
    <circle cx="28" cy="23" r="1.1" fill="#ffffff" />
    <ellipse cx="24" cy="29.5" rx="3" ry="2" fill="#090e1a" />
    <path d="M21 32.5c1.5 1.8 4.5 1.8 6 0" stroke="#090e1a" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const TrackHighwayIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M13 40L19 10h10l6 30H13z" fill="#2563eb" stroke="#090e1a" strokeWidth="3" strokeLinejoin="round" />
    <path d="M24 14v24" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="4 4" />
    <rect x="10" y="7" width="28" height="7" rx="2" fill="#f8fafc" stroke="#090e1a" strokeWidth="2.8" />
    <rect x="15" y="7" width="6" height="7" fill="#090e1a" />
    <rect x="27" y="7" width="6" height="7" fill="#090e1a" />
  </svg>
);

export const SpeedSneakerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M7 29c0-2.5 2-4 5-4l7-9c1.5-2 4-2 5.5 0l3 4c2.5 3 6.5 4.5 11.5 5 2 .2 3 1.5 3 3.5V35H7v-6z"
      fill="#0ea5e9"
      stroke="#090e1a"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M7 33h35v4H7z" fill="#f8fafc" stroke="#090e1a" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M17 24l6 4" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const AllyRunnerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="18" cy="14" r="5" fill="#fde047" stroke="#090e1a" strokeWidth="2.8" />
    <rect x="12" y="20" width="12" height="14" rx="4" fill="#38bdf8" stroke="#090e1a" strokeWidth="2.8" />
    <circle cx="31" cy="16" r="4.5" fill="#fed7aa" stroke="#090e1a" strokeWidth="2.8" />
    <rect x="25" y="22" width="11" height="13" rx="4" fill="#f43f5e" stroke="#090e1a" strokeWidth="2.8" />
  </svg>
);

export const StudioCodeCubeIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 7l15 8.5v17L24 41 9 32.5v-17L24 7z" fill="#38bdf8" stroke="#090e1a" strokeWidth="3" strokeLinejoin="round" />
    <path d="M19 20l-4 4 4 4M29 20l4 4-4 4M25 18l-2 12" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GoldTrophyIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M14 11h20v11c0 6-4.5 10-10 10s-10-4-10-10V11z" fill="#fbbf24" stroke="#090e1a" strokeWidth="3" />
    <path d="M14 14H8c0 5 2 8 6 8M34 14h6c0 5-2 8-6 8" stroke="#090e1a" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 32v6M17 39h14" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
    <path d="M16 40h16" stroke="#090e1a" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const BoostBoltIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M27 6L12 26h10l-3 16 17-22H26l1-14z"
      fill="#38bdf8"
      stroke="#090e1a"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckeredFlagIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M11 41V9" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
    <path d="M13 10h24l-4 8 4 8H13V10z" fill="#f8fafc" stroke="#090e1a" strokeWidth="2.8" strokeLinejoin="round" />
    <rect x="15" y="11" width="6" height="6" fill="#090e1a" />
    <rect x="27" y="11" width="6" height="6" fill="#090e1a" />
    <rect x="21" y="17" width="6" height="6" fill="#090e1a" />
  </svg>
);

export const AutoTrainShoeIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M7 28c0-2 2-3.5 4.5-3.5l6.5-8c1.3-1.8 3.6-1.8 5 0l2.8 3.5c2 2.4 5.5 3.8 10 4.2 1.8.2 2.7 1.3 2.7 3V33H7v-5z"
      fill="#0284c7"
      stroke="#090e1a"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <circle cx="33" cy="33" r="8" fill="#22c55e" stroke="#090e1a" strokeWidth="2.6" />
    <path d="M30 33a3 3 0 105-2" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const PadlockIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M15 21v-5a9 9 0 0118 0v5" stroke="#090e1a" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M15 21v-5a9 9 0 0118 0v5" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
    <rect x="10" y="20" width="28" height="21" rx="5" fill="#f59e0b" stroke="#090e1a" strokeWidth="3.2" />
    <circle cx="24" cy="29" r="3" fill="#090e1a" />
    <path d="M24 31v5" stroke="#090e1a" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const TrashBinIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M18 11l2-4h8l2 4" stroke="#090e1a" strokeWidth="3" strokeLinejoin="round" />
    <rect x="10" y="11" width="28" height="5" rx="2" fill="#94a3b8" stroke="#090e1a" strokeWidth="3" />
    <path d="M13 16l2.5 24h17L35 16H13z" fill="#cbd5e1" stroke="#090e1a" strokeWidth="3" strokeLinejoin="round" />
    <path d="M20 22v12M28 22v12" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const PawSlotIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <ellipse cx="14" cy="17" rx="3.8" ry="5" fill="#92400e" stroke="#090e1a" strokeWidth="2.5" />
    <ellipse cx="24" cy="13" rx="3.8" ry="5" fill="#92400e" stroke="#090e1a" strokeWidth="2.5" />
    <ellipse cx="34" cy="17" rx="3.8" ry="5" fill="#92400e" stroke="#090e1a" strokeWidth="2.5" />
    <path
      d="M15 31c0-5.5 4-9.5 9-9.5s9 4 9 9.5c0 4.5-3.5 7-9 7s-9-2.5-9-7z"
      fill="#b45309"
      stroke="#090e1a"
      strokeWidth="2.8"
    />
  </svg>
);

export const BoxStorageIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 8l15 7.5v17L24 40 9 32.5v-17L24 8z" fill="#fb923c" stroke="#090e1a" strokeWidth="3" strokeLinejoin="round" />
    <path d="M9 15.5L24 23l15-7.5M24 23v17" stroke="#090e1a" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M16 11.5l15 7.5" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const EggHatchIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 7c-7.5 0-13 11.5-13 21 0 7.5 5.5 13 13 13s13-5.5 13-13c0-9.5-5.5-21-13-21z"
      fill="#38bdf8"
      stroke="#090e1a"
      strokeWidth="3"
    />
    <circle cx="19" cy="21" r="3" fill="#fef08a" stroke="#090e1a" strokeWidth="2" />
    <circle cx="29" cy="29" r="3.5" fill="#fef08a" stroke="#090e1a" strokeWidth="2" />
    <circle cx="26" cy="16" r="2" fill="#ffffff" />
  </svg>
);

export const SortArrowIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M16 10v28m0 0l-6-6m6 6l6-6" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M32 38V10m0 0l-6 6m6-6l6 6" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PetCritterSprite: React.FC<{
  bodyColor?: string;
  crestColor?: string;
  speciesIndex?: number;
  silhouette?: boolean;
  className?: string;
}> = ({
  bodyColor = '#fb923c',
  crestColor = '#38bdf8',
  speciesIndex = 0,
  silhouette = false,
  className = 'w-12 h-12',
}) => {
  const fillBody = silhouette ? '#050811' : bodyColor;
  const fillCrest = silhouette ? '#050811' : crestColor;
  const strokeCol = '#090e1a';
  const sp = speciesIndex % 10;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Ears / Horns / Antlers / Wings / Legs by species */}
      {sp === 1 && (
        <>
          <ellipse cx="22" cy="14" rx="5" ry="11" transform="rotate(-12 22 14)" fill={fillBody} stroke={strokeCol} strokeWidth="3" />
          <ellipse cx="42" cy="14" rx="5" ry="11" transform="rotate(12 42 14)" fill={fillBody} stroke={strokeCol} strokeWidth="3" />
        </>
      )}
      {sp === 6 && (
        <>
          <path d="M22 17L15 7M18 12l-5 1M20 9l2-4" stroke={silhouette ? '#050811' : fillCrest} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M42 17L49 7M46 12l5 1M44 9l-2-4" stroke={silhouette ? '#050811' : fillCrest} strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      {sp === 7 && (
        <>
          <path d="M16 32L4 22l5 14 7 2z" fill={fillBody} stroke={strokeCol} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M48 32l12-10-5 14-7 2z" fill={fillBody} stroke={strokeCol} strokeWidth="2.8" strokeLinejoin="round" />
        </>
      )}
      {sp === 8 && (
        <>
          <path d="M15 28L7 21M14 36L5 36M16 43L8 49" stroke={silhouette ? '#050811' : fillCrest} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M49 28l8-7M50 36h9M48 43l8 6" stroke={silhouette ? '#050811' : fillCrest} strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      {sp === 9 && (
        <>
          <path d="M16 20l-6-9 10 3M48 20l6-9-10 3M32 12l-4-7h8l-4 7z" fill={fillCrest} stroke={strokeCol} strokeWidth="2.8" strokeLinejoin="round" />
        </>
      )}
      {(sp === 0 || sp === 3 || sp === 4 || sp === 5) && (
        <>
          <path d="M16 21l-3-11 11 6z" fill={fillCrest} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round" />
          <path d="M48 21l3-11-11 6z" fill={fillCrest} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round" />
        </>
      )}

      {/* Cube Body (Roblox Pet Cube style) */}
      <rect
        x="14"
        y="17"
        width="36"
        height="34"
        rx={sp === 2 || sp === 9 ? 6 : 10}
        fill={fillBody}
        stroke={strokeCol}
        strokeWidth="3.2"
      />

      {!silhouette && (
        <>
          {sp === 2 && (
            <path d="M16 25l14 14M38 19l10 10" stroke={fillCrest} strokeWidth="3.2" strokeLinecap="round" />
          )}
          {(sp === 3 || sp === 4) && (
            <rect x="16" y="38" width="32" height="11" rx="5" fill="#ffffff" opacity="0.88" />
          )}
          <circle cx="25" cy="31" r="4.6" fill="#ffffff" stroke={strokeCol} strokeWidth="2.3" />
          <circle cx="39" cy="31" r="4.6" fill="#ffffff" stroke={strokeCol} strokeWidth="2.3" />
          <circle cx="25.8" cy="31.5" r="2.1" fill={strokeCol} />
          <circle cx="39.8" cy="31.5" r="2.1" fill={strokeCol} />
          <ellipse cx="32" cy="37.5" rx="2.8" ry="1.9" fill={strokeCol} />
          <path d="M27.5 41.5c2 2.2 7 2.2 9 0" stroke={strokeCol} strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

export const IndexBookIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M11 10c0-2 1.8-3.5 4-3.5h21v29H15c-2.2 0-4 1.5-4 3.5V10z"
      fill="#9333ea"
      stroke="#090e1a"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M11 35.5h25v5.5H15c-2.2 0-4-1.5-4-3.5v-2z" fill="#f8fafc" stroke="#090e1a" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M24 14l2.4 5 5.4.7-4 3.8 1 5.4L24 26.3l-4.8 2.6 1-5.4-4-3.8 5.4-.7L24 14z" fill="#fde047" stroke="#090e1a" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const SecretSilhouetteIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M15 16l-3-8 8 4 4-2 4 2 8-4-3 8 3 16c0 4-4 7-12 7s-12-3-12-7l3-16z" fill="#090e1a" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
    <text x="24" y="31" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="900">?</text>
  </svg>
);

export const FastHatchEggIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M22 8c-6.5 0-11 9.5-11 17.5 0 6.5 4.8 11.5 11 11.5s11-5 11-11.5C33 17.5 28.5 8 22 8z"
      fill="#f8fafc"
      stroke="#090e1a"
      strokeWidth="3"
    />
    <path d="M17 18l5 4-4 5 4 4" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 28l5 4-5 4M36 28l5 4-5 4" stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SixHatchIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="17" cy="24" r="8" fill="#f8fafc" stroke="#090e1a" strokeWidth="2.8" />
    <circle cx="31" cy="24" r="8" fill="#f8fafc" stroke="#090e1a" strokeWidth="2.8" />
    <circle cx="24" cy="18" r="9" fill="#ffffff" stroke="#090e1a" strokeWidth="2.8" />
    <circle cx="24" cy="29" r="9" fill="#f1f5f9" stroke="#090e1a" strokeWidth="2.8" />
    <text x="24" y="30" textAnchor="middle" fill="#22c55e" stroke="#090e1a" strokeWidth="2" fontSize="14" fontWeight="900">6x</text>
  </svg>
);

export const RunnerFaceAvatarIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect x="9" y="12" width="30" height="28" rx="6" fill="#fde68a" stroke="#090e1a" strokeWidth="3" />
    <path d="M8 14c0-4 3-7 7-7h18c4 0 7 3 7 7v4H8v-4z" fill="#7c2d12" stroke="#090e1a" strokeWidth="2.8" />
    <rect x="11" y="20" width="26" height="8" rx="3" fill="#38bdf8" stroke="#090e1a" strokeWidth="2.6" />
    <path d="M15 23h6" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" />
    <path d="M19 33c2.5 2 7.5 2 10 0" stroke="#090e1a" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const ShopBasketIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M10 21h28l-3 18H13l-3-18z" fill="#f43f5e" stroke="#090e1a" strokeWidth="3" strokeLinejoin="round" />
    <path d="M17 21l5-10M31 21l-5-10" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M17 21l5-10M31 21l-5-10" stroke="#090e1a" strokeWidth="1.2" strokeLinecap="round" />
    <rect x="8" y="18" width="32" height="5" rx="2.5" fill="#fb7185" stroke="#090e1a" strokeWidth="2.8" />
  </svg>
);

export const CloverLuckIcon: React.FC<{ color?: string; className?: string }> = ({
  color = '#22c55e',
  className = 'w-12 h-12',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="17" cy="17" r="7.5" fill={color} stroke="#090e1a" strokeWidth="2.8" />
    <circle cx="31" cy="17" r="7.5" fill={color} stroke="#090e1a" strokeWidth="2.8" />
    <circle cx="17" cy="29" r="7.5" fill={color} stroke="#090e1a" strokeWidth="2.8" />
    <circle cx="31" cy="29" r="7.5" fill={color} stroke="#090e1a" strokeWidth="2.8" />
    <path d="M24 31v11" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="24" cy="23" r="3.5" fill="#dcfce7" />
  </svg>
);

export const CrownVipIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M7 35L9 16l9 8 6-12 6 12 9-8 2 19H7z"
      fill="#fbbf24"
      stroke="#090e1a"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <rect x="8" y="34" width="32" height="6" rx="2" fill="#f59e0b" stroke="#090e1a" strokeWidth="2.8" />
    <circle cx="24" cy="12" r="2.8" fill="#38bdf8" stroke="#090e1a" strokeWidth="2" />
    <circle cx="9" cy="15" r="2.4" fill="#f43f5e" stroke="#090e1a" strokeWidth="2" />
    <circle cx="39" cy="15" r="2.4" fill="#f43f5e" stroke="#090e1a" strokeWidth="2" />
  </svg>
);

export const DoubleWinsTrophyIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M13 10h22v11c0 6-5 10-11 10s-11-4-11-10V10z" fill="#fbbf24" stroke="#090e1a" strokeWidth="3" />
    <path d="M13 13H7c0 5 2 8 6 8M35 13h6c0 5-2 8-6 8" stroke="#090e1a" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 31v7M16 39h16" stroke="#090e1a" strokeWidth="3.2" strokeLinecap="round" />
    <text x="24" y="24" textAnchor="middle" fill="#ffffff" stroke="#090e1a" strokeWidth="2.5" fontSize="12" fontWeight="900">
      2X
    </text>
  </svg>
);

export const RainbowMagicEggIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="magicEggGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="35%" stopColor="#fbbf24" />
        <stop offset="70%" stopColor="#4ade80" />
        <stop offset="100%" stopColor="#38bdf8" />
      </linearGradient>
    </defs>
    <path
      d="M24 7c-7.5 0-13 11.5-13 21 0 7.5 5.5 13 13 13s13-5.5 13-13c0-9.5-5.5-21-13-21z"
      fill="url(#magicEggGrad)"
      stroke="#090e1a"
      strokeWidth="3"
    />
    <path d="M19 16c-1.5 2-2.5 5-2.5 8" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const PlusPetsBadgeIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M12 18l-2-9 9 5M36 18l2-9-9 5" fill="#94a3b8" stroke="#090e1a" strokeWidth="3" strokeLinejoin="round" />
    <rect x="10" y="14" width="28" height="24" rx="7" fill="#cbd5e1" stroke="#090e1a" strokeWidth="3" />
    <circle cx="19" cy="24" r="3" fill="#090e1a" />
    <circle cx="29" cy="24" r="3" fill="#090e1a" />
    <path d="M21 31c1.5 1.5 4.5 1.5 6 0" stroke="#090e1a" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);


