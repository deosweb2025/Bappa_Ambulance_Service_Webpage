import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef(null);
  const slides = siteData.hero.slides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative md:h-[100svh] md:min-h-[580px] md:max-h-[820px] flex items-center pt-24 md:pt-20 pb-14 md:pb-8 overflow-hidden bg-slate-900"
    >
      {/* Desktop Full-Bleed Background Slideshow */}
      <div className="hidden md:block absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide}
            src={slides[currentSlide].image}
            alt={slides[currentSlide].alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.45) 48%, rgba(15,23,42,0.08) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Mobile: Uncropped 16:9 Image Frame */}
        <div className="md:hidden relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-xl border border-white/15 mb-5 bg-slate-800">
          <AnimatePresence mode="sync">
            <motion.img
              key={currentSlide}
              src={slides[currentSlide].image}
              alt={slides[currentSlide].alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </AnimatePresence>
        </div>

        <div className="max-w-xl">
          <div className="hero-stagger inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-md mb-3">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-bold tracking-wide text-white">
              {siteData.hero.badge}
            </span>
          </div>

          <h1 className="hero-stagger text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
            {siteData.hero.headline}
            <span className="block mt-1 bg-gradient-to-r from-rose-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
              {siteData.hero.highlight}
            </span>
          </h1>

          <p className="hero-stagger mt-3 text-xs sm:text-base text-slate-200 leading-relaxed max-w-lg">
            {siteData.hero.subheadline}
          </p>

          <div className="hero-stagger mt-5 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${siteData.phone}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-base font-bold text-white bg-gradient-to-r from-rose-600 via-red-600 to-orange-500 shadow-lg shadow-rose-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Call: {siteData.phone}</span>
            </a>

            <a
              href="#location"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-base font-semibold text-white bg-white/15 border border-white/25 backdrop-blur-md hover:bg-white/25 transition-all"
            >
              <span>View Location</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Quick Trust Badges */}
          <div className="hero-stagger mt-5 flex flex-wrap items-center gap-5 pt-4 border-t border-white/20 text-xs sm:text-sm font-semibold text-slate-200">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-rose-400" />
              <span>24/7 Dispatch</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Near Barasat Hospital</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stylish Curved Bottom Border Transition */}
      <div className="absolute bottom-0 inset-x-0 z-10 pointer-events-none leading-none">
        <svg
          className="w-full h-10 sm:h-16 md:h-20"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroCurveFill" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fff1f2" />
              <stop offset="50%" stopColor="#eff6ff" />
              <stop offset="100%" stopColor="#fefce8" />
            </linearGradient>
            <linearGradient id="heroCurveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="50%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <path
            d="M0,40 C360,100 1080,0 1440,55 L1440,100 L0,100 Z"
            fill="url(#heroCurveFill)"
          />
          <path
            d="M0,40 C360,100 1080,0 1440,55"
            fill="none"
            stroke="url(#heroCurveStroke)"
            strokeWidth="3"
          />
        </svg>
      </div>
    </section>
  );
}
