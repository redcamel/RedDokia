import React, { useId } from 'react';

export interface RedDokiaLogoProps {
  /** Rendered pixel height of the lockup (`width` scales proportionally). */
  height?: number;
  className?: string;
}

/**
 * Official RedDokia horizontal brand lockup (Concept C Zero-Unmount Portal mark +
 * 1:1 cap-height aligned `[RED]` solid badge + `Dokia` wordmark).
 */
export const RedDokiaLogo: React.FC<RedDokiaLogoProps> = ({
  height = 24,
  className
}) => {
  const uid = useId().replace(/:/g, '');
  const dockGradId = `rd-dock-${uid}`;
  const portalGradId = `rd-portal-${uid}`;
  const badgeGradId = `rd-badge-${uid}`;

  return (
    <svg
      height={height}
      viewBox="0 0 204 44"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ display: 'block', width: 'auto', flexShrink: 0 }}
    >
      <defs>
        <linearGradient
          id={dockGradId}
          x1="5"
          y1="6.5"
          x2="42"
          y2="43.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2B3752" />
          <stop offset="100%" stopColor="#1B2336" />
        </linearGradient>
        <linearGradient
          id={portalGradId}
          x1="20"
          y1="4.5"
          x2="44"
          y2="28.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF4D4D" />
          <stop offset="100%" stopColor="#FD9A6C" />
        </linearGradient>
        <linearGradient
          id={badgeGradId}
          x1="43"
          y1="9"
          x2="97"
          y2="35"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF4D4D" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>

      <g transform="translate(-4, 2) scale(0.833333)">
        <path
          d="M5 13.5C5 9.634 8.134 6.5 12 6.5H24V21.5C24 23.709 25.791 25.5 28 25.5H42V36.5C42 40.366 38.866 43.5 35 43.5H12C8.134 43.5 5 40.366 5 36.5V13.5Z"
          fill={`url(#${dockGradId})`}
          stroke="#47597E"
          strokeWidth="1.8"
        />
        <path
          d="M12.5 30V36H18.5"
          stroke="#94A3B8"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="20"
          y="4.5"
          width="24"
          height="24"
          rx="6.5"
          fill={`url(#${portalGradId})`}
        />
        <rect
          x="25"
          y="9.7"
          width="9.5"
          height="2.8"
          rx="1.4"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        <circle cx="38" cy="11.1" r="1.4" fill="#FFFFFF" fillOpacity="0.7" />
      </g>

      <rect
        x="43"
        y="9"
        width="54"
        height="26"
        rx="6.5"
        fill={`url(#${badgeGradId})`}
      />
      <g fill="#FFFFFF">
        <path d="M53.2 16.2H58.1C60.5 16.2 61.9 17.5 61.9 19.6C61.9 21.3 60.9 22.5 59.2 22.8L62.2 27.8H59.2L56.6 23.1H55.8V27.8H53.2V16.2ZM55.8 18.4V21H57.8C58.8 21 59.3 20.5 59.3 19.7C59.3 18.9 58.8 18.4 57.8 18.4H55.8Z" />
        <path d="M64.7 16.2H72.9V18.5H67.3V20.8H72.1V23H67.3V25.5H73.1V27.8H64.7V16.2Z" />
        <path d="M75.9 16.2H80.6C84.4 16.2 86.8 18.5 86.8 22C86.8 25.5 84.4 27.8 80.6 27.8H75.9V16.2ZM78.5 18.6V25.4H80.4C82.7 25.4 84.1 24.1 84.1 22C84.1 19.9 82.7 18.6 80.4 18.6H78.5Z" />
      </g>

      <text
        x="105"
        y="35"
        fill="currentColor"
        fontFamily="'Segoe UI Variable Display', 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
        fontSize="36"
        fontWeight="800"
        letterSpacing="-0.04em"
      >
        Dokia
      </text>
    </svg>
  );
};
