import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  FileText, 
  Compass, 
  HelpCircle,
  Award,
  Layers,
  Lock
} from 'lucide-react';
import ConsultationWizard from '../components/ConsultationWizard';

export default function ConsultationPage() {
  const faqs = [
    {
      q: 'What occurs during the initial on-site consultation?',
      a: 'A Senior Hardscaping Architect visits your estate to conduct a digital elevation scan, analyze Piedmont clay soil drainage, review sun exposure for entertainment zones, and discuss your lifestyle and aesthetic preferences.'
    },
    {
      q: 'What does the 3D interactive design layout include?',
      a: 'We generate an ultra-realistic 3D digital model of your property showing exact boulder placements, thermal bluestone patterns, outdoor kitchen layouts, and day-to-night lighting simulations.'
    },
    {
      q: 'Why is there a minimum $20,000 commission requirement?',
      a: 'True structural masonry requires deep crushed aggregate bases, geotextile stabilization, laser drainage grading, and natural Appalachian stone. We do not cut corners or use synthetic pavers, which ensures every commission holds a 25-year structural warranty.'
    },
    {
      q: 'What areas throughout the Triangle do you service?',
      a: 'We specialize in private residential estates throughout Durham (Hope Valley, Duke Forest, Trinity Park, Forest Hills), Chapel Hill (The Oaks, Governors Club, Meadowmont), and surrounding Triangle enclaves.'
    }
  ];

  return (
    <div className="w-full bg-estate-950 text-estate-100 overflow-hidden">
      {/* 1. SECTION INTRO */}
      <section className="relative pt-24 pb-16 bg-estate-900/60 border-b border-estate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-estate-950 border border-gold-500/30 text-gold-300 text-xs font-serif uppercase tracking-widest shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Page 4 • Limited Annual Commissions</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-extrabold text-white tracking-tight leading-tight">
              Initiate Your{' '}
              <span className="text-gold-gradient block sm:inline">Architectural Transformation.</span>
            </h1>

            <p className="text-base sm:text-xl text-estate-300 font-light leading-relaxed max-w-3xl mx-auto">
              We accept a limited number of high-end commissions annually to ensure our master craftsmen maintain absolute precision on every estate. Secure your 3D interactive design layout below.
            </p>

            {/* Psychological Anchor & Trust Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-estate-300">
              <span className="flex items-center gap-1.5 text-gold-300 font-semibold">
                <Lock className="w-4 h-4 text-gold-400" />
                Minimum Investment Tier: $20,000+
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                Licensed, Insured & Bonded
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gold-400" />
                24-Hour Lead Architect Audit
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FORM & CONCIERGE SPLIT SECTION */}
      <section className="py-20 bg-estate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 Columns: Multi-step Consultation Wizard */}
            <div className="lg:col-span-8">
              <ConsultationWizard />
            </div>

            {/* Right 4 Columns: VIP Concierge Desk & Process Highlights */}
            <div className="lg:col-span-4 space-y-6">
              {/* VIP Concierge Card */}
              <div className="p-6 rounded-2xl bg-estate-900 border border-gold-500/30 space-y-4 shadow-luxury-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gold-950 border border-gold-800/50 flex items-center justify-center text-gold-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-serif uppercase tracking-widest text-gold-400 font-semibold">Direct Concierge</span>
                    <h3 className="text-base font-serif font-bold text-white">Private Architect Line</h3>
                  </div>
                </div>

                <p className="text-xs text-estate-300 leading-relaxed">
                  Prefer discussing your estate blueprints directly with our Principal Hardscape Architect? Call during business hours for immediate scheduling.
                </p>

                <div className="p-3.5 rounded-xl bg-estate-950 border border-estate-800 space-y-2">
                  <a 
                    href="tel:9195550192" 
                    className="text-base font-bold text-gold-300 hover:text-gold-100 flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-gold-400" />
                    (919) 555-0192
                  </a>
                  <div className="text-[11px] text-estate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-estate-500" />
                    Mon–Fri: 8:00 AM – 6:00 PM | Sat by Appt
                  </div>
                  <div className="text-[11px] text-estate-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-estate-500" />
                    concierge@durhamhardscaping.com
                  </div>
                </div>
              </div>

              {/* What Happens Next Card */}
              <div className="p-6 rounded-2xl bg-estate-900/60 border border-estate-800 space-y-4">
                <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-white border-b border-estate-800 pb-2">
                  The Commission Journey
                </h4>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-gold-950 text-gold-400 border border-gold-800 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                      1
                    </span>
                    <div>
                      <strong className="text-estate-100 block">Site Topography & Clay Audit</strong>
                      <span className="text-estate-400">Elevation laser scan and drainage analysis on your property.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-gold-950 text-gold-400 border border-gold-800 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                      2
                    </span>
                    <div>
                      <strong className="text-estate-100 block">Interactive 3D Virtual Twin</strong>
                      <span className="text-estate-400">Photorealistic day-to-night lighting & material flythrough.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-gold-950 text-gold-400 border border-gold-800 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                      3
                    </span>
                    <div>
                      <strong className="text-estate-100 block">Quarry Selection & Hand-Crafting</strong>
                      <span className="text-estate-400">Hand-selected bluestone & native boulders placed by master masons.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-gold-950 text-gold-400 border border-gold-800 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                      4
                    </span>
                    <div>
                      <strong className="text-estate-100 block">25-Year Certified Warranty</strong>
                      <span className="text-estate-400">Generational structural protection and seasonal care guide.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Areas Box */}
              <div className="p-5 rounded-xl bg-estate-900/40 border border-estate-800 text-xs space-y-2">
                <div className="font-serif uppercase tracking-wider text-estate-400 text-[10px] font-semibold">
                  Serving Durham & Greater Triangle
                </div>
                <div className="flex flex-wrap gap-1.5 text-estate-300">
                  {['Duke Forest', 'Hope Valley', 'Trinity Park', 'Governors Club', 'Chapel Hill', 'Forest Hills', 'Meadowmont'].map((n) => (
                    <span key={n} className="px-2 py-0.5 rounded bg-estate-950 border border-estate-800 text-[11px]">
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-estate-900/30 border-t border-estate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-serif uppercase tracking-widest text-gold-400 font-semibold">Consultation Guidance</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-estate-950 border border-estate-800 space-y-2">
                <div className="flex items-center gap-2 text-sm font-serif font-bold text-gold-200">
                  <HelpCircle className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <span>{faq.q}</span>
                </div>
                <p className="text-xs sm:text-sm text-estate-300 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
