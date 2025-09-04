
import React from 'react';

export const VocationalIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m16 16-4-4 4-4" />
    <path d="m8 16 4-4-4-4" />
    <path d="M2 12h2.5" />
    <path d="M19.5 12H22" />
    <path d="M12 2v2.5" />
    <path d="M12 19.5V22" />
    <circle cx="12" cy="12" r="10" />
  </svg>
);
