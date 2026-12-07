import React from 'react';

interface ZenMedLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'horizontal' | 'vertical' | 'icon';
  theme?: 'dark' | 'light';
}

export const ZenMedLogo: React.FC<ZenMedLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'horizontal',
  theme = 'light',
}) => {
  const iconSizeMap = {
    sm: 32,
    md: 42,
    lg: 56,
    xl: 78,
  };

  const textSizeMap = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  };

  const iconPx = iconSizeMap[size];
  const textColor = theme === 'dark' ? 'text-white' : 'text-[#0c4249]';

  // Exact vector reproduction of the uploaded ZenMed emblem
  const emblemSvg = (
    <svg
      width={iconPx}
      height={iconPx}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      aria-label="ZenMed Emblem"
    >
      <defs>
        {/* Outer Circle Ring Gradient */}
        <linearGradient id="zenmedRing" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ea8a4" />
          <stop offset="45%" stopColor="#257e87" />
          <stop offset="100%" stopColor="#0d464e" />
        </linearGradient>

        {/* Leaf Multi-Stop Lush Gradient matching image */}
        <linearGradient id="zenmedLeafBody" x1="25" y1="25" x2="68" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b2e5dc" />
          <stop offset="30%" stopColor="#6dc5b9" />
          <stop offset="70%" stopColor="#2a8992" />
          <stop offset="100%" stopColor="#105760" />
        </linearGradient>

        {/* Medical Cross Deep Teal Gradient */}
        <linearGradient id="zenmedCrossFill" x1="58" y1="36" x2="88" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#125760" />
          <stop offset="100%" stopColor="#08383e" />
        </linearGradient>
      </defs>

      {/* 1. Outer Ring */}
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke="url(#zenmedRing)"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="transparent"
      />

      {/* 2. Medical Cross (+) situated in center-right */}
      {/* Vertical Arm */}
      <rect
        x="60"
        y="35"
        width="17"
        height="48"
        rx="3.5"
        fill="url(#zenmedCrossFill)"
      />
      {/* Horizontal Arm */}
      <rect
        x="45"
        y="50.5"
        width="47"
        height="17"
        rx="3.5"
        fill="url(#zenmedCrossFill)"
      />

      {/* 3. Serene Leaf contour covering the left and curling into the cross */}
      <path
        d="M 58 22
           C 35 24, 21 44, 22 66
           C 23 83, 36 97, 56 99
           C 61 85, 63 62, 59 45
           C 57 37, 57.5 28, 58 22 Z"
        fill="url(#zenmedLeafBody)"
        stroke="#0c444c"
        strokeWidth="1.4"
      />

      {/* Leaf Primary Central Spine/Vein */}
      <path
        d="M 57 24
           C 54 42, 49 66, 38 92"
        stroke="#0b434a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Delicate Lateral Branch Veins (Left side) */}
      <path
        d="M 55 38 C 45 41, 34 46, 28 52"
        stroke="#0b434a"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
      <path
        d="M 52 52 C 42 56, 33 63, 27 71"
        stroke="#0b434a"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
      <path
        d="M 48 66 C 41 71, 34 79, 31 85"
        stroke="#0b434a"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
      <path
        d="M 44 78 C 39 82, 35 87, 33 90"
        stroke="#0b434a"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />

      {/* Lateral Branch Vein (Right inner curve) */}
      <path
        d="M 55 45 C 58 48, 60 52, 61 56"
        stroke="#0b434a"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      <path
        d="M 51 60 C 54 64, 56 68, 57 72"
        stroke="#0b434a"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
    </svg>
  );

  if (variant === 'icon') {
    return <div className={`inline-flex items-center ${className}`}>{emblemSvg}</div>;
  }

  if (variant === 'vertical') {
    return (
      <div className={`inline-flex flex-col items-center gap-2 group ${className}`}>
        {emblemSvg}
        <span
          className={`font-semibold tracking-tight leading-none lowercase ${textSizeMap[size]} ${textColor}`}
          style={{ letterSpacing: '-0.035em' }}
        >
          zenmed
        </span>
      </div>
    );
  }

  // Default horizontal
  return (
    <div className={`inline-flex items-center gap-3 group ${className}`}>
      {emblemSvg}
      <div className="flex flex-col">
        <span
          className={`font-bold tracking-tight leading-none lowercase ${textSizeMap[size]} ${textColor}`}
          style={{ letterSpacing: '-0.04em' }}
        >
          zenmed
        </span>
        <span className="text-[10px] font-semibold tracking-wider uppercase text-teal-800/80 mt-1">
          Hospital Inpatient Care
        </span>
      </div>
    </div>
  );
};
