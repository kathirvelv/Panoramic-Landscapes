import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Phone, 
  Mail, 
  Award, 
  Compass, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-estate-950 border-t border-estate-800 text-estate-300 relative overflow-hidden">
      {/* Subtle architectural ambient backdrop */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-40 bg-gold-500/5 blur-3xl pointer-events-none" />

      {/* Pre-Footer Call to Action Banner */}
      <div className="border-b border-estate-800/80 bg-estate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-estate-900 via-estate-850 to-estate-900 border border-gold-500/20 shadow-luxury-card relative overflow-hidden">
            <div className="space-y-3 text-center lg:text-left z-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-serif uppercase tracking-widest text-gold-400 bg-gold-950/70 border border-gold-800/60 px-3 py-1 rounded-full">
                <Award className="w-3.5 h-3.5 text-gold-400" />
                Triangle Luxury Hardscaping Commissions
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
                Architectural Hardscaping Built for Durham's Finest Estates.
              </h3>
              <p className="text-sm text-estate-300 max-w-2xl">
                Ready to transform your Triangle-area backyard into a private, structural resort? Secure your interactive 3D site layout and master masonry consultation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 z-10 w-full sm:w-auto">
              <Link
                to="/consultation"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md font-serif text-xs uppercase tracking-widest font-bold bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-estate-950 shadow-gold-glow hover:scale-[1.02] transition-transform duration-200"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4 text-estate-950" />
              </Link>
              <a
                href="tel:9195550192"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-serif text-xs uppercase tracking-widest font-semibold border border-estate-700 bg-estate-900/60 text-estate-200 hover:text-white hover:border-gold-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call (919) 555-0192</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Vision Column (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo size="large" />
            <p className="text-sm text-estate-300 leading-relaxed max-w-sm">
              We design and construct master-planned natural stone patios, structural boulder walls, and breathtaking outdoor living environments that permanently elevate your property value throughout Durham and Chapel Hill.
            </p>

            <div className="pt-2 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-estate-200">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>25-Year Structural Masonry Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-estate-200">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Engineered for Piedmont Clay Gradients</span>
              </div>
              <div className="flex items-center gap-2 text-estate-200">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Exclusive Natural Quarried Bluestone & Granite</span>
              </div>
            </div>
          </div>

          {/* Core Services (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold-400 border-b border-estate-800 pb-2">
              Architectural Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/patios-hardscapes" className="hover:text-gold-300 transition-colors flex items-center justify-between group">
                  <span>Natural Stone Patios</span>
                  <span className="text-xs text-estate-500 group-hover:text-gold-400">Bluestone</span>
                </Link>
              </li>
              <li>
                <Link to="/patios-hardscapes" className="hover:text-gold-300 transition-colors flex items-center justify-between group">
                  <span>Structural Boulder Walls</span>
                  <span className="text-xs text-estate-500 group-hover:text-gold-400">Engineered</span>
                </Link>
              </li>
              <li>
                <Link to="/patios-hardscapes" className="hover:text-gold-300 transition-colors flex items-center justify-between group">
                  <span>Custom Pathways & Steps</span>
                  <span className="text-xs text-estate-500 group-hover:text-gold-400">Hand-Cut</span>
                </Link>
              </li>
              <li>
                <Link to="/outdoor-living" className="hover:text-gold-300 transition-colors flex items-center justify-between group">
                  <span>Outdoor Kitchen Suites</span>
                  <span className="text-xs text-estate-500 group-hover:text-gold-400">Culinary</span>
                </Link>
              </li>
              <li>
                <Link to="/outdoor-living" className="hover:text-gold-300 transition-colors flex items-center justify-between group">
                  <span>Custom Fire Pits & Fireplaces</span>
                  <span className="text-xs text-estate-500 group-hover:text-gold-400">Propane/Wood</span>
                </Link>
              </li>
              <li>
                <Link to="/outdoor-living" className="hover:text-gold-300 transition-colors flex items-center justify-between group">
                  <span>Night & Water Showcases</span>
                  <span className="text-xs text-estate-500 group-hover:text-gold-400">LED/Waterfalls</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Estate Locations (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold-400 border-b border-estate-800 pb-2">
              Prime Estates
            </h4>
            <ul className="space-y-2 text-sm text-estate-300">
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>Duke Forest</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>Hope Valley</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>Trinity Park</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>Governors Club</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>Chapel Hill</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>Forest Hills</span>
              </li>
            </ul>
          </div>

          {/* Global Trust Features & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold-400 border-b border-estate-800 pb-2">
              Global Trust & Hours
            </h4>

            <div className="space-y-3 text-xs text-estate-300">
              {/* Credentials */}
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-estate-900 border border-estate-800">
                <ShieldCheck className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-estate-100">Credentials & Licensing</div>
                  <div className="text-estate-400 mt-0.5">Fully Licensed, Insured, and Bonded Master Craftsmanship.</div>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-estate-900 border border-estate-800">
                <Clock className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-estate-100">Hours of Operation</div>
                  <div className="text-estate-400 mt-0.5">Mon–Fri: 8:00 AM – 6:00 PM</div>
                  <div className="text-gold-300 font-medium">Saturday by Appointment Only</div>
                </div>
              </div>

              {/* Contact direct */}
              <div className="pt-1">
                <div className="text-[11px] uppercase tracking-wider text-estate-500 font-medium">Direct Inquiries</div>
                <div className="mt-1 flex items-center justify-between text-estate-200">
                  <a href="tel:9195550192" className="hover:text-gold-300 font-medium flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-gold-500" />
                    (919) 555-0192
                  </a>
                  <a href="mailto:concierge@durhamhardscaping.com" className="hover:text-gold-300 font-medium flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-gold-500" />
                    Email Office
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright Strip */}
        <div className="mt-14 pt-8 border-t border-estate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-estate-400">
          <div>
            © {new Date().getFullYear()} Durham Custom Hardscaping (Panoramic Landscapes LLC). All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Durham & Greater Triangle, NC</span>
            <span>•</span>
            <Link to="/consultation" className="hover:text-gold-300 transition-colors">
              Schedule Site Visit
            </Link>
            <span>•</span>
            <Link to="/patios-hardscapes" className="hover:text-gold-300 transition-colors">
              Portfolio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
