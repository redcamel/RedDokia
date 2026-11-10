import React, { useId } from 'react';

export interface RedDokiaLogoProps {
  /** Rendered pixel height of the wordmark (`width` scales proportionally). */
  height?: number;
  className?: string;
}

/**
 * Official RedDokia pure wordmark logo (W6-A: Magnetic Snap-Corner frame +
 * two-tone `RedDokia` neo-grotesque wordmark without redundant icon clutter).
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
