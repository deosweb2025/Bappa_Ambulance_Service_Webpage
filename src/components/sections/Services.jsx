import { Siren, Building2, Wind, Route } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteData } from '../../data/siteData';

const serviceIcons = [Siren, Building2, Wind, Route];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 sm:py-28 bg-gradient-to-br from-white via-rose-50/45 to-blue-50/55 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="services-shimmer-beam absolute -top-1/2 left-0 w-2/3 h-[200%] opacity-40 blur-3xl"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(225,29,72,0.08), rgba(37,99,235,0.08), transparent)',
          }}
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-rose-600">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Dedicated Medical Transport Solutions
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Prompt, reliable ambulance dispatch tailored for emergency and planned patient transfers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.services.map((service, idx) => {
            const Icon = serviceIcons[idx % serviceIcons.length];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="animated-card-border p-6 flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 border border-rose-200/80 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-rose-600" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200/70">
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <a
                  href={`tel:${siteData.phone}`}
                  className="mt-6 inline-flex items-center text-sm font-bold text-rose-600 hover:text-rose-700 transition-colors"
                >
                  Call for Dispatch →
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
