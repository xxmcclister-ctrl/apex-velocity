import React, { useId } from 'react';
import { PetRarity } from '../map/mapBlueprint';

interface IconProps {
  className?: string;
}

export const TreadmillBeltIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Isometric Treadmill Base & Deck */}
    <path
      d="M8 42l22-14 26 9-22 16-26-11z"
      fill="#1e293b"
      stroke="#000000"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M8 42v6l26 11 22-16v-6l-22 16-26-11z"
      fill="#0f172a"
      stroke="#000000"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Glowing cyan deck trim */}
    <path d="M10 44l24 10 20-14" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Speed chevrons on belt */}
    <path d="M23 41l6-1-1 5" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M31 36l6-1-1 5" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Upright arms & console */}
    <path d="M40 33V16l10 4v17" stroke="#000000" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40 33V16l10 4v17" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M35 12l16 5-3 9-16-5 3-9z"
      fill="#facc15"
      stroke="#000000"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M38 15l9 3-1.5 4.5-9-3 1.5-4.5z" fill="#0f172a" />
    <path d="M39 18l5 1.7" stroke="#22d3ee" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const CompanionPupIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Back & Front Ears */}
    <path d="M18 22l2-13 11 9z" fill="#9ca3af" stroke="#000000" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M21 20l1-6.5 5.5 4.5z" fill="#f9a8d4" />
    <path d="M33 19l5-12 7 12z" fill="#9ca3af" stroke="#000000" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M36 18l2.5-6.5 3.5 6.5z" fill="#f9a8d4" />

    {/* 3D Isometric Cube Cat Body */}
    {/* Top face */}
    <path
      d="M15 24l15-7 19 6-14 8-20-7z"
      fill="#b4bcc8"
      stroke="#000000"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Right shaded side */}
    <path
      d="M35 31l14-8-2 22-13 9 1-23z"
      fill="#6b7280"
      stroke="#000000"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Front face */}
    <path
      d="M13 24l22 7-1 23-20-8-1-22z"
      fill="#9aa3b2"
      stroke="#000000"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />

    {/* Cute cheek tufts */}
    <path d="M12 37l-3-2 2-3M35 42l3-1-1-3" stroke="#000000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

    {/* Big Glossy Eyes */}
    <ellipse cx="19.5" cy="37" rx="4.2" ry="4.8" fill="#090e1a" stroke="#000000" strokeWidth="1.5" />
    <circle cx="18.2" cy="35.3" r="1.8" fill="#ffffff" />
    <circle cx="21" cy="39" r="0.8" fill="#ffffff" />

    <ellipse cx="29" cy="39.5" rx="4.2" ry="4.8" fill="#090e1a" stroke="#000000" strokeWidth="1.5" />
    <circle cx="27.7" cy="37.8" r="1.8" fill="#ffffff" />
    <circle cx="30.5" cy="41.5" r="0.8" fill="#ffffff" />

    {/* Tiny cat mouth + whiskers */}
    <path d="M21.5 43.2c1 1.2 2.2 1 2.7-.2.5 1.2 1.7 1.4 2.7.2" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 40l-3 0.5M14 42.5l-3 1.5M33 45l3 1M33 47.5l3 1.5" stroke="#000000" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const TrackHighwayIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Isometric Sprint Highway */}
    <path
      d="M11 49L25 17h15l13 32H11z"
      fill="#2563eb"
      stroke="#000000"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Red-and-white racing curbs */}
    <path d="M11 49l14-32h4L16 49h-5z" fill="#ef4444" stroke="#000000" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M53 49L40 17h-4l12 32h5z" fill="#ef4444" stroke="#000000" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M17 36l2.5-6M45 36l-2.5-6" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
    {/* Center lane dashes */}
    <path d="M32 23v6M32 34v7M32 45v3" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
    {/* Checkered Finish Arch */}
    <path d="M15 24V12M49 24V12" stroke="#000000" strokeWidth="6" strokeLinecap="round" />
    <path d="M15 24V12M49 24V12" stroke="#facc15" strokeWidth="2.8" strokeLinecap="round" />
    <rect x="13" y="9" width="38" height="10" rx="2.5" fill="#f8fafc" stroke="#000000" strokeWidth="3" />
    <rect x="15" y="10" width="6" height="4" fill="#000000" />
    <rect x="27" y="10" width="6" height="4" fill="#000000" />
    <rect x="39" y="10" width="6" height="4" fill="#000000" />
    <rect x="21" y="14" width="6" height="4" fill="#000000" />
    <rect x="33" y="14" width="6" height="4" fill="#000000" />
    <rect x="45" y="14" width="5" height="4" fill="#000000" />
  </svg>
);

export const SpeedSneakerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <g transform="rotate(-18 32 32)">
      {/* Blue Sneaker Upper */}
      <path
        d="M10 38c0-3 2.5-5 6.5-5.5l10-12.5c2-2.5 5.2-2.5 7.2.2l4 5.3c3.2 4 8.5 5.8 14.8 6.3 2.8.3 4.5 2 4.5 4.7V43H10v-5z"
        fill="#006aff"
        stroke="#000000"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      {/* Top collar highlight */}
      <path
        d="M27.5 21.5c1.5-1.5 3.5-1.3 5 .6l3.5 4.7c-2.8 1.3-6.5 1-8.5-5.3z"
        fill="#38bdf8"
        opacity="0.85"
      />
      {/* Crisp white side panel */}
      <path
        d="M23 39l6.5-9.5 11.5 7-3.5 3.5H23z"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* White midsole */}
      <path
        d="M9 40.5h48c0 3-1.8 5-5 5H13.5c-2.8 0-4.5-1.8-4.5-5z"
        fill="#f8fafc"
        stroke="#000000"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Laces */}
      <path d="M21 29.5l4.2 3M24.5 25.5l4.2 3" stroke="#000000" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  </svg>
);

export const AllyRunnerIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <g transform="rotate(-6 32 32)">
      {/* Raised Waving Left Arm */}
      <path
        d="M20 26L11 11l7-3 8 15"
        fill="#fde047"
        stroke="#000000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Right Arm at Side */}
      <path
        d="M41 25l8 12-6 3-7-11"
        fill="#eab308"
        stroke="#000000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Green Blocky Legs */}
      <path d="M24 38l-3 17 9 1 3-17" fill="#65a30d" stroke="#000000" strokeWidth="3" strokeLinejoin="round" />
      <path d="M33 38l3 17 8-2-3-16" fill="#4d7c0f" stroke="#000000" strokeWidth="3" strokeLinejoin="round" />
      {/* Blue Blocky Torso */}
      <rect
        x="21"
        y="22"
        width="20"
        height="18"
        rx="2"
        fill="#2563eb"
        stroke="#000000"
        strokeWidth="3.2"
      />
      <path d="M36 22h5v18h-5z" fill="#1d4ed8" />
      {/* Classic Yellow Roblox Head */}
      <rect
        x="24"
        y="8"
        width="14"
        height="14"
        rx="4"
        fill="#fde047"
        stroke="#000000"
        strokeWidth="3"
      />
      <circle cx="28.8" cy="13.5" r="1.3" fill="#000000" />
      <circle cx="33.8" cy="13.5" r="1.3" fill="#000000" />
      <path d="M28.5 17.5c1.8 1.5 4.2 1.5 5.8 0" stroke="#000000" strokeWidth="1.8" strokeLinecap="round" />
    </g>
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
  rarity?: PetRarity;
  variant?: 'normal' | 'golden' | 'rainbow';
  bodyColor?: string;
  crestColor?: string;
  speciesIndex?: number;
  silhouette?: boolean;
  className?: string;
}> = ({
  rarity = 'Common',
  variant = 'normal',
  bodyColor = '#fb923c',
  crestColor = '#38bdf8',
  speciesIndex = 0,
  silhouette = false,
  className = 'w-12 h-12',
}) => {
  const uid = useId().replace(/:/g, '');
  const rainbowGradId = `pet-rainbow-${uid}`;
  const isGolden = !silhouette && variant === 'golden';
  const isRainbow = !silhouette && variant === 'rainbow';

  const fillBody = silhouette
    ? '#050811'
    : isRainbow
      ? `url(#${rainbowGradId})`
      : isGolden
        ? '#fbbf24'
        : bodyColor;
  const fillCrest = silhouette
    ? '#050811'
    : isGolden
      ? '#fef08a'
      : isRainbow
        ? '#38bdf8'
        : crestColor;
  const strokeCol = '#090e1a';
  const hasMuzzleVariant = speciesIndex % 2 === 1;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {isRainbow && (
        <defs>
          <linearGradient id={rainbowGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="33%" stopColor="#fbbf24" />
            <stop offset="66%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      )}

      {/* 1. COMMON: Loyal Cub / Critter Pup */}
      {rarity === 'Common' && (
        <>
          <path
            d="M49 42c5-2 7-7 5-11"
            stroke={fillCrest}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M16 22l-3-11 11 6z" fill={fillBody} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round" />
          <path d="M48 22l3-11-11 6z" fill={fillBody} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round" />
          {!silhouette && (
            <>
              <path d="M17 20l-1.5-5.5 5.5 3z" fill={fillCrest} />
              <path d="M47 20l1.5-5.5-5.5 3z" fill={fillCrest} />
            </>
          )}
        </>
      )}

      {/* 2. RARE: Woodland Stag with Branched Antlers & Side Ears */}
      {rarity === 'Rare' && (
        <>
          <path d="M15 26l-8-3 5 8z" fill={fillBody} stroke={strokeCol} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M49 26l8-3-5 8z" fill={fillBody} stroke={strokeCol} strokeWidth="2.8" strokeLinejoin="round" />
          <path
            d="M22 19L16 7M19 13l-6-1M21 11l2-5"
            stroke={silhouette ? '#050811' : fillCrest}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M42 19L48 7M45 13l6-1M43 11l-2-5"
            stroke={silhouette ? '#050811' : fillCrest}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </>
      )}

      {/* 3. EPIC: Nocturnal Skywing / Bat with Outstretched Wings */}
      {rarity === 'Epic' && (
        <>
          <path
            d="M16 29L3 19l3 11-3 5 7 3 6-2z"
            fill={fillCrest}
            stroke={strokeCol}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M48 29l13-10-3 11 3 5-7 3-6-2z"
            fill={fillCrest}
            stroke={strokeCol}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M17 21l-1-12 9 7z" fill={fillBody} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round" />
          <path d="M47 21l1-12-9 7z" fill={fillBody} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round" />
        </>
      )}

      {/* 4. LEGENDARY: Crowned Lion / Solar Sovereign with Mane & Floating Crown */}
      {rarity === 'Legendary' && (
        <>
          {/* Spiked Mane */}
          <path
            d="M12 24l-5 4 4 5-4 5 5 5 3 6 7-2 5 5 5-5 5 5 5-5 7 2 3-6 5-5-4-5 4-5-5-4z"
            fill={fillCrest}
            stroke={strokeCol}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Floating Golden Crown */}
          <path
            d="M21 16l2-8 5 4 4-6 4 6 5-4 2 8H21z"
            fill={silhouette ? '#050811' : '#fbbf24'}
            stroke={strokeCol}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </>
      )}

      {/* 5. MYTHIC: Cosmic Astral Entity with Triple Horns & Tilted Halo */}
      {rarity === 'Mythic' && (
        <>
          {/* Back half of halo */}
          <ellipse
            cx="32"
            cy="34"
            rx="27"
            ry="9"
            transform="rotate(-18 32 34)"
            stroke={silhouette ? '#050811' : fillCrest}
            strokeWidth="4"
          />
          {/* Triple Crystal Horns */}
          <path d="M19 20l-5-11 9 6z" fill={fillCrest} stroke={strokeCol} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M45 20l5-11-9 6z" fill={fillCrest} stroke={strokeCol} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M32 7l-4 11h8l-4-11z" fill={fillCrest} stroke={strokeCol} strokeWidth="2.6" strokeLinejoin="round" />
        </>
      )}

      {/* 6. EXOTIC: Apex Inferno Dragon with Swept Horns & Flame Wings */}
      {rarity === 'Exotic' && (
        <>
          <path
            d="M15 28L3 16l4 10-4 7 6 4 6-3z"
            fill={fillCrest}
            stroke={strokeCol}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M49 28l12-12-4 10 4 7-6 4-6-3z"
            fill={fillCrest}
            stroke={strokeCol}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Swept Dragon Horns */}
          <path d="M21 20C14 14 11 9 13 5c5 3 9 7 12 13z" fill={fillCrest} stroke={strokeCol} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M43 20c7-6 10-11 8-15-5 3-9 7-12 13z" fill={fillCrest} stroke={strokeCol} strokeWidth="2.8" strokeLinejoin="round" />
        </>
      )}

      {/* 7. SECRET: Spectral Phantom Core with Floating Crown Shard & Orbiting Crystals */}
      {rarity === 'Secret' && (
        <>
          {/* Outer Aura Ring */}
          <rect
            x="11"
            y="16"
            width="42"
            height="38"
            rx="10"
            fill="none"
            stroke={silhouette ? '#334155' : fillCrest}
            strokeWidth="2.5"
            strokeDasharray="5 3"
          />
          {/* Floating Top Crystal Crown */}
          <path d="M32 4l4.5 6.5L32 17l-4.5-6.5L32 4z" fill={fillCrest} stroke={strokeCol} strokeWidth="2.4" />
          {/* 4 Orbiting Diamond Shards */}
          <path d="M8 20l3 4-3 4-3-4 3-4z" fill={fillCrest} stroke={strokeCol} strokeWidth="2" />
          <path d="M56 20l3 4-3 4-3-4 3-4z" fill={fillCrest} stroke={strokeCol} strokeWidth="2" />
          <path d="M8 44l3 4-3 4-3-4 3-4z" fill={fillCrest} stroke={strokeCol} strokeWidth="2" />
          <path d="M56 44l3 4-3 4-3-4 3-4z" fill={fillCrest} stroke={strokeCol} strokeWidth="2" />
        </>
      )}

      {/* Core Cube Pet Body */}
      <rect
        x="15"
        y="19"
        width="34"
        height="32"
        rx={rarity === 'Exotic' || rarity === 'Secret' ? 7 : 10}
        fill={fillBody}
        stroke={strokeCol}
        strokeWidth="3.2"
      />

      {!silhouette && (
        <>
          {/* Subtle Rarity Face Details */}
          {rarity === 'Common' && (
            <rect
              x="21"
              y="36"
              width="22"
              height="11"
              rx="5.5"
              fill={hasMuzzleVariant ? '#fef3c7' : '#ffffff'}
              opacity="0.9"
            />
          )}
          {rarity === 'Rare' && (
            <path d="M32 41l3.5 3.5L32 48l-3.5-3.5L32 41z" fill={fillCrest} stroke={strokeCol} strokeWidth="1.8" />
          )}
          {rarity === 'Epic' && (
            <path d="M19 25l8 3M45 25l-8 3" stroke={fillCrest} strokeWidth="3" strokeLinecap="round" />
          )}
          {rarity === 'Mythic' && (
            <path d="M32 21l2.8 3.2L32 27.4l-2.8-3.2L32 21z" fill={fillCrest} stroke={strokeCol} strokeWidth="1.6" />
          )}
          {rarity === 'Exotic' && (
            <path d="M18 25l9 3.5M46 25l-9 3.5" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
          )}

          {/* Expressive Cartoon Eyes */}
          <circle
            cx="25"
            cy="32"
            r="4.5"
            fill={rarity === 'Secret' ? '#fef08a' : '#ffffff'}
            stroke={strokeCol}
            strokeWidth="2.2"
          />
          <circle
            cx="39"
            cy="32"
            r="4.5"
            fill={rarity === 'Secret' ? '#fef08a' : '#ffffff'}
            stroke={strokeCol}
            strokeWidth="2.2"
          />
          <circle
            cx="25.6"
            cy="32.4"
            r="2"
            fill={rarity === 'Exotic' ? '#b91c1c' : strokeCol}
          />
          <circle
            cx="39.6"
            cy="32.4"
            r="2"
            fill={rarity === 'Exotic' ? '#b91c1c' : strokeCol}
          />
          <circle cx="24" cy="30.5" r="1.2" fill="#ffffff" />
          <circle cx="38" cy="30.5" r="1.2" fill="#ffffff" />

          {/* Nose & Mouth */}
          <ellipse cx="32" cy="38" rx="2.6" ry="1.8" fill={strokeCol} />
          {rarity === 'Exotic' || rarity === 'Epic' ? (
            <path d="M26 42l3 2 3-2 3 2 3-2" stroke={strokeCol} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M27.5 41.8c2 2.2 7 2.2 9 0" stroke={strokeCol} strokeWidth="2.5" strokeLinecap="round" />
          )}

          {/* Golden / Rainbow Sparkle */}
          {(isGolden || isRainbow) && (
            <path
              d="M52 12l1.5 3.5 3.5 1.5-3.5 1.5L52 22l-1.5-3.5L47 17l3.5-1.5L52 12z"
              fill="#ffffff"
              stroke={strokeCol}
              strokeWidth="1.4"
            />
          )}
        </>
      )}
    </svg>
  );
};

export const IndexBookIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* 3D Isometric Purple Index Book */}
    {/* Pages & Bottom Rim */}
    <path
      d="M15 44l14-10 21 7-14 12-21-9z"
      fill="#f8fafc"
      stroke="#000000"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M15 44v6l21 9 14-12v-6l-14 12-21-9z" fill="#cbd5e1" stroke="#000000" strokeWidth="3" strokeLinejoin="round" />
    {/* Spine */}
    <path d="M12 18l3 26 21 9-3-26-21-9z" fill="#6b21a8" stroke="#000000" strokeWidth="3" strokeLinejoin="round" />
    {/* Top Hardcover */}
    <path
      d="M12 18l16-10 22 8-17 11-21-9z"
      fill="#a855f7"
      stroke="#000000"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Gold Star Emblem on Cover */}
    <path
      d="M31 14l2.2 4.2 4.6.6-3.4 3.2.8 4.6-4.2-2.2-4.2 2.2.8-4.6-3.4-3.2 4.6-.6L31 14z"
      fill="#fde047"
      stroke="#000000"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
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
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* 3D Isometric Red Shopping Basket */}
    {/* Left Front Face */}
    <path
      d="M10 29l20 11 2 14-17-10-5-15z"
      fill="#f43f5e"
      stroke="#000000"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Right Shaded Face */}
    <path
      d="M30 40l24-11-5 15-17 10-2-14z"
      fill="#be123c"
      stroke="#000000"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Top Rim */}
    <path
      d="M8 26l23-10 25 10-26 13-22-13z"
      fill="#fb7185"
      stroke="#000000"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Deep Interior */}
    <path
      d="M15 26l16-7 17 7-18 9-15-9z"
      fill="#881337"
      stroke="#000000"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Chunky Silver/Slate Handle */}
    <path
      d="M19 25l8-14 21 5-6 13"
      stroke="#000000"
      strokeWidth="7.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19 25l8-14 21 5-6 13"
      stroke="#94a3b8"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M27 11l21 5" stroke="#e2e8f0" strokeWidth="1.6" strokeLinecap="round" />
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

export const RobuxIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    {/* Classic Roblox Robux Hexagon */}
    <path
      d="M24 5L40 14.2v19.6L24 43 8 33.8V14.2L24 5z"
      fill="#f8fafc"
      stroke="#090e1a"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M24 11.5L34.5 17.6v12.8L24 36.5 13.5 30.4V17.6L24 11.5z"
      fill="none"
      stroke="#090e1a"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <rect x="19.5" y="19.5" width="9" height="9" rx="1.5" fill="#090e1a" />
  </svg>
);

