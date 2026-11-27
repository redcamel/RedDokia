import React, { useId } from 'react';

export interface RedDokiaMarkProps {
  /** Rendered pixel width & height of the favicon mark SVG. */
  size?: number;
  className?: string;
}

/**
 * Official RedDokia symbol mark SVG (identical vector to `public/favicon.svg`:
 * Zero-Unmount Portal window snapping into the workspace L-Dock frame).
 */
export const RedDokiaMark: React.FC<RedDokiaMarkProps> = ({
  size = 24,
  className
}) => {
  const uid = useId().replace(/:/g, '');
  const dockGradId = `rd-mark-dock-${uid}`;
  const portalGradId = `rd-mark-portal-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient
          id={dockGradId}
          x1="2"
          y1="8"
          x2="60"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4A608A" />
          <stop offset="100%" stopColor="#2D3C59" />
        </linearGradient>
        <linearGradient
          id={portalGradId}
          x1="26"
          y1="2"
          x2="62"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF4747" />
          <stop offset="100%" stopColor="#FD9466" />
        </linearGradient>
      </defs>
      <path
        d="M2 17C2 12.0294 6.02944 8 11 8H32V30C32 32.7614 34.2386 35 37 35H60V53C60 57.9706 55.9706 62 51 62H11C6.02944 62 2 57.9706 2 53V17Z"
        fill={`url(#${dockGradId})`}
        stroke="#647EB0"
        strokeWidth="3"
      />
      <path
        d="M13 42V51H22"
        stroke="#CBD5E1"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="23"
        y="5"
        width="38"
        height="38"
        rx="10.5"
        fill="#090C14"
        fillOpacity="0.5"
      />
      <rect
        x="26"
        y="2"
        width="36"
        height="36"
        rx="9.5"
        fill={`url(#${portalGradId})`}
      />
      <rect
        x="27"
        y="3"
        width="34"
        height="34"
        rx="8.5"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <rect
        x="33.5"
        y="9.5"
        width="15.5"
        height="5"
        rx="2.5"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
    </svg>
  );
};

export interface RedDokiaLogoProps {
  /** Rendered pixel height of the wordmark (`width` scales proportionally). */
  height?: number;
  className?: string;
}

/**
 * Official RedDokia wordmark logo (W6-A: Magnetic Snap-Corner frame +
 * two-tone `RedDokia` neo-grotesque wordmark).
 */
export const RedDokiaLogo: React.FC<RedDokiaLogoProps> = ({
  height = 24,
  className
}) => {
  const uid = useId().replace(/:/g, '');
  const redGradId = `rd-wm-red-${uid}`;

  return (
    <svg
      height={height}
      viewBox="0 0 183 46"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ display: 'block', width: 'auto', flexShrink: 0 }}
    >
      <defs>
        <linearGradient
          id={redGradId}
          x1="10"
          y1="10"
          x2="76"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF4747" />
          <stop offset="100%" stopColor="#FD9466" />
        </linearGradient>
      </defs>

      <path
        d="M2 14.5V6C2 4.619 3.119 3.5 4.5 3.5H13"
        stroke="#FF4D4D"
        strokeWidth="3.3"
        strokeLinecap="round"
      />

      <text
        x="10"
        y="36"
        fontFamily="'Inter', 'Segoe UI Variable Display', -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
        fontSize="36"
        fontWeight="800"
        letterSpacing="-0.042em"
      >
        <tspan fill={`url(#${redGradId})`}>Red</tspan>
        <tspan fill="currentColor">Dokia</tspan>
      </text>

      <path
        d="M181 31.5V40C181 41.381 179.881 42.5 178.5 42.5H170"
        stroke="#FD9466"
        strokeWidth="3.3"
        strokeLinecap="round"
      />
    </svg>
  );
};
