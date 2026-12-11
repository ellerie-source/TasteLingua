import React, { useState } from 'react';
import { SoulFoodDish } from '../types';

interface DishVisualProps {
  dish: SoulFoodDish;
  className?: string;
  imgClassName?: string;
  dimmed?: boolean;
}

/**
 * Custom editorial culinary artwork for dishes without photographic assets,
 * and automatic fallback if an image asset ever fails to load (Zero-Broken-Image Policy).
 */
const CulinaryIllustration: React.FC<{ dish: SoulFoodDish; dimmed?: boolean }> = ({ dish, dimmed }) => {
  const isFries = dish.id === 'mackerel-tempura';
  const isCoffee = dish.id === 'espresso-chocolate';

  return (
    <div
      className={`w-full h-full relative overflow-hidden flex items-center justify-center ${
        isCoffee
          ? 'bg-gradient-to-br from-[#2C1E18] via-[#1C1411] to-[#0F0B09]'
          : 'bg-gradient-to-br from-[#F4E6CC] via-[#E8CFA1] to-[#D4A762]'
      } ${dimmed ? 'grayscale contrast-75 brightness-75' : ''}`}
    >
      {/* Subtle geometric radial plate lines */}
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full object-cover"
        aria-label={dish.nameZh}
        role="img"
      >
        <defs>
          <radialGradient id={`glow-${dish.id}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={isCoffee ? '#6F4E37' : '#FFF7E6'} stopOpacity="0.45" />
            <stop offset="100%" stopColor={isCoffee ? '#120C0A' : '#B97A28'} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#glow-${dish.id})`} />

        {isFries ? (
          /* Artisan Golden French Fries in Bistro Paper Cone */
          <g transform="translate(200,155)">
            <ellipse cx="0" cy="78" rx="95" ry="18" fill="#8C5319" opacity="0.22" />
            {/* Crisp fries sticks */}
            <rect x="-52" y="-76" width="14" height="92" rx="3" transform="rotate(-12 -45 -30)" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
            <rect x="-32" y="-90" width="14" height="104" rx="3" transform="rotate(-5 -25 -38)" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
            <rect x="-12" y="-96" width="15" height="110" rx="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
            <rect x="8" y="-88" width="14" height="102" rx="3" transform="rotate(6 15 -37)" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
            <rect x="28" y="-74" width="14" height="90" rx="3" transform="rotate(13 35 -29)" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
            <rect x="-22" y="-78" width="13" height="86" rx="3" transform="rotate(-2 -15 -35)" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
            <rect x="2" y="-82" width="13" height="92" rx="3" transform="rotate(3 8 -36)" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.2" />
            {/* Kraft Bistro Cone */}
            <polygon points="-58,-18 58,-18 28,80 -28,80" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <polygon points="-58,-18 0,-18 -6,80 -28,80" fill="#FEF3C7" opacity="0.7" />
            {/* Sea salt crystals */}
            <circle cx="-18" cy="-58" r="2" fill="#FFFFFF" />
            <circle cx="14" cy="-64" r="2.2" fill="#FFFFFF" />
            <circle cx="-4" cy="-42" r="1.8" fill="#FFFFFF" />
            <circle cx="26" cy="-48" r="1.8" fill="#FFFFFF" />
          </g>
        ) : isCoffee ? (
          /* Steaming Italian Espresso Cup with Golden Crema & Beans */
          <g transform="translate(200,162)">
            {/* Saucer */}
            <ellipse cx="0" cy="48" rx="92" ry="22" fill="#F5EFE6" stroke="#D6C7B2" strokeWidth="2" />
            <ellipse cx="0" cy="46" rx="64" ry="14" fill="#E7DCCB" />
            {/* Cup handle */}
            <path d="M52,-10 C82,-10 84,26 48,28" fill="none" stroke="#F5EFE6" strokeWidth="9" strokeLinecap="round" />
            {/* Demitasse cup body */}
            <path d="M-54,-24 L54,-24 C50,24 34,46 0,46 C-34,46 -50,24 -54,-24 Z" fill="#FAF6F0" stroke="#D6C7B2" strokeWidth="2" />
            {/* Crema surface */}
            <ellipse cx="0" cy="-24" rx="52" ry="15" fill="#4A2C1D" />
            <ellipse cx="0" cy="-24" rx="44" ry="11" fill="#C28135" opacity="0.85" />
            <path d="M-22,-24 Q0,-30 22,-24 Q0,-18 -22,-24 Z" fill="#6F4428" opacity="0.7" />
            {/* Delicate steam */}
            <path d="M-16,-48 Q-24,-66 -12,-82" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
            <path d="M4,-52 Q14,-72 2,-90" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
            {/* Roasted coffee beans */}
            <g transform="translate(-76, 56) rotate(-25)">
              <ellipse cx="0" cy="0" rx="11" ry="7" fill="#3E2723" />
              <path d="M-9,0 Q0,3 9,0" stroke="#1B0F0A" strokeWidth="1.8" fill="none" />
            </g>
            <g transform="translate(72, 58) rotate(20)">
              <ellipse cx="0" cy="0" rx="10" ry="6.5" fill="#4E342E" />
              <path d="M-8,0 Q0,-3 8,0" stroke="#1B0F0A" strokeWidth="1.8" fill="none" />
            </g>
          </g>
        ) : (
          /* Generic Minimalist Gastronomy Emblem Fallback */
          <g transform="translate(200,150)">
            <circle cx="0" cy="0" r="68" fill="#FAF6F0" stroke="#D6C7B2" strokeWidth="2" />
            <circle cx="0" cy="0" r="50" fill="none" stroke="#D97706" strokeWidth="1" strokeDasharray="4 4" />
            <text x="0" y="14" textAnchor="middle" fontSize="42">{dish.flag}</text>
          </g>
        )}
      </svg>
    </div>
  );
};

export const DishVisual: React.FC<DishVisualProps> = ({
  dish,
  className = '',
  imgClassName = '',
  dimmed = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (dish.imageUrl && !imgError) {
    return (
      <img
        src={dish.imageUrl}
        alt={dish.nameZh}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${dimmed ? 'grayscale contrast-75 brightness-75' : ''} ${imgClassName} ${className}`}
      />
    );
  }

  return (
    <div className={`w-full h-full ${className}`}>
      <CulinaryIllustration dish={dish} dimmed={dimmed} />
    </div>
  );
};
