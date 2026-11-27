import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ size = 'default', showTagline = true, className = '' }) {
  const isCompact = size === 'compact';
  const isLarge = size === 'large';

  return (
    <Link 
      to="/" 
      className={`group inline-flex items-center gap-3.5 transition-transform duration-300 hover:scale-[1.01] ${className}`}
      aria-label="Durham Custom Hardscaping - Home"
    >
      {/* Precision Keystone Emblem */}
      <div className={`relative flex-shrink-0 ${isCompact ? 'w-9 h-9' : isLarge ? 'w-14 h-14' : 'w-11 h-11'}`}>
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full drop-shadow-md transition-transform duration-500 group-hover:rotate-6"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2D1" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8E6322" />
            </linearGradient>
            <linearGradient id="logoStoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E2837" />
              <stop offset="100%" stopColor="#0E1318" />
            </linearGradient>
          </defs>

          {/* Architectural Keystone Hexagon Shield */}
          <polygon 
            points="50,6 92,26 92,74 50,94 8,74 8,26" 
            fill="url(#logoStoneGrad)" 
            stroke="url(#logoGoldGrad)" 
            strokeWidth="3.5"
            className="group-hover:stroke-gold-400 transition-colors"
          />

          {/* Facet Geometries */}
          <polygon points="50,6 50,50 8,26" fill="rgba(255,255,255,0.06)" />
          <polygon points="50,6 92,26 50,50" fill="rgba(212,175,55,0.12)" />
          <polygon points="92,26 92,74 50,50" fill="rgba(0,0,0,0.3)" />
          <polygon points="50,94 8,74 50,50" fill="rgba(212,175,55,0.06)" />

          {/* Masonry Chiseled 'D' Monogram */}
          <path 
            d="M38 30 H50 C61 30 67 38 67 50 C67 62 61 70 50 70 H38 Z" 
            fill="none" 
            stroke="url(#logoGoldGrad)" 
            strokeWidth="4" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
          <line x1="38" y1="26" x2="38" y2="74" stroke="#FFF2D1" strokeWidth="5" strokeLinecap="round" />

          {/* Gold Diamond Keystone Crown */}
          <polygon points="50,14 54,20 50,26 46,20" fill="url(#logoGoldGrad)" />
        </svg>

        {/* Ambient Glow on hover */}
        <div className="absolute inset-0 bg-gold-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-1.5">
          <span className={`font-serif font-bold tracking-[0.18em] uppercase text-estate-50 transition-colors group-hover:text-gold-200 ${
            isCompact ? 'text-lg leading-tight' : isLarge ? 'text-2xl leading-tight' : 'text-xl leading-tight'
          }`}>
            Durham
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 self-center opacity-80" />
        </div>
        
        <span className={`font-sans font-semibold tracking-[0.26em] uppercase text-gold-400/90 ${
          isCompact ? 'text-[9px]' : isLarge ? 'text-[12px]' : 'text-[10px]'
        }`}>
          Custom Hardscaping
        </span>

        {showTagline && !isCompact && (
          <span className="text-[9px] tracking-[0.15em] text-estate-400 uppercase hidden sm:block mt-0.5">
            Duke Forest • Hope Valley
          </span>
        )}
      </div>
    </Link>
  );
}
