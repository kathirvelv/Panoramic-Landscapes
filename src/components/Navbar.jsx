import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Menu, 
  X, 
  ChevronRight, 
  ShieldCheck, 
  MapPin, 
  Calendar,
  Sparkles
} from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Stone Patios & Hardscapes', path: '/patios-hardscapes' },
    { name: 'Outdoor Living & Showcase', path: '/outdoor-living' },
    { name: 'Design Consultation', path: '/consultation' },
  ];

  return (
    <>
      {/* Top Architectural Notice Bar */}
      <div className="bg-estate-900 border-b border-estate-800/60 text-xs py-2 px-4 relative z-50 text-estate-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-gold-400 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              Serving Durham, Hope Valley & Chapel Hill
            </span>
            <span className="hidden md:inline text-estate-600">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-estate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
              Fully Licensed, Insured & Bonded
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="text-estate-400">Mon–Fri: 8AM–6PM | Sat by Appt</span>
            <a 
              href="tel:9195550192" 
              className="text-gold-300 hover:text-gold-100 font-semibold tracking-wide flex items-center gap-1 transition-colors"
            >
              <Phone className="w-3 h-3 text-gold-400" />
              (919) 555-0192
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          scrolled 
            ? 'bg-estate-950/95 backdrop-blur-md shadow-2xl border-b border-estate-800/80 py-3' 
            : 'bg-estate-950/80 backdrop-blur-sm border-b border-estate-800/40 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <BrandLogo />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) => `
                    relative px-3.5 py-2 text-sm font-medium transition-all duration-200 rounded-md
                    ${isActive 
                      ? 'text-gold-300 font-semibold' 
                      : 'text-estate-200 hover:text-white hover:bg-estate-800/50'
                    }
                  `}
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Right CTA Area */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/consultation"
                className="relative group overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-serif text-xs uppercase tracking-widest font-semibold bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-estate-950 shadow-gold-glow hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Sparkles className="w-3.5 h-3.5 text-estate-950" />
                <span>Book Consultation</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <Link
                to="/consultation"
                className="inline-flex items-center px-3 py-1.5 rounded text-xs font-serif uppercase tracking-wider font-semibold bg-gold-500 text-estate-950"
              >
                Book
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md text-estate-300 hover:text-white hover:bg-estate-800/60 focus:outline-none focus:ring-2 focus:ring-gold-400"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-6 h-6 text-gold-400" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-estate-800/80 bg-estate-950/98 backdrop-blur-xl px-4 pt-3 pb-6 animate-fadeIn shadow-2xl">
            <div className="space-y-1 py-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) => `
                    flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-all
                    ${isActive 
                      ? 'bg-estate-800/80 text-gold-300 border-l-4 border-gold-500 font-semibold pl-3' 
                      : 'text-estate-200 hover:text-white hover:bg-estate-900'
                    }
                  `}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-estate-500" />
                </NavLink>
              ))}
            </div>

            {/* Mobile Contact & Action Box */}
            <div className="mt-4 pt-4 border-t border-estate-800/80 space-y-3">
              <div className="bg-estate-900/80 p-3.5 rounded-lg border border-estate-800 text-sm">
                <div className="text-xs uppercase tracking-wider text-gold-400 font-semibold mb-1">Direct Master Mason Concierge</div>
                <a href="tel:9195550192" className="flex items-center gap-2 text-estate-100 font-semibold hover:text-gold-300">
                  <Phone className="w-4 h-4 text-gold-500" />
                  (919) 555-0192
                </a>
                <p className="text-xs text-estate-400 mt-1">Mon–Fri: 8:00 AM – 6:00 PM</p>
              </div>

              <Link
                to="/consultation"
                className="w-full py-3 rounded-md font-serif text-center font-bold text-sm uppercase tracking-widest bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-estate-950 flex items-center justify-center gap-2 shadow-gold-glow"
              >
                <Calendar className="w-4 h-4 text-estate-950" />
                Book Elite Consultation
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
