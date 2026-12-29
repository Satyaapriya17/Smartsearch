import React, { useState } from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import type { AnyResource, CoverMotif, CoverTone } from '../types';

interface ResourceArtProps {
  item: AnyResource;
  size?: 'thumb' | 'card' | 'preview' | 'hero';
  className?: string;
  hideCaption?: boolean;
}

const TONE_STYLES: Record<
  CoverTone,
  { bg: string; text: string; sub: string; accent: string; stroke: string }
> = {
  navy: {
    bg: 'bg-gradient-to-br from-[#1E2444] via-[#14182D] to-[#0D1020]',
    text: 'text-[#F4F1EA]',
    sub: 'text-[#B6BBCF]',
    accent: '#FF5A4E',
    stroke: 'rgba(244, 241, 234, 0.16)'
  },
  pearl: {
    bg: 'bg-gradient-to-br from-[#FCFBF7] via-[#F4F1EA] to-[#E6E0D3]',
    text: 'text-[#14182D]',
    sub: 'text-[#5C6074]',
    accent: '#FF5A4E',
    stroke: 'rgba(20, 24, 45, 0.14)'
  },
  coral: {
    bg: 'bg-gradient-to-br from-[#F06458] via-[#DC5146] to-[#B83B31]',
    text: 'text-[#F4F1EA]',
    sub: 'text-[#FDE4E1]',
    accent: '#F4F1EA',
    stroke: 'rgba(244, 241, 234, 0.24)'
  },
  slate: {
    bg: 'bg-gradient-to-br from-[#2C334E] via-[#20263D] to-[#151A2C]',
    text: 'text-[#F4F1EA]',
    sub: 'text-[#BCC2D6]',
    accent: '#FF5A4E',
    stroke: 'rgba(244, 241, 234, 0.16)'
  },
  terracotta: {
    bg: 'bg-gradient-to-br from-[#C85A4A] via-[#A94638] to-[#7D3127]',
    text: 'text-[#F4F1EA]',
    sub: 'text-[#F3DDD8]',
    accent: '#F4F1EA',
    stroke: 'rgba(244, 241, 234, 0.2)'
  },
  linen: {
    bg: 'bg-gradient-to-br from-[#EFECE4] via-[#E5DFD3] to-[#D8D0C1]',
    text: 'text-[#14182D]',
    sub: 'text-[#5A5750]',
    accent: '#FF5A4E',
    stroke: 'rgba(20, 24, 45, 0.14)'
  },
  indigo: {
    bg: 'bg-gradient-to-br from-[#25315E] via-[#1B2346] to-[#121730]',
    text: 'text-[#F4F1EA]',
    sub: 'text-[#BAC4E3]',
    accent: '#FF5A4E',
    stroke: 'rgba(244, 241, 234, 0.18)'
  },
  sand: {
    bg: 'bg-gradient-to-br from-[#EBE3D2] via-[#DFD5C0] to-[#CEC2AA]',
    text: 'text-[#14182D]',
    sub: 'text-[#595347]',
    accent: '#D94A40',
    stroke: 'rgba(20, 24, 45, 0.15)'
  }
};

function MotifGraphic({
  motif,
  stroke,
  accent
}: {
  motif: CoverMotif;
  stroke: string;
  accent: string;
}) {
  switch (motif) {
    case 'arch':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M26 108 V54 A34 34 0 0 1 94 54 V108" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M40 108 V56 A20 20 0 0 1 80 56 V108" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.85" />
          <line x1="16" y1="108" x2="104" y2="108" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <rect x="20" y="20" width="80" height="80" fill="none" stroke={stroke} strokeWidth="1.2" />
          <line x1="46" y1="20" x2="46" y2="100" stroke={stroke} strokeWidth="1" />
          <line x1="74" y1="20" x2="74" y2="100" stroke={stroke} strokeWidth="1" />
          <line x1="20" y1="46" x2="100" y2="46" stroke={stroke} strokeWidth="1" />
          <line x1="20" y1="74" x2="100" y2="74" stroke={stroke} strokeWidth="1" />
          <rect x="46" y="46" width="28" height="28" fill={accent} opacity="0.88" />
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <circle cx="60" cy="60" r="38" fill="none" stroke={stroke} strokeWidth="1.4" />
          <circle cx="60" cy="60" r="24" fill="none" stroke={stroke} strokeWidth="1" />
          <path d="M46 62 A14 14 0 0 1 74 62" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <polygon points="60,18 102,88 18,88" fill="none" stroke={stroke} strokeWidth="1.4" />
          <polygon points="60,36 86,88 34,88" fill={accent} opacity="0.22" stroke={accent} strokeWidth="1.4" />
          <line x1="60" y1="18" x2="60" y2="88" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <path d="M12 42 Q36 18 60 42 T108 42" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M12 62 Q36 38 60 62 T108 62" fill="none" stroke={accent} strokeWidth="2.2" />
          <path d="M12 82 Q36 58 60 82 T108 82" fill="none" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <rect x="20" y="20" width="80" height="80" fill="none" stroke={stroke} strokeWidth="1.4" />
          <rect x="34" y="34" width="52" height="52" fill="none" stroke={accent} strokeWidth="1.6" />
          <circle cx="60" cy="60" r="6" fill={accent} />
        </svg>
      );
    case 'stack':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <rect x="22" y="28" width="76" height="16" rx="2" fill="none" stroke={stroke} strokeWidth="1.3" />
          <rect x="22" y="52" width="76" height="16" rx="2" fill={accent} opacity="0.86" />
          <rect x="22" y="76" width="54" height="16" rx="2" fill="none" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'lines':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          {[28, 44, 60, 76, 92].map((y, idx) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2={idx === 2 ? 78 : idx === 4 ? 60 : 100}
              y2={y}
              stroke={idx === 2 ? accent : stroke}
              strokeWidth={idx === 2 ? '3' : '1.4'}
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
  }
}

export const ResourceArt: React.FC<ResourceArtProps> = ({
  item,
  size = 'card',
  className = '',
  hideCaption = false
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const tone = TONE_STYLES[item.coverTone];
  const hasValidPhoto = Boolean(item.imageUrl) && !imgFailed;

  if (size === 'thumb') {
    if (hasValidPhoto) {
      return (
        <div
          className={`relative w-11 h-14 rounded-md overflow-hidden shrink-0 shadow-sm ${className}`}
        >
          <img
            src={item.imageUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
      );
    }
    return (
      <div
        className={`relative w-11 h-14 rounded-md overflow-hidden shrink-0 flex items-center justify-center shadow-sm ${tone.bg} ${tone.text} ${className}`}
      >
        <div className="w-7 h-7 opacity-90">
          <MotifGraphic motif={item.coverMotif} stroke={tone.stroke} accent={tone.accent} />
        </div>
      </div>
    );
  }

  if (hasValidPhoto) {
    return (
      <div
        className={`relative overflow-hidden sheen-surface ${tone.bg} ${className}`}
      >
        <img
          src={item.imageUrl}
          alt={item.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14182D]/30 via-transparent to-white/10" />
      </div>
    );
  }

  const isBook = item.type === 'book';
  const shortCreator = item.creator.split('·')[0].trim();

  return (
    <div
      className={`relative overflow-hidden sheen-surface flex flex-col justify-between p-5 ${tone.bg} ${tone.text} ${
        isBook ? 'shadow-[inset_8px_0_16px_-10px_rgba(0,0,0,0.45)]' : ''
      } ${className}`}
    >
      {/* Subtle spine crease line for books */}
      {isBook && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-[10px] w-px bg-white/12"
        />
      )}

      {/* Top editorial line */}
      {!hideCaption && (
        <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-medium tracking-wide opacity-80">
          <span className="truncate">{item.category}</span>
          {isBook ? (
            <BookOpen className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
          ) : (
            <GraduationCap className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
          )}
        </div>
      )}

      {/* Center sculpted geometric motif */}
      <div
        className={`relative z-10 mx-auto flex items-center justify-center ${
          hideCaption ? 'mt-2 mb-auto w-20 h-20 sm:w-24 sm:h-24' : 'my-auto w-24 h-24 sm:w-28 sm:h-28'
        }`}
      >
        <MotifGraphic motif={item.coverMotif} stroke={tone.stroke} accent={tone.accent} />
      </div>

      {/* Bottom embossed typographic caption */}
      {!hideCaption && (
        <div className="relative z-10 pt-2 border-t border-current/12">
          <p
            className={`font-display font-medium leading-tight line-clamp-2 ${
              size === 'preview' ? 'text-xl' : 'text-[15px]'
            }`}
          >
            {item.title}
          </p>
          <p className={`text-[11px] mt-1 truncate ${tone.sub}`}>{shortCreator}</p>
        </div>
      )}
    </div>
  );
};
