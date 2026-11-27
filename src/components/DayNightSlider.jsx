import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Sun, Moon, Sparkles, SlidersHorizontal, Eye, Flame, Droplets, Lightbulb } from 'lucide-react';

export default function DayNightSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="w-full space-y-6">
      {/* Slider Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-estate-900/90 border border-estate-800 p-4 rounded-xl">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-gold-400" />
          <span className="text-xs font-serif uppercase tracking-widest text-estate-200">
            Interactive Day-to-Night Estate Simulation
          </span>
        </div>

        {/* Preset quick buttons */}
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setSliderPos(100)}
            className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all ${
              sliderPos > 70 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-medium' 
                : 'text-estate-400 hover:text-white bg-estate-800/40'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>Daytime Masonry</span>
          </button>

          <button
            onClick={() => setSliderPos(50)}
            className={`px-3 py-1.5 rounded-md transition-all ${
              sliderPos >= 30 && sliderPos <= 70 
                ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 font-medium' 
                : 'text-estate-400 hover:text-white bg-estate-800/40'
            }`}
          >
            <span>Split 50 / 50</span>
          </button>

          <button
            onClick={() => setSliderPos(0)}
            className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all ${
              sliderPos < 30 
                ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40 font-medium' 
                : 'text-estate-400 hover:text-white bg-estate-800/40'
            }`}
          >
            <Moon className="w-3.5 h-3.5 text-blue-400" />
            <span>Night Illumination</span>
          </button>
        </div>
      </div>

      {/* Interactive Drag Stage */}
      <div 
        ref={containerRef}
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX);
        }}
        className="relative w-full h-[400px] sm:h-[500px] lg:h-[580px] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-estate-800 shadow-2xl group"
      >
        {/* Layer 1: Nighttime Illuminated Scene (Base) */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1920&auto=format&fit=crop')`,
          }}
        >
          {/* Night Ambience Filter Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-estate-950 via-estate-950/40 to-estate-900/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-blue-950/30 mix-blend-color" />
          
          {/* Simulated Warm Architectural Lighting Glows */}
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-amber-500/25 blur-3xl rounded-full pointer-events-none animate-pulse" />
          <div className="absolute bottom-12 right-1/4 w-80 h-80 bg-gold-500/30 blur-3xl rounded-full pointer-events-none" />

          {/* Night Features Legend */}
          <div className="absolute top-6 right-6 z-10 flex flex-col items-end gap-2 text-right">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-estate-950/80 backdrop-blur-md border border-blue-500/40 text-blue-300 text-xs font-serif uppercase tracking-widest">
              <Moon className="w-3.5 h-3.5 text-blue-400" />
              Evening LED Ambient Oasis
            </span>
            <div className="hidden sm:flex flex-col gap-1 text-[11px] text-estate-300 bg-estate-950/70 p-2.5 rounded-lg border border-estate-800 backdrop-blur-sm max-w-xs">
              <span className="text-gold-300 font-medium">✓ Low-voltage LED wash lighting on native boulders</span>
              <span className="text-gold-300 font-medium">✓ Step under-lights & silhouette tree up-lighting</span>
              <span className="text-gold-300 font-medium">✓ Illuminating bubbling basalt water columns</span>
            </div>
          </div>
        </div>

        {/* Layer 2: Daytime Scene (Clipped based on slider position) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <div 
            className="absolute inset-0 w-[100vw] max-w-[1280px] h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1584463699047-97d51923c898?q=80&w=1920&auto=format&fit=crop')`,
            }}
          >
            {/* Daytime Natural Tone Accent */}
            <div className="absolute inset-0 bg-gradient-to-t from-estate-950/40 via-transparent to-black/10" />

            {/* Daytime Label */}
            <div className="absolute top-6 left-6 z-10 flex flex-col items-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-estate-950/80 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-serif uppercase tracking-widest">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Daytime Architectural Stonework
              </span>
              <div className="hidden sm:flex flex-col gap-1 text-[11px] text-estate-300 bg-estate-950/70 p-2.5 rounded-lg border border-estate-800 backdrop-blur-sm max-w-xs">
                <span className="text-amber-200 font-medium">✓ Hand-chiseled thermal bluestone patio</span>
                <span className="text-amber-200 font-medium">✓ Zero-shifting engineered base masonry</span>
                <span className="text-amber-200 font-medium">✓ Natural granite terraced slope stabilization</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Divider Line & Draggable Handle */}
        <div 
          className="absolute top-0 bottom-0 z-30 flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
        >
          {/* Vertical Glowing Line */}
          <div className="w-[3px] h-full bg-gradient-to-b from-amber-300 via-gold-400 to-blue-400 shadow-[0_0_15px_rgba(212,175,55,0.8)]" />

          {/* Central Handle Button */}
          <div className="absolute w-12 h-12 rounded-full bg-estate-950 border-2 border-gold-400 text-gold-300 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <div className="flex items-center justify-center gap-0.5">
              <span className="text-xs font-bold font-mono">◀▶</span>
            </div>
          </div>
        </div>

        {/* Bottom Helper Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div className="px-4 py-1.5 rounded-full bg-estate-950/90 border border-estate-700/80 backdrop-blur-md text-xs font-medium text-estate-300 flex items-center gap-2 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-spin" />
            <span>Drag handle or tap presets to compare transformations</span>
          </div>
        </div>
      </div>

      {/* Feature Highlight Triplets under the slider */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-xl bg-estate-900/60 border border-estate-800 flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-gold-950/80 border border-gold-800/40 text-gold-400">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-serif text-sm font-semibold text-white">Low-Voltage Architectural LEDs</h5>
            <p className="text-xs text-estate-400 mt-1">Wash lighting grazing massive boulder textures with zero glare, timed with smart astronomical clock controllers.</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-estate-900/60 border border-estate-800 flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-amber-950/80 border border-amber-800/40 text-amber-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-serif text-sm font-semibold text-white">Deep-Winter Fire Features</h5>
            <p className="text-xs text-estate-400 mt-1">Integrated gas or wood-burning focal points generating 65,000+ BTUs for year-round outdoor hosting in Hope Valley.</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-estate-900/60 border border-estate-800 flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-blue-950/80 border border-blue-800/40 text-blue-400">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-serif text-sm font-semibold text-white">Acoustic Water Architecture</h5>
            <p className="text-xs text-estate-400 mt-1">Pondless recirculating waterfalls and bubbling basalt columns providing soothing acoustic privacy from neighboring properties.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
