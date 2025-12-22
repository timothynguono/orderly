import React from 'react';

const Svg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    {...props}
  />
);

export const MoneyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M12 1v2" />
    <path d="M17 21v-2" />
    <path d="M3 7h18" />
    <path d="M6 4v2a4 4 0 004 4h4a4 4 0 004-4V4" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 15v6" />
  </Svg>
);

export const ChartIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M3 3v18h18" />
    <path d="M7 13l4-4 4 6 4-10" />
  </Svg>
);

export const CartIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M6 6h15l-1.5 9h-11z" />
    <circle cx="9" cy="20" r="1" />
    <circle cx="18" cy="20" r="1" />
  </Svg>
);

export const CardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20" />
  </Svg>
);

export const BoxIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M21 16V8a2 2 0 00-1-1.73L13 3l-7 3.27A2 2 0 005 8v8a2 2 0 001 1.73L11 21l7-3.27A2 2 0 0021 16z" />
    <path d="M3 8l9 6 9-6" />
  </Svg>
);

export const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v6l4 2" />
  </Svg>
);

export const WarningIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </Svg>
);

export const UsersIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M17 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </Svg>
);

export const RepeatIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M21 7v6h-6" />
    <path d="M3 17v-6h6" />
  </Svg>
);

export const StarIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M12 .587l3.668 7.431L24 9.748l-6 5.848L19.336 24 12 20.202 4.664 24 6 15.596 0 9.748l8.332-1.73L12 .587z" />
  </Svg>
);

export const TrophyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Svg {...props}>
    <path d="M8 21h8" />
    <path d="M6 3h12v5a4 4 0 01-4 4H10a4 4 0 01-4-4V3z" />
    <path d="M3 7a4 4 0 004 4" />
    <path d="M21 7a4 4 0 01-4 4" />
  </Svg>
);

export default null;
