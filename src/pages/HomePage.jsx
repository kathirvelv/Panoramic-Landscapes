import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Award, 
  TrendingUp, 
  Compass, 
  Layers, 
  ChevronRight,
  Star,
  Quote,
  Eye,
  PhoneCall
} from 'lucide-react';
import VideoModal from '../components/VideoModal';

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(null);

  const testimonials = [
    {
      id: 1,
      homeowner: 'Dr. Evelyn & Marcus Vance',
      estateLocation: 'Hope Valley Country Club Estate',
      headlineQuote: 'Added $380,000 in appraised equity before our first summer hosting.',
      equityAdded: '+$380,000 Verified Equity',
      scope: 'Multi-Tier Thermal Bluestone & Boulder Cascades',
      materials: 'Pennsylvania Thermal Bluestone, 48-Ton Native Boulders',
      completionTime: '6 Weeks',
      verdict: 'White-glove project management, zero lawn damage, pristine stone joins.',
      fullTestimonial: 'Living on Hope Valley’s golf course slope presented serious erosion challenges that two previous contractors walked away from. Durham Custom Hardscaping engineered a multi-tiered boulder terrace and seamless 1,800 sq ft bluestone entertainment deck. It feels like an Aman resort in our own backyard.',
      coverImage: 'https://images.unsplash.com/photo-1584463699047-97d51923c898?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 2,
      homeowner: 'Julian Thorne, Esq.',
      estateLocation: 'Duke Forest Private Reserve',
      headlineQuote: 'Engineered a 120-foot slope into an architectural masterpiece.',
      equityAdded: '+$420,000 Verified Equity',
      scope: 'Structural Clay Slope Stabilization & Outdoor Culinary Bar',
      materials: 'Deep Piedmont Granite Boulders & Custom Concrete Counters',
      completionTime: '8 Weeks',
      verdict: 'Master mason precision; handled Piedmont red clay with brilliant engineering.',
      fullTestimonial: 'Durham’s dense clay gradients are notorious for causing settling in ordinary patios. The structural gravel base, subsurface drainage conduits, and massive boulder keys they installed have not shifted a millimeter in two torrential rainy seasons.',
      coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 3,
      homeowner: 'Katherine & David Sterling',
      estateLocation: 'Trinity Park Historic Manor',
      headlineQuote: 'Matched historic 1920s architecture with modern luxury stone precision.',
      equityAdded: '+$290,000 Verified Equity',
      scope: 'Historic Code Flagstone Courtyard & Hand-Chiseled Fireplace',
      materials: 'Natural Irregular Flagstone, Hand-Hewn Hearth Stone',
      completionTime: '5 Weeks',
      verdict: 'Approved seamlessly by Trinity Park Historic Preservation Committee.',
      fullTestimonial: 'Historic preservation strictness meant every cut had to replicate traditional mortarless dry-stack aesthetics. The team hand-dressed each stone on site. The resulting courtyard with our rumford fireplace is the crown jewel of Trinity Park.',
      coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const valueProps = [
    {
      title: 'Quarried Thermal Bluestone',
      subtitle: 'Precision Non-Slip Surface',
      desc: 'Selected from private Appalachian quarries, thermal-flamed for a non-slip velvet finish that never retains uncomfortable summer heat.',
      icon: Layers,
      stat: '0% Shifting Base'
    },
    {
      title: 'Native Piedmont Boulders',
      subtitle: 'Massive Structural Anchoring',
      desc: 'Multi-ton fieldstone and granite boulders positioned with laser survey precision to conquer heavy clay slopes while creating organic drama.',
      icon: Compass,
      stat: '40+ Ton Capacity'
    },
    {
      title: 'Master-Crafted Timber',
      subtitle: 'Architectural Framing',
      desc: 'Hand-hewn cedar and cypress architectural pergolas engineered to bridge structural masonry with the organic tree canopy.',
      icon: Award,
      stat: 'Generational Life'
    }
  ];

  return (
    <div className="w-full bg-estate-950 text-estate-100 overflow-hidden">
      {/* 1. HERO SECTION (Above the Fold) */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-20 pb-24 overflow-hidden">
        {/* Cinematic Backdrop Image with Luxury Gradients */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop')`,
          }}
        >
          {/* Multi-layered cinematic scrims */}
          <div className="absolute inset-0 bg-gradient-to-t from-estate-950 via-estate-950/70 to-estate-950/40" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-estate-950/60 to-estate-950/95" />
          <div className="absolute inset-0 bg-estate-950/50 mix-blend-multiply" />
        </div>

        {/* Ambient Gold Halo */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-500/10 blur-[130px] pointer-events-none" />

        {/* Hero Content Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          {/* Prestige Estate Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-estate-900/90 border border-gold-500/30 text-gold-300 text-xs font-serif uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg animate-fadeIn">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Serving Duke Forest • Hope Valley • Trinity Park</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.1] drop-shadow-md">
            Architectural Hardscaping Built for{' '}
            <span className="text-gold-gradient block sm:inline">Durham's Finest Estates.</span>
          </h1>

          {/* Sub-headline */}
          <p className="mt-6 sm:mt-8 text-base sm:text-xl text-estate-200 max-w-3xl mx-auto font-light leading-relaxed drop-shadow">
            We design and construct master-planned natural stone patios, structural boulder walls, and breathtaking outdoor living environments that permanently elevate your property value.
          </p>

          {/* Primary CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link
              to="/consultation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-md font-serif text-xs uppercase tracking-widest font-bold bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-estate-950 shadow-gold-glow hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              <span>Book an Elite Design Consultation</span>
              <ArrowRight className="w-4 h-4 text-estate-950" />
            </Link>

            <Link
              to="/patios-hardscapes"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md font-serif text-xs uppercase tracking-widest font-semibold border border-estate-600 bg-estate-900/80 backdrop-blur-md text-estate-100 hover:text-white hover:border-gold-400 hover:bg-estate-850 transition-all duration-300"
            >
              <span>Explore the Portfolio</span>
              <ChevronRight className="w-4 h-4 text-gold-400" />
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-16 pt-8 border-t border-estate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-gold-300">$45M+</div>
              <div className="text-xs text-estate-400 uppercase tracking-wider mt-1">Estate Equity Created</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-white">100%</div>
              <div className="text-xs text-estate-400 uppercase tracking-wider mt-1">Natural Quarried Stone</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-gold-300">25-Year</div>
              <div className="text-xs text-estate-400 uppercase tracking-wider mt-1">Structural Warranty</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-white">#1</div>
              <div className="text-xs text-estate-400 uppercase tracking-wider mt-1">Duke Forest Hardscape</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE VALUE PROPOSITION SECTION */}
      <section className="py-24 bg-estate-900/50 relative border-y border-estate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Blueprint Quote & Vision */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-gold-400">
                <Award className="w-4 h-4 text-gold-400" />
                <span>The Durham Custom Standard</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
                True luxury isn’t manufactured—it is meticulously carved.
              </h2>

              <p className="text-base text-estate-300 leading-relaxed font-light">
                At Durham Custom Hardscaping, we transform Triangle-area backyards into private, structural resorts. By sourcing premium bluestone, native boulders, and master-crafted timber, our outdoor living environments are built to endure generations while serving as a flawless extension of your home’s architecture.
              </p>

              <div className="pt-2">
                <Link
                  to="/patios-hardscapes"
                  className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-200 text-xs font-serif uppercase tracking-widest font-semibold group"
                >
                  <span>Examine Our Masonry Engineering</span>
                  <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right Pillars Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {valueProps.map((prop, i) => {
                const IconComponent = prop.icon;
                return (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-estate-950/80 border border-estate-800 hover:border-gold-500/40 transition-all duration-300 group hover:-translate-y-1 shadow-luxury-card flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-estate-900 border border-estate-800 group-hover:border-gold-500/50 flex items-center justify-center text-gold-400 mb-4 transition-colors">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-semibold">{prop.subtitle}</span>
                      <h3 className="text-base font-serif font-bold text-white mt-1 mb-2 group-hover:text-gold-200 transition-colors">
                        {prop.title}
                      </h3>
                      <p className="text-xs text-estate-400 leading-relaxed">
                        {prop.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-estate-900 flex items-center justify-between text-xs">
                      <span className="text-estate-500">Benchmark:</span>
                      <span className="text-gold-300 font-mono font-semibold">{prop.stat}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. VIDEO TESTIMONIALS SECTION */}
      <section className="py-24 bg-estate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-gold-400">
              <Play className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
              Verified Homeowner Experiences
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white">
              Hear from Our Clients in Hope Valley & Trinity Park
            </h2>
            <p className="text-sm sm:text-base text-estate-300 font-light">
              Watch high-production video case studies of completed estates with wealthy Triangle homeowners discussing their seamless experience and the immediate equity added to their properties.
            </p>
          </div>

          {/* Grid of 3 Video Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                onClick={() => setActiveTestimonial(t)}
                className="group cursor-pointer rounded-2xl bg-estate-900 border border-estate-800 overflow-hidden hover:border-gold-500/50 transition-all duration-300 hover:shadow-2xl flex flex-col justify-between"
              >
                {/* Thumbnail Screen with Play Badge */}
                <div className="relative aspect-[16/10] overflow-hidden bg-estate-950">
                  <img
                    src={t.coverImage}
                    alt={t.homeowner}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-estate-950 via-estate-950/20 to-transparent" />

                  {/* Play Button Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold-500/90 text-estate-950 flex items-center justify-center shadow-gold-glow group-hover:scale-110 group-hover:bg-gold-400 transition-all">
                      <Play className="w-6 h-6 fill-estate-950 translate-x-0.5" />
                    </div>
                  </div>

                  {/* Estate Location Pill */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-estate-950/90 backdrop-blur-md border border-estate-700 text-xs font-serif text-estate-200">
                      {t.estateLocation}
                    </span>
                  </div>

                  {/* Equity Added Badge */}
                  <div className="absolute bottom-3 right-3 z-10">
                    <span className="px-2.5 py-1 rounded bg-estate-950/90 border border-gold-500/40 text-gold-300 font-mono text-xs font-semibold flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                      {t.equityAdded}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex text-gold-400 text-xs">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-gold-400" />
                      ))}
                    </div>
                    <h3 className="text-base font-serif font-bold text-white group-hover:text-gold-200 transition-colors">
                      "{t.headlineQuote}"
                    </h3>
                    <p className="text-xs text-estate-400 line-clamp-3 italic">
                      "{t.fullTestimonial}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-estate-800 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-estate-200">{t.homeowner}</div>
                      <div className="text-[11px] text-estate-500">{t.scope}</div>
                    </div>
                    <span className="text-gold-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-medium">
                      <span>Watch</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial Active Modal */}
          <VideoModal
            isOpen={!!activeTestimonial}
            onClose={() => setActiveTestimonial(null)}
            testimonial={activeTestimonial}
          />
        </div>
      </section>

      {/* 4. LUXURY SHOWCASE TEASER (Bridging to Pages 2 & 3) */}
      <section className="py-20 bg-estate-900/30 border-t border-estate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Stone Patios Banner */}
            <div className="relative rounded-2xl overflow-hidden p-8 sm:p-10 border border-estate-800 group bg-estate-950 flex flex-col justify-between min-h-[360px]">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1584463699047-97d51923c898?q=80&w=1200&auto=format&fit=crop')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-estate-950 via-estate-950/80 to-transparent" />
              
              <div className="relative z-10 space-y-2">
                <span className="text-xs font-serif uppercase tracking-widest text-gold-400 font-semibold">Page 2 Feature</span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Master-Class Stonework & Boulder Walls
                </h3>
                <p className="text-xs sm:text-sm text-estate-300 max-w-md">
                  Explore custom thermal bluestone, irregular geometric flagstone layouts, and Duke Forest terraced case studies.
                </p>
              </div>

              <div className="relative z-10 pt-6">
                <Link
                  to="/patios-hardscapes"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-serif uppercase tracking-widest font-bold bg-gold-500 text-estate-950 hover:bg-gold-400 transition-colors"
                >
                  <span>Explore Stonework & Walls</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Outdoor Living Banner */}
            <div className="relative rounded-2xl overflow-hidden p-8 sm:p-10 border border-estate-800 group bg-estate-950 flex flex-col justify-between min-h-[360px]">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-estate-950 via-estate-950/80 to-transparent" />
              
              <div className="relative z-10 space-y-2">
                <span className="text-xs font-serif uppercase tracking-widest text-gold-400 font-semibold">Page 3 Feature</span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Outdoor Living & Day-to-Night Showcase
                </h3>
                <p className="text-xs sm:text-sm text-estate-300 max-w-md">
                  Experience interactive before-and-after lighting slider, architectural kitchens, deep-winter fire pits, and waterfalls.
                </p>
              </div>

              <div className="relative z-10 pt-6">
                <Link
                  to="/outdoor-living"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-serif uppercase tracking-widest font-bold bg-gold-500 text-estate-950 hover:bg-gold-400 transition-colors"
                >
                  <span>Launch Interactive Showcase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
