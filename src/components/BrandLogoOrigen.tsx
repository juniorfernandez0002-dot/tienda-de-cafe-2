import React from 'react';

interface BrandLogoOrigenProps {
  className?: string;
  light?: boolean;
  size?: number;
}

export const BrandLogoOrigen: React.FC<BrandLogoOrigenProps> = ({
  className = 'w-9 h-9',
  light = false,
  size = 38,
}) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
      role="img"
      aria-label="Origen Alto Tostaduría de Café"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="9"
        fill={light ? '#26180F' : '#1A120B'}
        stroke={light ? '#D97706' : '#B45309'}
        strokeWidth="1.8"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="8.5"
        ry="11.5"
        transform="rotate(-22 20 20)"
        fill="#C26D2D"
      />
      <path
        d="M16.2 10.6C18.8 15.2 21.2 18.8 19.6 22.8C18.5 25.5 21.4 27.6 23.8 29.4"
        stroke={light ? '#26180F' : '#1A120B'}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
};
