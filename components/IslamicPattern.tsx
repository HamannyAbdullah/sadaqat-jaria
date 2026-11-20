import React from 'react';

interface IslamicPatternProps {
  className?: string;
  opacity?: number;
}

export default function IslamicPattern({ className = "", opacity = 0.04 }: IslamicPatternProps) {
  return (
    <div 
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-0 ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="islamic-star-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
            {/* Eight point Islamic geometric star */}
            <g transform="translate(40,40)" stroke="#d4af37" strokeWidth="1" fill="none">
              <rect x="-18" y="-18" width="36" height="36" />
              <rect x="-18" y="-18" width="36" height="36" transform="rotate(45)" />
              <circle cx="0" cy="0" r="10" />
              <circle cx="0" cy="0" r="26" strokeDasharray="2,2" />
              <line x1="-40" y1="0" x2="40" y2="0" />
              <line x1="0" y1="-40" x2="0" y2="40" />
              <line x1="-28" y1="-28" x2="28" y2="28" />
              <line x1="-28" y1="28" x2="28" y2="-28" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-star-pattern)" />
      </svg>
    </div>
  );
}
