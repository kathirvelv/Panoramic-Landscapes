import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Layers, 
  Compass, 
  Footprints, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Award,
  ChevronRight,
  Maximize2,
  Anchor,
  FileCheck2
} from 'lucide-react';

export default function PatiosHardscapesPage() {
  const [activeTab, setActiveTab] = useState('all');

  const coreServices = [
    {
      id: 'patios',
      title: 'Natural Stone Patios',
      badge: 'Zero-Shifting Guarantee',
      headline: 'Custom-cut flagstone, thermal bluestone & irregular natural stone layouts.',
      desc: 'Structurally engineered for zero-shifting. We lay deep crushed-aggregate bases with geotextile stabilization and laser-graded fall to prevent any standing water or joint freeze-thaw erosion.',
      specs: [
        'Pennsylvania Thermal Bluestone & Tennessee Fieldstone',
        'Traditional dry-stack or micro-gap polymer sand joints',
        'Engineered 8"-12" crushed stone base for zero settlement',
        'Custom geometric radiuses and organic perimeter transitions'
      ],
      image: 'https://images.unsplash.com/photo-1584463699047-97d51923c898?q=80&w=1200&auto=format&fit=crop',
      icon: Layers
    },
    {
      id: 'walls',
      title: 'Structural Boulder Walls',
      badge: 'Engineered For Piedmont Clay',
      headline: 'Massive, raw boulder retention systems & terraced estate steps.',
      desc: 'Designed specifically to conquer Durham’s expansive red clay gradients while adding sweeping architectural drama. Each boulder is individually seated and keyed with heavy hydraulic equipment.',
      specs: [
        'Native granite, quartzite & fieldstone boulders (2,000–8,000 lbs each)',
        'Integrated perforated core subsurface drainage systems',
        'Terraced multi-tier systems providing flat usable lawn tiers',
        'Eliminates slope erosion permanently without unsightly concrete blocks'
      ],
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
      icon: Compass
    },
    {
      id: 'steps',
      title: 'Custom Pathways & Steps',
      badge: 'Hand-Selected Masonry',
      headline: 'Hand-selected stone steps, winding estate pathways & entryways.',
      desc: 'Seamless architectural transitions connecting estate elevations. Solid thermal-tread stone steps cut from single slabs provide a solid, timeless feel underfoot that lasts centuries.',
      specs: [
        'Solid slab bluestone and granite riser steps (6"–7" rise / 14"–18" run)',
        'Curved woodland pathways winding through mature hardwoods',
        'Recessed pathway low-voltage lighting channels',
        'Hand-dressed chiseled rock faces for authentic old-world texture'
      ],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
      icon: Footprints
    }
  ];

  const caseStudies = [
    {
      number: '01',
      title: 'The Duke Forest Terraced Estate',
      category: 'Slope Engineering & Thermal Bluestone',
      location: 'Duke Forest, Durham NC',
      elevationDrop: '18-Foot Grade Transition',
      linearFeet: '120 Linear Feet Boulder System',
      materialsUsed: 'Pennsylvania Thermal Bluestone, 52-Ton Native Granite Boulders',
      challenge: 'The client’s estate featured a severe 35-degree red clay slope dropping into protected Duke Forest woodlands. Two prior landscape designs suffered severe drainage washouts and threatened foundation soil stability.',
      solution: 'Our civil engineers and master masons excavated and anchored a three-tiered structural boulder retention system spanning 120 linear feet. Behind each tier, we installed deep French aggregate drain conduits to channel Piedmont runoff safely away. At the primary tier, we installed an expansive 1,650 sq ft thermal bluestone entertainment terrace with integrated lighting conduits and cantilevered boulder steps.',
      outcome: 'Added $420,000 in appraised estate equity; zero movement recorded through torrential tropical storm season.',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
    },
    {
      number: '02',
      title: 'Classic Elegance in Trinity Park',
      category: 'Historic Preservation Architectural Flagstone',
      location: 'Trinity Park Historic District, Durham NC',
      elevationDrop: 'Courtyard Grade Alignment',
      linearFeet: '85 Linear Feet Dry-Stack Stone',
      materialsUsed: 'Irregular Natural Flagstone, Hand-Cut Bluestone Risers',
      challenge: 'The homeowners of a multi-million dollar 1924 historic estate required a new 1,200 sq ft entertaining courtyard and carriage pathway. All exterior modifications were subject to strict Trinity Park Historic Preservation Committee architectural guidelines.',
      solution: 'We custom-sourced hand-quarried irregular flagstone with earthy iron-rich hues that matched the century-old brick and granite foundation of the manor. Our masons hand-chiseled every edge on site, adhering to historic dry-stack masonry specifications while covertly embedding modern freeze-thaw subgrade geo-mesh underneath.',
      outcome: 'Unanimously approved by the historic preservation board on first submission; featured in Triangle Architectural Review.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    }
  ];

  return (
    <div className="w-full bg-estate-950 text-estate-100 overflow-hidden">
      {/* 1. SECTION INTRO */}
      <section className="relative pt-24 pb-20 bg-estate-900/60 border-b border-estate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-estate-950 border border-gold-500/30 text-gold-300 text-xs font-serif uppercase tracking-widest shadow-md">
              <Award className="w-3.5 h-3.5 text-gold-400" />
              <span>Page 2 • Elite Hardscape Engineering</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-extrabold text-white tracking-tight leading-tight">
              Master-Class Stonework.{' '}
              <span className="text-gold-gradient block sm:inline">Structural Integrity.</span>
            </h1>

            <p className="text-base sm:text-xl text-estate-300 font-light leading-relaxed max-w-3xl mx-auto">
              Every pathway, wall, and patio is laid by hand using traditional, time-tested masonry techniques paired with modern engineering. We specialize exclusively in high-ticket natural materials.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-estate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400" />
                Zero Concrete Paver Imitations
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400" />
                Piedmont Clay Soil Certified
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold-400" />
                25-Year Foundation Warranty
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICE OFFERINGS */}
      <section className="py-24 bg-estate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-serif uppercase tracking-widest text-gold-400 font-semibold">Specialized Disciplines</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Engineered For Generations, Never Quick Fixes
            </h2>
            <p className="text-sm text-estate-300 font-light">
              We reject cheap synthetic pavers and unengineered retaining blocks. Our portfolio is strictly natural Appalachian and Piedmont quarried stone.
            </p>
          </div>

          {/* Service Cards (Alternating Layout) */}
          <div className="space-y-16">
            {coreServices.map((service, index) => {
              const isReversed = index % 2 === 1;
              const Icon = service.icon;
              return (
                <div 
                  key={service.id}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-8 sm:p-10 rounded-2xl bg-estate-900/60 border border-estate-800 hover:border-gold-500/30 transition-all duration-300 shadow-luxury-card ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Visual Image Column */}
                  <div className={`lg:col-span-6 relative rounded-xl overflow-hidden aspect-[4/3] group ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}>
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-estate-950/80 via-transparent to-transparent" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-estate-950/90 border border-gold-500/40 text-gold-300 text-xs font-serif uppercase tracking-wider">
                        {service.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-estate-300 bg-estate-950/80 backdrop-blur-md p-3 rounded-lg border border-estate-800">
                      <span>Durham Piedmont Spec</span>
                      <span className="text-gold-400 font-mono font-semibold">100% Natural Quarry</span>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gold-950/80 border border-gold-800/40 flex items-center justify-center text-gold-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                        {service.title}
                      </h3>
                    </div>

                    <h4 className="text-base font-serif font-semibold text-gold-300 leading-snug">
                      {service.headline}
                    </h4>

                    <p className="text-sm text-estate-300 leading-relaxed font-light">
                      {service.desc}
                    </p>

                    {/* Engineering Specs */}
                    <div className="space-y-2.5 pt-2 border-t border-estate-800">
                      <div className="text-xs uppercase tracking-widest text-estate-400 font-serif font-semibold">
                        Master Masonry Specifications:
                      </div>
                      <ul className="space-y-2 text-xs text-estate-200">
                        {service.specs.map((spec, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Link
                        to="/consultation"
                        className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest font-semibold text-gold-300 hover:text-gold-100 group"
                      >
                        <span>Schedule Design Consultation for {service.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gold-400 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DEEP-DIVE CASE STUDIES */}
      <section className="py-24 bg-estate-900/40 border-t border-estate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-gold-400">
              <FileCheck2 className="w-4 h-4 text-gold-400" />
              Verified Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white">
              Proven Engineering in Durham's Top Enclaves
            </h2>
            <p className="text-sm text-estate-300 font-light">
              Review how our civil engineering and natural stone craftsmanship resolved extreme slope gradients and met stringent historic preservation requirements.
            </p>
          </div>

          {/* Deep-Dive Grid */}
          <div className="space-y-12">
            {caseStudies.map((cs) => (
              <div 
                key={cs.number}
                className="rounded-2xl bg-estate-950 border border-estate-800 overflow-hidden shadow-2xl p-6 sm:p-10 space-y-8"
              >
                {/* Case Study Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-estate-800 pb-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-gold-400 mb-1">
                      <span>Featured Project Case Study {cs.number}</span>
                      <span>•</span>
                      <span>{cs.location}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-estate-400 mt-1 font-mono">
                      Category: {cs.category}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1.5 rounded-lg bg-estate-900 border border-estate-700 text-xs text-estate-200">
                      {cs.linearFeet}
                    </span>
                    <span className="px-3 py-1.5 rounded-lg bg-estate-900 border border-gold-500/30 text-xs text-gold-300 font-semibold">
                      {cs.elevationDrop}
                    </span>
                  </div>
                </div>

                {/* Main Content & Architecture Breakdown */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-6 space-y-6">
                    {/* The Challenge */}
                    <div className="p-4 rounded-xl bg-estate-900/80 border border-estate-800 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-wider text-red-400 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-red-500" />
                        The Site Challenge
                      </div>
                      <p className="text-xs sm:text-sm text-estate-300 leading-relaxed">
                        {cs.challenge}
                      </p>
                    </div>

                    {/* The Engineered Solution */}
                    <div className="p-4 rounded-xl bg-estate-900/80 border border-gold-500/30 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-wider text-gold-400 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-gold-400" />
                        The Master Mason Solution
                      </div>
                      <p className="text-xs sm:text-sm text-estate-300 leading-relaxed">
                        {cs.solution}
                      </p>
                    </div>

                    {/* Materials & Outcome */}
                    <div className="p-4 rounded-xl bg-estate-900/50 border border-estate-800 space-y-2 text-xs">
                      <div className="flex justify-between border-b border-estate-800 pb-2">
                        <span className="text-estate-400">Natural Materials:</span>
                        <span className="text-estate-100 font-medium text-right">{cs.materialsUsed}</span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span className="text-estate-400">Architectural Outcome:</span>
                        <span className="text-emerald-400 font-medium text-right">{cs.outcome}</span>
                      </div>
                    </div>
                  </div>

                  {/* Visual Image */}
                  <div className="lg:col-span-6 rounded-xl overflow-hidden aspect-[4/3] relative group shadow-2xl border border-estate-800">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-estate-950/80 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-estate-950/85 backdrop-blur-md border border-estate-800 flex items-center justify-between">
                      <span className="text-xs font-serif text-white">{cs.location}</span>
                      <Link
                        to="/consultation"
                        className="text-xs font-serif uppercase tracking-wider text-gold-400 hover:text-gold-200 font-semibold flex items-center gap-1"
                      >
                        <span>Request Similar Scope</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Action Section */}
          <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-estate-900 to-estate-850 border border-gold-500/30 text-center space-y-4">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Have a Challenging Red Clay Slope or Estate Hardscape Project?
            </h3>
            <p className="text-sm text-estate-300 max-w-2xl mx-auto">
              Our master masons perform complimentary digital elevation surveying and soil stability audits during your initial consultation.
            </p>
            <div className="pt-2">
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md font-serif text-xs uppercase tracking-widest font-bold bg-gold-500 text-estate-950 hover:bg-gold-400 shadow-gold-glow transition-all"
              >
                <span>Book Site Audit Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
