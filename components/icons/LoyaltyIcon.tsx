
import React from 'react';
import type { SVGProps } from 'react';

export const LoyaltyIcon: React.FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H2.828a2 2 0 0 0-2 2v8.343a2 2 0 0 0 .586 1.414l8.586 8.586a2 2 0 0 0 2.828 0l8.586-8.586a2 2 0 0 0 0-2.828l-8.586-8.586z" />
    <line x1="7" x2="7.01" y1="7" y2="7" />
  </svg>
);
