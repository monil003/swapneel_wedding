import React from 'react';

export const LotusCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`ornament-crest ${className}`}
    viewBox="0 0 180 42"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M12 31C38 29 58 21 72 13M168 31C142 29 122 21 108 13"
      stroke="url(#crestGold)"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="10" cy="31" r="2.2" fill="#e6c37b" />
    <circle cx="170" cy="31" r="2.2" fill="#e6c37b" />
    <circle cx="90" cy="35" r="1.8" fill="#f3d89c" />
    <circle cx="81" cy="33" r="1.2" fill="#e6c37b" />
    <circle cx="99" cy="33" r="1.2" fill="#e6c37b" />
    {/* Center Lotus */}
    <path
      d="M90 5C93 12 94 20 90 27C86 20 87 12 90 5Z"
      fill="url(#petalPink)"
      stroke="#ebd093"
      strokeWidth="0.9"
    />
    <path
      d="M90 27C82 22 77 16 78 10C84 13 88 19 90 27Z"
      fill="url(#petalPinkSoft)"
      stroke="#ebd093"
      strokeWidth="0.85"
    />
    <path
      d="M90 27C98 22 103 16 102 10C96 13 92 19 90 27Z"
      fill="url(#petalPinkSoft)"
      stroke="#ebd093"
      strokeWidth="0.85"
    />
    <path
      d="M90 27C79 26 70 22 69 16C76 17 84 21 90 27Z"
      fill="rgba(235, 198, 128, 0.35)"
      stroke="#ebd093"
      strokeWidth="0.8"
    />
    <path
      d="M90 27C101 26 110 22 111 16C104 17 96 21 90 27Z"
      fill="rgba(235, 198, 128, 0.35)"
      stroke="#ebd093"
      strokeWidth="0.8"
    />
    <defs>
      <linearGradient id="crestGold" x1="12" y1="22" x2="168" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#d4ab5f" stopOpacity="0.2" />
        <stop offset="0.5" stopColor="#f3d89c" />
        <stop offset="1" stopColor="#d4ab5f" stopOpacity="0.2" />
      </linearGradient>
      <linearGradient id="petalPink" x1="90" y1="5" x2="90" y2="27" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f8c8d8" />
        <stop offset="1" stopColor="#d493a7" />
      </linearGradient>
      <linearGradient id="petalPinkSoft" x1="90" y1="10" x2="90" y2="27" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f2d0d8" stopOpacity="0.85" />
        <stop offset="1" stopColor="#c98ea0" stopOpacity="0.65" />
      </linearGradient>
    </defs>
  </svg>
);

export const LotusDivider: React.FC<{ variant?: 'gold' | 'rose' | 'blue' }> = ({
  variant = 'gold',
}) => {
  const gradId = `lotusGold-${variant}`;
  const lineColor =
    variant === 'gold'
      ? 'rgba(235, 202, 134, 0.65)'
      : variant === 'rose'
        ? 'rgba(196, 152, 92, 0.52)'
        : 'rgba(194, 156, 98, 0.55)';

  return (
    <div className="lotus-divider" aria-hidden="true">
      <span
        className="lotus-divider-line lotus-line lotus-line-left"
        style={{ background: `linear-gradient(90deg, transparent, ${lineColor})` }}
      />
      <svg
        viewBox="0 0 64 32"
        fill="none"
        className="lotus-divider-icon lotus-icon"
        width="38"
        height="20"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="64" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="50%" stopColor="#E6B65A" />
            <stop offset="100%" stopColor="#B87A2C" />
          </linearGradient>
        </defs>
        <path
          d="M32 3 C36 10, 36 18, 32 23 C28 18, 28 10, 32 3 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.4"
          fill="#F4B6C2"
          fillOpacity="0.35"
        />
        <path
          d="M31 22 C24 19, 21 12, 23 7 C27 10, 30 16, 31 22 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.3"
          fill="#F4B6C2"
          fillOpacity="0.24"
        />
        <path
          d="M33 22 C40 19, 43 12, 41 7 C37 10, 34 16, 33 22 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.3"
          fill="#F4B6C2"
          fillOpacity="0.24"
        />
        <path
          d="M29 23 C21 23, 15 18, 15 13 C20 14, 25 18, 29 23 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.2"
          fill={`url(#${gradId})`}
          fillOpacity="0.16"
        />
        <path
          d="M35 23 C43 23, 49 18, 49 13 C44 14, 39 18, 35 23 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.2"
          fill={`url(#${gradId})`}
          fillOpacity="0.16"
        />
        <path
          d="M18 25 Q32 29 46 25"
          stroke={`url(#${gradId})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="28.5" r="1.5" fill={`url(#${gradId})`} />
      </svg>
      <span
        className="lotus-divider-line lotus-line lotus-line-right"
        style={{ background: `linear-gradient(90deg, ${lineColor}, transparent)` }}
      />
    </div>
  );
};

export const ToranGarland: React.FC<{ position?: 'top' | 'bottom' }> = ({ position = 'top' }) => (
  <div className={`toran-garland toran-${position}`} aria-hidden="true">
    <svg viewBox="0 0 460 66" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      {/* Main scalloped string */}
      <path
        d="M-6 2 Q115 34 230 8 Q345 34 466 2"
        stroke="#8d9b7e"
        strokeWidth="1.4"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M-6 8 Q115 40 230 14 Q345 40 466 8"
        stroke="#d8b272"
        strokeWidth="0.9"
        fill="none"
        opacity="0.55"
      />

      {/* Side hanging tassels */}
      <line x1="22" y1="8" x2="22" y2="48" stroke="#c8a060" strokeWidth="1" />
      <circle cx="22" cy="36" r="5" fill="url(#beadPink)" />
      <circle cx="22" cy="44" r="3.2" fill="url(#beadGold)" />
      <circle cx="22" cy="50" r="2" fill="#d97b96" />

      <line x1="438" y1="8" x2="438" y2="48" stroke="#c8a060" strokeWidth="1" />
      <circle cx="438" cy="36" r="5" fill="url(#beadPink)" />
      <circle cx="438" cy="44" r="3.2" fill="url(#beadGold)" />
      <circle cx="438" cy="50" r="2" fill="#d97b96" />

      {/* Mid hanging tassels */}
      <line x1="115" y1="22" x2="115" y2="44" stroke="#c8a060" strokeWidth="0.9" />
      <circle cx="115" cy="24" r="6" fill="url(#beadGold)" />
      <circle cx="115" cy="33" r="4.5" fill="url(#beadPink)" />
      <circle cx="115" cy="41" r="2.2" fill="#d49e4f" />

      <line x1="230" y1="8" x2="230" y2="36" stroke="#c8a060" strokeWidth="0.9" />
      <circle cx="230" cy="11" r="6.8" fill="url(#beadPink)" />
      <circle cx="230" cy="22" r="4.2" fill="url(#beadPearl)" />
      <circle cx="230" cy="30" r="3.4" fill="url(#beadGold)" />

      <line x1="345" y1="22" x2="345" y2="44" stroke="#c8a060" strokeWidth="0.9" />
      <circle cx="345" cy="24" r="6" fill="url(#beadGold)" />
      <circle cx="345" cy="33" r="4.5" fill="url(#beadPink)" />
      <circle cx="345" cy="41" r="2.2" fill="#d49e4f" />

      {/* Beads along left scallop */}
      <circle cx="46" cy="13" r="5.5" fill="url(#beadPink)" />
      <circle cx="72" cy="19" r="4.8" fill="url(#beadPearl)" />
      <circle cx="94" cy="22" r="4.6" fill="url(#beadPink)" />
      <circle cx="140" cy="21" r="4.8" fill="url(#beadPearl)" />
      <circle cx="166" cy="18" r="5.4" fill="url(#beadPink)" />
      <circle cx="195" cy="14" r="4.6" fill="url(#beadPearl)" />

      {/* Beads along right scallop */}
      <circle cx="265" cy="14" r="4.6" fill="url(#beadPearl)" />
      <circle cx="294" cy="18" r="5.4" fill="url(#beadPink)" />
      <circle cx="320" cy="21" r="4.8" fill="url(#beadPearl)" />
      <circle cx="366" cy="22" r="4.6" fill="url(#beadPink)" />
      <circle cx="388" cy="19" r="4.8" fill="url(#beadPearl)" />
      <circle cx="414" cy="13" r="5.5" fill="url(#beadPink)" />

      <defs>
        <radialGradient id="beadPink" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffd7e2" />
          <stop offset="55%" stopColor="#df7b9a" />
          <stop offset="100%" stopColor="#a84464" />
        </radialGradient>
        <radialGradient id="beadPearl" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f5ecdf" />
          <stop offset="100%" stopColor="#d6c5ad" />
        </radialGradient>
        <radialGradient id="beadGold" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff2c4" />
          <stop offset="55%" stopColor="#e5b357" />
          <stop offset="100%" stopColor="#a97423" />
        </radialGradient>
      </defs>
    </svg>
  </div>
);

export const SideFloralVines: React.FC = () => (
  <>
    <svg
      className="side-vine side-vine-left"
      viewBox="0 0 34 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 4 C16 42, 4 78, 12 120 C18 162, 6 198, 11 236"
        stroke="#88a67c"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Leaves */}
      <ellipse cx="16" cy="36" rx="6" ry="2.6" transform="rotate(-28 16 36)" fill="#9ab88c" opacity="0.8" />
      <ellipse cx="17" cy="84" rx="6.5" ry="2.6" transform="rotate(24 17 84)" fill="#8eaf80" opacity="0.78" />
      <ellipse cx="18" cy="146" rx="6" ry="2.6" transform="rotate(-22 18 146)" fill="#9ab88c" opacity="0.8" />
      <ellipse cx="16" cy="196" rx="6" ry="2.5" transform="rotate(26 16 196)" fill="#8eaf80" opacity="0.78" />
      {/* Blossoms */}
      <g transform="translate(11, 56)">
        <circle r="5.5" fill="#e9849e" opacity="0.85" />
        <circle r="2.2" fill="#fce49c" />
      </g>
      <g transform="translate(10, 112)">
        <circle r="4.6" fill="#ecc068" opacity="0.88" />
        <circle r="1.8" fill="#fff7df" />
      </g>
      <g transform="translate(12, 166)">
        <circle r="5.5" fill="#e9849e" opacity="0.85" />
        <circle r="2.2" fill="#fce49c" />
      </g>
      <g transform="translate(9, 212)">
        <circle r="4.2" fill="#ecc068" opacity="0.85" />
        <circle r="1.6" fill="#fff7df" />
      </g>
    </svg>

    <svg
      className="side-vine side-vine-right"
      viewBox="0 0 34 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M26 4 C18 42, 30 78, 22 120 C16 162, 28 198, 23 236"
        stroke="#88a67c"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      <ellipse cx="18" cy="36" rx="6" ry="2.6" transform="rotate(28 18 36)" fill="#9ab88c" opacity="0.8" />
      <ellipse cx="17" cy="84" rx="6.5" ry="2.6" transform="rotate(-24 17 84)" fill="#8eaf80" opacity="0.78" />
      <ellipse cx="16" cy="146" rx="6" ry="2.6" transform="rotate(22 16 146)" fill="#9ab88c" opacity="0.8" />
      <ellipse cx="18" cy="196" rx="6" ry="2.5" transform="rotate(-26 18 196)" fill="#8eaf80" opacity="0.78" />
      <g transform="translate(23, 56)">
        <circle r="5.5" fill="#e9849e" opacity="0.85" />
        <circle r="2.2" fill="#fce49c" />
      </g>
      <g transform="translate(24, 112)">
        <circle r="4.6" fill="#ecc068" opacity="0.88" />
        <circle r="1.8" fill="#fff7df" />
      </g>
      <g transform="translate(22, 166)">
        <circle r="5.5" fill="#e9849e" opacity="0.85" />
        <circle r="2.2" fill="#fce49c" />
      </g>
      <g transform="translate(25, 212)">
        <circle r="4.2" fill="#ecc068" opacity="0.85" />
        <circle r="1.6" fill="#fff7df" />
      </g>
    </svg>
  </>
);

export const TimelineLotus: React.FC = () => (
  <svg
    className="timeline-lotus-svg"
    width="44"
    height="36"
    viewBox="0 0 56 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="28" cy="24" r="18" fill="url(#lotusGlow)" />
    <path
      d="M28 6C32.5 14 33 23 28 31C23 23 23.5 14 28 6Z"
      fill="url(#tlPetalCenter)"
      stroke="#f7b6c8"
      strokeWidth="0.7"
    />
    <path
      d="M28 31C19 26 14 19 15.5 12C22 15.5 26 22 28 31Z"
      fill="url(#tlPetalSide)"
      stroke="#f7b6c8"
      strokeWidth="0.65"
    />
    <path
      d="M28 31C37 26 42 19 40.5 12C34 15.5 30 22 28 31Z"
      fill="url(#tlPetalSide)"
      stroke="#f7b6c8"
      strokeWidth="0.65"
    />
    <path
      d="M28 31C16 30.5 8 26.5 7 20C14.5 21 22 25 28 31Z"
      fill="url(#tlPetalOuter)"
    />
    <path
      d="M28 31C40 30.5 48 26.5 49 20C41.5 21 34 25 28 31Z"
      fill="url(#tlPetalOuter)"
    />
    <ellipse cx="28" cy="31" rx="7" ry="2.2" fill="#f7d694" opacity="0.85" />
    <defs>
      <radialGradient id="lotusGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffbfd4" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#ffbfd4" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="tlPetalCenter" x1="28" y1="6" x2="28" y2="31" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffdbe6" />
        <stop offset="1" stopColor="#e86f95" />
      </linearGradient>
      <linearGradient id="tlPetalSide" x1="28" y1="12" x2="28" y2="31" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffc8da" />
        <stop offset="1" stopColor="#df6b8f" />
      </linearGradient>
      <linearGradient id="tlPetalOuter" x1="28" y1="20" x2="28" y2="31" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fbd0df" stopOpacity="0.9" />
        <stop offset="1" stopColor="#d9678a" stopOpacity="0.85" />
      </linearGradient>
    </defs>
  </svg>
);
