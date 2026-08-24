import React from 'react';
import { EMBLEM_LOGO_BASE64 } from '../data/emblemLogo';

interface Props {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'navy' | 'gold' | 'white' | 'dark' | 'image';
  showText?: boolean;
}

export const NationalEmblem: React.FC<Props> = ({
  className = '',
  size = 'md',
  variant = 'navy',
  showText = false,
}) => {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  // If explicit image is requested or default fallback
  if (variant === 'image') {
    return (
      <div className={`inline-flex flex-col items-center justify-center shrink-0 ${className}`}>
        <img
          src={EMBLEM_LOGO_BASE64}
          alt="State Emblem of India"
          className={`${sizeClasses[size]} object-contain mix-blend-multiply select-none`}
          referrerPolicy="no-referrer"
        />
        {showText && (
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#0B2545] font-serif mt-1">
            सत्यमेव जयते
          </span>
        )}
      </div>
    );
  }

  // Color mappings for high-definition vector heraldry
  const colorStyles = {
    navy: {
      fill: '#0B2545',
      accent: '#133E68',
      text: 'text-[#0B2545]',
      gold: false,
    },
    dark: {
      fill: '#1E293B',
      accent: '#334155',
      text: 'text-slate-900',
      gold: false,
    },
    gold: {
      fill: '#D4AF37',
      accent: '#F3E5AB',
      text: 'text-[#E8C85A]',
      gold: true,
    },
    white: {
      fill: '#FFFFFF',
      accent: '#E2E8F0',
      text: 'text-white',
      gold: false,
    },
  };

  const current = colorStyles[variant] || colorStyles.navy;

  return (
    <div className={`inline-flex flex-col items-center justify-center shrink-0 ${className}`}>
      <svg
        className={`${sizeClasses[size]} ${current.gold ? 'drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]' : 'drop-shadow-sm'}`}
        viewBox="0 0 120 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Lion Capital of Ashoka - State Emblem of India"
      >
        <g fill={current.fill}>
          {/* ================= LIONS PROFILE ================= */}
          {/* Central Lion Head */}
          <path d="M60 10 C50 10 44 17 44 26 C44 33 47 38 52 42 C49 46 48 52 48 58 L72 58 C72 52 71 46 68 42 C73 38 76 33 76 26 C76 17 70 10 60 10 Z" />
          
          {/* Central Lion Snout & Whisker Pads */}
          <ellipse cx="60" cy="27" rx="5" ry="3.5" fill={current.accent} />
          <circle cx="56.5" cy="22" r="1.5" fill={current.accent} />
          <circle cx="63.5" cy="22" r="1.5" fill={current.accent} />
          <circle cx="60" cy="26" r="1" fill={current.fill} />
          
          {/* Left Lion Head & Mane */}
          <path d="M34 22 C27 22 21 28 21 37 C21 44 25 49 30 52 C32 56 36 60 42 63 L49 55 C43 52 41 47 41 41 C41 35 44 30 49 28 C45 24 39 22 34 22 Z" opacity="0.95" />
          <ellipse cx="29" cy="38" rx="4" ry="3" fill={current.accent} />
          <circle cx="27" cy="33" r="1.2" fill={current.accent} />

          {/* Right Lion Head & Mane */}
          <path d="M86 22 C93 22 99 28 99 37 C99 44 95 49 90 52 C88 56 84 60 78 63 L71 55 C77 52 79 47 79 41 C79 35 76 30 71 28 C75 24 81 22 86 22 Z" opacity="0.95" />
          <ellipse cx="91" cy="38" rx="4" ry="3" fill={current.accent} />
          <circle cx="93" cy="33" r="1.2" fill={current.accent} />

          {/* Mane Locks & Strands */}
          <path d="M52 38 C48 42 46 48 46 54 L54 54 C54 48 55 43 57 39 Z" opacity="0.8" fill={current.accent} />
          <path d="M68 38 C72 42 74 48 74 54 L66 54 C66 48 65 43 63 39 Z" opacity="0.8" fill={current.accent} />
          <path d="M57 44 L63 44 L60 54 Z" opacity="0.7" fill={current.accent} />

          {/* Crown Ear Details */}
          <circle cx="48" cy="14" r="2.2" />
          <circle cx="72" cy="14" r="2.2" />
          <circle cx="23" cy="27" r="1.8" />
          <circle cx="97" cy="27" r="1.8" />

          {/* ================= ABACUS PLATFORM ================= */}
          {/* Upper Pedestal Molding */}
          <rect x="18" y="65" width="84" height="6" rx="2" />
          <rect x="14" y="71" width="92" height="15" rx="1.5" />

          {/* Central Ashoka Chakra (Dharma Chakra 24 Spokes Concept) */}
          <circle cx="60" cy="78.5" r="6" fill={current.accent} />
          <circle cx="60" cy="78.5" r="4.5" fill={current.fill} />
          <circle cx="60" cy="78.5" r="1.5" fill={current.accent} />

          {/* Left Guardian (Galloping Horse Silhouette on Abacus) */}
          <path d="M25 78 C25 76 28 74 31 75 L35 77 L38 76 C40 78 38 82 35 82 L30 82 Z" fill={current.accent} />

          {/* Right Guardian (Bull Silhouette on Abacus) */}
          <path d="M85 78 C85 76 88 74 91 75 L95 77 L97 79 C97 82 94 82 90 82 L85 82 Z" fill={current.accent} />

          {/* Left Mini Wheel */}
          <circle cx="45" cy="78.5" r="2" fill={current.accent} />
          {/* Right Mini Wheel */}
          <circle cx="75" cy="78.5" r="2" fill={current.accent} />

          {/* ================= BELL LOTUS & LOWER PLINTH ================= */}
          {/* Inverted Bell Lotus Base */}
          <path d="M22 88 C22 100 36 106 60 106 C84 106 98 100 98 88 Z" opacity="0.9" />
          {/* Lotus Petal Strands */}
          <path d="M42 88 C44 96 52 102 60 102 C68 102 76 96 78 88 Z" fill={current.accent} opacity="0.6" />
          <path d="M50 88 C52 94 56 98 60 98 C64 98 68 94 70 88 Z" fill={current.fill} />

          {/* Step Plinth Base */}
          <rect x="12" y="108" width="96" height="5" rx="1.5" />
          <rect x="20" y="114" width="80" height="4" rx="1" opacity="0.8" />
        </g>
      </svg>

      {showText && (
        <span className={`text-[9px] font-extrabold uppercase tracking-widest font-serif mt-1 ${current.text}`}>
          सत्यमेव जयते
        </span>
      )}
    </div>
  );
};


