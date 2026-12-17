import { useEffect, useRef } from 'react';
import { Clock, MapPin, UserCheck, HeartPulse } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';

const highlightIcons = [Clock, MapPin, UserCheck, HeartPulse];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-28 overflow-hidden bg-gradient-to-br from-[#fff1f2] via-[#eff6ff] to-[#fef9c3]/40"
    >
      {/* Vivid Animated Background: Flowing Gradient Waves + ECG Pulse Line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="about-bg-orb absolute -top-20 -left-20 w-[26rem] h-[26rem] rounded-full blur-[90px]"
          style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.28), transparent 70%)' }}
        />
        <div
          className="about-bg-orb absolute -bottom-24 -right-20 w-[30rem] h-[30rem] rounded-full blur-[100px]"
          style={{
            background: 'radial-gradient(circle, rgba(37,99,235,0.24), transparent 70%)',
            animationDelay: '3s',
          }}
        />

        {/* Flowing Animated Wave */}
        <svg
          className="about-wave-drift absolute bottom-0 left-0 w-[108%] h-56 opacity-60"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="aboutWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fda4af" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#fdba74" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <path
            fill="url(#aboutWaveGrad)"
            d="M0,192L60,181.3C120,171,240,149,360,154.7C480,160,600,192,720,197.3C840,203,960,181,1080,160C1200,139,1320,117,1380,106.7L1440,96L1440,320L0,320Z"
          />
        </svg>

        {/* Animated Medical ECG Pulse Line */}
        <svg
          className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-32 opacity-40"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="about-ecg-line"
            fill="none"
            stroke="url(#ecgGrad)"
            strokeWidth="2.5"
            d="M0,60 L220,60 L245,60 L260,22 L278,98 L295,12 L312,88 L328,60 L580,60 L605,60 L620,25 L638,95 L655,15 L672,85 L688,60 L940,60 L965,60 L980,22 L998,98 L1015,12 L1032,88 L1048,60 L1200,60"
          />
          <defs>
            <linearGradient id="ecgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="50%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: AI-Generated About Image */}
          <div className="lg:col-span-5 about-reveal">
            <div className="animated-card-border p-2.5">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-100">
                <img
                  src={siteData.about.image}
                  alt={siteData.about.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/95 text-slate-900 shadow-sm">
                    Barasat, North 24 Parganas
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content + Animated Border Cards */}
          <div className="lg:col-span-7">
            <span className="about-reveal inline-block text-xs font-bold uppercase tracking-[0.22em] text-rose-600 mb-3">
              {siteData.about.eyebrow}
            </span>
            <h2 className="about-reveal text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {siteData.about.title}
            </h2>
            <p className="about-reveal mt-5 text-slate-600 text-base sm:text-lg leading-relaxed">
              {siteData.about.description}
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {siteData.about.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length];
                return (
                  <div
                    key={item.title}
                    className="about-reveal animated-card-border p-5 hover:-translate-y-1 transition-transform duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-50 to-blue-50 border border-rose-200/70 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-rose-600" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
