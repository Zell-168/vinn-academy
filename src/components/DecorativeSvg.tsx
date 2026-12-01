import React from 'react';

interface SvgArtProps {
  className?: string;
}

export const UpwardArrowLineArt: React.FC<SvgArtProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M28 200 L88 140 L128 164 L204 52"
      stroke="#E10600"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M164 52 H204 V92"
      stroke="#E10600"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="88" cy="140" r="4" stroke="#E10600" strokeWidth="1.5" />
    <circle cx="128" cy="164" r="4" stroke="#E10600" strokeWidth="1.5" />
    <line x1="20" y1="216" x2="220" y2="216" stroke="#E10600" strokeWidth="1.5" strokeDasharray="4 6" />
  </svg>
);

export const StorefrontLineArt: React.FC<SvgArtProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M32 76 L48 36 H232 L248 76"
      stroke="#E10600"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M32 76 C32 90 48 98 62 98 C76 98 86 90 86 76 C86 90 96 98 112 98 C128 98 138 90 138 76 C138 90 148 98 164 98 C180 98 190 90 190 76 C190 90 202 98 218 98 C234 98 248 90 248 76"
      stroke="#E10600"
      strokeWidth="1.5"
    />
    <rect x="44" y="96" width="192" height="96" stroke="#E10600" strokeWidth="1.5" />
    <rect x="64" y="116" width="76" height="52" stroke="#E10600" strokeWidth="1.5" />
    <rect x="160" y="116" width="52" height="76" stroke="#E10600" strokeWidth="1.5" />
    <line x1="24" y1="192" x2="256" y2="192" stroke="#E10600" strokeWidth="1.5" />
  </svg>
);

export const NetworkNodesLineArt: React.FC<SvgArtProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 320 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Followers cluster */}
    <circle cx="44" cy="48" r="5" stroke="#E10600" strokeWidth="1.5" />
    <circle cx="36" cy="102" r="5" stroke="#E10600" strokeWidth="1.5" />
    <circle cx="52" cy="154" r="5" stroke="#E10600" strokeWidth="1.5" />
    <circle cx="106" cy="76" r="6" stroke="#E10600" strokeWidth="1.5" />
    <circle cx="108" cy="132" r="6" stroke="#E10600" strokeWidth="1.5" />

    {/* Bridge node (Vinn Formula) */}
    <circle cx="176" cy="100" r="10" stroke="#E10600" strokeWidth="1.5" />

    {/* Stores / Franchise nodes */}
    <rect x="248" y="34" width="24" height="22" stroke="#E10600" strokeWidth="1.5" />
    <rect x="256" y="90" width="26" height="22" stroke="#E10600" strokeWidth="1.5" />
    <rect x="248" y="144" width="24" height="22" stroke="#E10600" strokeWidth="1.5" />

    {/* Connections */}
    <line x1="49" y1="50" x2="100" y2="74" stroke="#E10600" strokeWidth="1.5" />
    <line x1="41" y1="101" x2="100" y2="78" stroke="#E10600" strokeWidth="1.5" />
    <line x1="41" y1="103" x2="102" y2="130" stroke="#E10600" strokeWidth="1.5" />
    <line x1="57" y1="152" x2="102" y2="134" stroke="#E10600" strokeWidth="1.5" />
    <line x1="112" y1="78" x2="166" y2="98" stroke="#E10600" strokeWidth="1.5" />
    <line x1="114" y1="130" x2="166" y2="102" stroke="#E10600" strokeWidth="1.5" />
    <line x1="186" y1="95" x2="248" y2="46" stroke="#E10600" strokeWidth="1.5" />
    <line x1="186" y1="100" x2="256" y2="100" stroke="#E10600" strokeWidth="1.5" />
    <line x1="186" y1="105" x2="248" y2="154" stroke="#E10600" strokeWidth="1.5" />
  </svg>
);
