import React, { useState } from 'react';
import { Play, X, Star, ShieldCheck, MapPin, TrendingUp, CheckCircle, Volume2, Award } from 'lucide-react';

export default function VideoModal({ isOpen, onClose, testimonial }) {
  const [isPlaying, setIsPlaying] = useState(true);

  if (!isOpen || !testimonial) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-estate-950/90 backdrop-blur-md animate-fadeIn">
      {/* Modal Dialog Container */}
      <div className="relative w-full max-w-4xl bg-estate-900 border border-estate-700/80 rounded-2xl overflow-hidden shadow-2xl">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-estate-800 bg-estate-950">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs font-serif uppercase tracking-widest text-gold-400 font-semibold">
              4K Client Estate Case Study • {testimonial.estateLocation}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-estate-400 hover:text-white hover:bg-estate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Simulated Video Player Screen */}
        <div className="relative aspect-video w-full bg-black overflow-hidden group">
          <img 
            src={testimonial.coverImage} 
            alt={testimonial.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-estate-950 via-estate-950/30 to-black/40" />

          {/* Playing Simulation Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-20 h-20 rounded-full bg-gold-500/90 hover:bg-gold-400 text-estate-950 flex items-center justify-center shadow-gold-glow hover:scale-110 transition-all duration-300"
              aria-label="Toggle playback"
            >
              <Play className="w-8 h-8 fill-estate-950 translate-x-0.5" />
            </button>
          </div>

          {/* Video Lower Third Badge */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 p-4 rounded-xl bg-estate-950/85 backdrop-blur-md border border-estate-800">
            <div>
              <div className="flex items-center gap-2 text-xs text-gold-400 font-serif uppercase tracking-wider mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{testimonial.estateLocation}</span>
                <span>•</span>
                <span>{testimonial.homeowner}</span>
              </div>
              <h4 className="text-base sm:text-lg font-serif font-bold text-white">
                "{testimonial.headlineQuote}"
              </h4>
            </div>

            {/* Equity Stat Pill */}
            <div className="flex-shrink-0 bg-estate-900 border border-gold-500/30 px-3.5 py-1.5 rounded-lg text-right">
              <div className="text-[10px] uppercase tracking-wider text-estate-400">Verified Equity Added</div>
              <div className="text-sm sm:text-base font-bold text-gold-300 flex items-center gap-1 justify-end">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                {testimonial.equityAdded}
              </div>
            </div>
          </div>
        </div>

        {/* Extended Case Study Details */}
        <div className="p-6 sm:p-8 space-y-4 bg-estate-950/60">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-estate-800 pb-4">
            <div className="flex items-center gap-2">
              <div className="flex text-gold-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400" />
                ))}
              </div>
              <span className="text-xs font-semibold text-estate-300">5.0 Master Mason Quality Rating</span>
            </div>

            <div className="flex items-center gap-3 text-xs text-estate-400">
              <span className="inline-flex items-center gap-1 text-gold-300">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                25-Yr Structural Foundation
              </span>
              <span>•</span>
              <span className="text-estate-300">Completion: {testimonial.completionTime}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-3 rounded-lg bg-estate-900 border border-estate-800">
              <div className="font-serif uppercase tracking-wider text-estate-400 text-[10px]">Architectural Scope</div>
              <div className="font-semibold text-estate-100 mt-1">{testimonial.scope}</div>
            </div>
            <div className="p-3 rounded-lg bg-estate-900 border border-estate-800">
              <div className="font-serif uppercase tracking-wider text-estate-400 text-[10px]">Natural Materials Sourced</div>
              <div className="font-semibold text-estate-100 mt-1">{testimonial.materials}</div>
            </div>
            <div className="p-3 rounded-lg bg-estate-900 border border-estate-800">
              <div className="font-serif uppercase tracking-wider text-estate-400 text-[10px]">Homeowner Experience</div>
              <div className="font-semibold text-estate-100 mt-1">{testimonial.verdict}</div>
            </div>
          </div>

          <p className="text-sm text-estate-300 italic pt-1">
            "{testimonial.fullTestimonial}"
          </p>
        </div>
      </div>
    </div>
  );
}
