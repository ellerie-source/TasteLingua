import React from 'react';

/**
 * Cute illustrated food backdrop rendered behind the main cards.
 * Uses soft pastel kawaii food vectors on a warm vanilla-cream canvas.
 */
export const CuteFoodBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-br from-[#FFF8EC] via-[#FFF3DF] to-[#FDEBD2]"
      aria-hidden="true"
    >
      {/* Repeating cute food pattern SVG */}
      <svg className="w-full h-full opacity-55" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="cute-food-pattern"
            x="0"
            y="0"
            width="280"
            height="280"
            patternUnits="userSpaceOnUse"
          >
            {/* 1. Cute Smiling Pizza Slice */}
            <g transform="translate(46, 48) rotate(-14)">
              <path d="M-22,-18 Q0,-26 22,-18 L24,-10 Q0,-18 -24,-10 Z" fill="#F59E0B" opacity="0.45" />
              <path d="M-22,-10 L22,-10 L0,26 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8" strokeLinejoin="round" />
              <circle cx="-6" cy="-1" r="3.5" fill="#EF4444" opacity="0.7" />
              <circle cx="7" cy="4" r="3" fill="#EF4444" opacity="0.7" />
              <circle cx="-4" cy="9" r="1.2" fill="#78350F" />
              <circle cx="4" cy="9" r="1.2" fill="#78350F" />
              <path d="M-2,12 Q0,14 2,12" stroke="#78350F" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>

            {/* 2. Cute Ramen Bowl */}
            <g transform="translate(195, 52) rotate(10)">
              <path d="M-12,-24 Q-15,-32 -10,-38" stroke="#F59E0B" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.6" />
              <path d="M0,-26 Q-3,-34 2,-40" stroke="#F59E0B" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.6" />
              <path d="M12,-24 Q9,-32 14,-38" stroke="#F59E0B" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.6" />
              {/* Chopsticks */}
              <line x1="-22" y1="-22" x2="20" y2="-16" stroke="#B45309" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
              <line x1="-22" y1="-17" x2="20" y2="-14" stroke="#B45309" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
              {/* Bowl */}
              <path d="M-24,-10 L24,-10 C22,12 12,18 0,18 C-12,18 -22,12 -24,-10 Z" fill="#FCA5A5" stroke="#DC2626" strokeWidth="1.8" />
              <rect x="-10" y="18" width="20" height="4" rx="2" fill="#DC2626" opacity="0.6" />
              {/* Cute face */}
              <circle cx="-7" cy="2" r="1.4" fill="#7F1D1D" />
              <circle cx="7" cy="2" r="1.4" fill="#7F1D1D" />
              <path d="M-3,5 Q0,8 3,5" stroke="#7F1D1D" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            </g>

            {/* 3. Cute Croissant */}
            <g transform="translate(120, 136) rotate(-8)">
              <ellipse cx="0" cy="0" rx="24" ry="13" fill="#FCD34D" stroke="#D97706" strokeWidth="1.8" />
              <path d="M-10,-11 Q-6,0 -10,11" stroke="#D97706" strokeWidth="1.5" fill="none" />
              <path d="M10,-11 Q6,0 10,11" stroke="#D97706" strokeWidth="1.5" fill="none" />
              <circle cx="-4" cy="0" r="1.3" fill="#78350F" />
              <circle cx="4" cy="0" r="1.3" fill="#78350F" />
              <path d="M-2,3 Q0,5 2,3" stroke="#78350F" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>

            {/* 4. Cute Strawberry Cupcake / Cake */}
            <g transform="translate(52, 204) rotate(8)">
              {/* Wrapper */}
              <polygon points="-16,2 16,2 12,22 -12,22" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.6" />
              {/* Frosting */}
              <path d="M-18,2 C-20,-10 -8,-16 0,-16 C8,-16 20,-10 18,2 Z" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.6" />
              {/* Berry on top */}
              <circle cx="0" cy="-19" r="5" fill="#F43F5E" />
              <circle cx="-5" cy="-4" r="1.3" fill="#831843" />
              <circle cx="5" cy="-4" r="1.3" fill="#831843" />
              <path d="M-2,-1 Q0,1 2,-1" stroke="#831843" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>

            {/* 5. Cute Salmon Sushi Nigiri */}
            <g transform="translate(210, 200) rotate(-10)">
              {/* Rice */}
              <rect x="-20" y="-4" width="40" height="18" rx="7" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.6" />
              {/* Salmon slice */}
              <path d="M-22,-2 C-22,-13 22,-13 22,-2 C22,3 -22,3 -22,-2 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="1.6" />
              <line x1="-10" y1="-9" x2="-4" y2="-1" stroke="#FFEDD5" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="-10" x2="8" y2="-1" stroke="#FFEDD5" strokeWidth="1.5" strokeLinecap="round" />
              {/* Cute face on rice */}
              <circle cx="-5" cy="7" r="1.2" fill="#44403C" />
              <circle cx="5" cy="7" r="1.2" fill="#44403C" />
              <path d="M-2,9 Q0,11 2,9" stroke="#44403C" strokeWidth="1.1" fill="none" strokeLinecap="round" />
            </g>

            {/* 6. Cute Burger */}
            <g transform="translate(135, 250) rotate(5)">
              <path d="M-18,-4 C-18,-16 18,-16 18,-4 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.6" />
              <path d="M-19,-1 Q-10,3 0,-1 Q10,3 19,-1" stroke="#4ADE80" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <rect x="-18" y="2" width="36" height="5" rx="2.5" fill="#92400E" />
              <path d="M-17,8 L17,8 C17,14 -17,14 -17,8 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.6" />
              <circle cx="-5" cy="-8" r="1.1" fill="#78350F" />
              <circle cx="5" cy="-8" r="1.1" fill="#78350F" />
            </g>

            {/* Tiny decorative stars & sparkles */}
            <circle cx="122" cy="40" r="2.5" fill="#F59E0B" opacity="0.45" />
            <circle cx="250" cy="128" r="3" fill="#FB7185" opacity="0.35" />
            <circle cx="24" cy="126" r="2.5" fill="#34D399" opacity="0.4" />
            <circle cx="135" cy="195" r="2" fill="#F59E0B" opacity="0.45" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cute-food-pattern)" />
      </svg>
    </div>
  );
};
