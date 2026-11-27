import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Flame, 
  UtensilsCrossed, 
  Lightbulb, 
  Droplets, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Maximize2,
  SlidersHorizontal,
  Wine,
  Volume2,
  Clock,
  ShieldCheck
} from 'lucide-react';
import DayNightSlider from '../components/DayNightSlider';

export default function OutdoorLivingPage() {
  const [activeTab, setActiveTab] = useState('all');

  const outdoorKitchenSpecs = [
    'Marine-Grade 304/316 Stainless Steel Grills (Lynx, Hestan, Kalamazoo)',
    'Cast-in-place architectural concrete and flamed granite counter surfaces',
    'Integrated Italian refractory wood-fired artisan pizza ovens',
    'Custom natural stone bar cladding with concealed LED under-counter illumination',
    'Under-counter beverage coolers, ice makers & outdoor refrigeration drawers',
    'Dedicated high-capacity circuit & gas safety manifold integration'
  ];

  const fireFeatureSpecs = [
    'Deep-winter custom-poured and natural stone-faced rumford fireplaces',
    'Electronic push-button ignition or natural timber-burning fire pits',
    '65,000 to 120,000 BTU high-output brass crossfire burners',
    'Volcanic lava rock, tumbled basalt, or geometric fire glass media',
    'Engineered smoke draw chambers preventing backdrafts into seating zones',
    'Integrated stone seating walls with radiused thermal caps'
  ];

  const lightingShowcase = [
    {
      title: 'Boulder Texture Wash Lighting',
      desc: 'Concealed low-voltage wide-angle fixtures graze raw granite and quartzite boulders, casting dramatic shadows and highlighting geological facets.',
      tag: 'Architectural LED'
    },
    {
      title: 'Step & Cantilever Under-Lights',
      desc: 'Micro-profile linear warm LEDs recessed beneath bluestone step treads, creating a floating illusion while providing safe nighttime transit.',
      tag: 'Safety & Elegance'
    },
    {
      title: 'Canopy Silhouette Up-Lighting',
      desc: 'Narrow-beam 2700K warm luminaires highlighting mature oaks and dogwoods, extending vertical room boundaries into the night sky.',
      tag: 'Estate Scale'
    }
  ];

  const waterShowcase = [
    {
      title: 'Custom Natural Stone Waterfalls',
      desc: 'Multiple cascading tiers hand-placed over native boulders, engineered with silent variable-frequency pumps for adjustable volume.',
      tag: 'Dynamic Acoustic'
    },
    {
      title: 'Bubbling Basalt Columns',
      desc: 'Quarried hexagonal basalt pillars with core-drilled bubbling spring jets that spill over river gravel beds with zero open water hazards.',
      tag: 'Pondless Safety'
    },
    {
      title: 'Hidden Recirculating Streams',
      desc: 'Subsurface reservoir systems ensuring 100% water conservation, providing tranquil acoustic masking from neighboring Hope Valley estates.',
      tag: 'Acoustic Privacy'
    }
  ];

  return (
    <div className="w-full bg-estate-950 text-estate-100 overflow-hidden">
      {/* 1. SECTION INTRO */}
      <section className="relative pt-24 pb-20 bg-estate-900/60 border-b border-estate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-estate-950 border border-gold-500/30 text-gold-300 text-xs font-serif uppercase tracking-widest shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Page 3 • Year-Round Estate Living</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-extrabold text-white tracking-tight leading-tight">
              Your Estate, Extended.{' '}
              <span className="text-gold-gradient block sm:inline">Masterful Entertainment Spaces.</span>
            </h1>

            <p className="text-base sm:text-xl text-estate-300 font-light leading-relaxed max-w-3xl mx-auto">
              An outdoor living space should be more than a place to sit—it should be a multi-sensory experience. We blend fire, water, and structural lighting to build year-round entertainment hubs.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-estate-400">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400" />
                Deep-Winter 120,000 BTU Fire Features
              </span>
              <span className="flex items-center gap-1.5">
                <UtensilsCrossed className="w-4 h-4 text-gold-400" />
                Marine-Grade Culinary Suites
              </span>
              <span className="flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-blue-400" />
                Acoustic Acoustic Waterfalls
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE FEATURES (Kitchens & Fire Pits) */}
      <section className="py-24 bg-estate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Feature A: Architectural Outdoor Kitchens */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-gold-400">
                <UtensilsCrossed className="w-4 h-4 text-gold-400" />
                <span>Culinary Masterwork</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
                Architectural Outdoor Kitchens & Pizza Ovens
              </h2>

              <p className="text-base text-estate-300 leading-relaxed font-light">
                Fully integrated outdoor culinary suites featuring marine-grade stainless appliances, custom masonry bars, concrete countertops, and integrated wood-fired pizza ovens. Built to withstand North Carolina summers and deep winters without discoloration or weathering.
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-serif uppercase tracking-wider text-estate-400 font-semibold">
                  Culinary Suite Highlights:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-estate-200">
                  {outdoorKitchenSpecs.map((spec, i) => (
                    <div key={i} className="flex items-start gap-2 bg-estate-900/60 p-2.5 rounded-lg border border-estate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 flex-shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/consultation"
                  className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest font-semibold text-gold-300 hover:text-white"
                >
                  <span>Design Your Outdoor Kitchen Suite</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                </Link>
              </div>
            </div>

            {/* Kitchen Photo */}
            <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[4/3] relative group shadow-2xl border border-estate-800">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop"
                alt="Architectural Outdoor Kitchen"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-estate-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-estate-950/85 backdrop-blur-md border border-estate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-serif text-white font-bold">Hope Valley Country Club Estate</div>
                  <div className="text-[11px] text-estate-400">Integrated Wood-Fired Pizza & Flamed Granite Bar</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-gold-950 border border-gold-500/40 text-gold-300 text-xs font-mono">
                  Custom Build
                </span>
              </div>
            </div>
          </div>

          {/* Feature B: Custom Fire Pits & Fireplaces */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Fireplace Photo */}
            <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[4/3] relative group shadow-2xl border border-estate-800 lg:order-1 order-2">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop"
                alt="Custom Fire Pits and Fireplaces"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-estate-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-estate-950/85 backdrop-blur-md border border-estate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-serif text-white font-bold">Duke Forest Woodland Hearth</div>
                  <div className="text-[11px] text-estate-400">Rumford Stone-Faced Fireplace & Cantilever Benches</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-amber-950 border border-amber-500/40 text-amber-300 text-xs font-mono">
                  120,000 BTU
                </span>
              </div>
            </div>

            {/* Fire Content */}
            <div className="lg:col-span-6 space-y-6 lg:order-2 order-1">
              <div className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-amber-400">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Four-Season Focal Points</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
                Custom Fire Pits & Rumford Fireplaces
              </h2>

              <p className="text-base text-estate-300 leading-relaxed font-light">
                Custom-poured and stone-faced propane or wood-burning focal points built for deep-winter hosting. Designed with high-velocity airflow geometry to minimize drifting smoke while wrapping your guests in radiant thermal warmth.
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-serif uppercase tracking-wider text-estate-400 font-semibold">
                  Masonry Fireplace Specifications:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-estate-200">
                  {fireFeatureSpecs.map((spec, i) => (
                    <div key={i} className="flex items-start gap-2 bg-estate-900/60 p-2.5 rounded-lg border border-estate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/consultation"
                  className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest font-semibold text-gold-300 hover:text-white"
                >
                  <span>Select Fireplace & Seating Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NIGHT & WATER FEATURE SHOWCASE (With Day-to-Night Interactive Slider) */}
      <section className="py-24 bg-estate-900/40 border-t border-estate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-gold-400">
              <SlidersHorizontal className="w-4 h-4 text-gold-400" />
              Interactive Transformation
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white">
              Night & Water Feature Showcase
            </h2>
            <p className="text-sm sm:text-base text-estate-300 font-light">
              Drag the interactive slider below to watch a Durham estate transform from daytime structural precision to an illuminated, multi-sensory evening oasis.
            </p>
          </div>

          {/* Interactive Day-to-Night Slider Component */}
          <div className="p-2 sm:p-6 rounded-2xl bg-estate-950 border border-estate-800 shadow-2xl">
            <DayNightSlider />
          </div>

          {/* Deep Dives into The Lighting & The Water Element */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-8">
            {/* The Lighting Element */}
            <div className="p-8 rounded-2xl bg-estate-950 border border-estate-800 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-950/80 border border-amber-800/40 flex items-center justify-center text-amber-400">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-serif uppercase tracking-wider text-gold-400 font-semibold">Low-Voltage Engineering</span>
                  <h3 className="text-2xl font-serif font-bold text-white">The Lighting Element</h3>
                </div>
              </div>

              <p className="text-sm text-estate-300 leading-relaxed font-light">
                Low-voltage, architectural LED wash lighting highlighting boulder textures, step under-lights, and silhouette tree up-lighting. We balance lumen outputs to eliminate harsh hot-spots and maintain dark-sky elegance.
              </p>

              <div className="space-y-3">
                {lightingShowcase.map((item, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-estate-900 border border-estate-800 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif font-semibold text-white">{item.title}</span>
                      <span className="text-[10px] font-mono text-gold-300 bg-gold-950 px-2 py-0.5 rounded border border-gold-800/40">{item.tag}</span>
                    </div>
                    <p className="text-estate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* The Water Element */}
            <div className="p-8 rounded-2xl bg-estate-950 border border-estate-800 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-950/80 border border-blue-800/40 flex items-center justify-center text-blue-400">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-serif uppercase tracking-wider text-blue-400 font-semibold">Acoustic Tranquility</span>
                  <h3 className="text-2xl font-serif font-bold text-white">The Water Element</h3>
                </div>
              </div>

              <p className="text-sm text-estate-300 leading-relaxed font-light">
                Custom natural stone waterfalls, bubbling basalt columns, and hidden pondless recirculating streams providing soothing acoustic privacy. Water features turn outdoor dining into a private resort retreat.
              </p>

              <div className="space-y-3">
                {waterShowcase.map((item, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-estate-900 border border-estate-800 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif font-semibold text-white">{item.title}</span>
                      <span className="text-[10px] font-mono text-blue-300 bg-blue-950 px-2 py-0.5 rounded border border-blue-800/40">{item.tag}</span>
                    </div>
                    <p className="text-estate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Consultation Link */}
          <div className="p-8 sm:p-10 rounded-2xl bg-estate-900 border border-gold-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Visualize Fire, Water & Lighting on Your Property
              </h4>
              <p className="text-xs sm:text-sm text-estate-300">
                Receive interactive 3D nighttime illumination renderings during your master design consultation.
              </p>
            </div>

            <Link
              to="/consultation"
              className="flex-shrink-0 inline-flex items-center gap-2 px-8 py-3.5 rounded-md font-serif text-xs uppercase tracking-widest font-bold bg-gold-500 text-estate-950 hover:bg-gold-400 shadow-gold-glow transition-all"
            >
              <span>Initiate 3D Layout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
