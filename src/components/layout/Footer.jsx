import { Phone, Mail, MapPin, Siren } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden footer-aurora-bg border-t border-slate-200/20 text-slate-200">
      {/* Subtle animated top accent */}
      <div className="h-[3px] w-full bg-gradient-to-r from-blue-600 via-rose-500 to-orange-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-rose-600 via-red-600 to-orange-500 flex items-center justify-center shadow-lg shadow-rose-600/30">
                <Siren className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-white">
                  {siteData.businessName}
                </h2>
                <p className="text-xs uppercase tracking-[0.18em] text-rose-400 font-semibold">
                  Managed by {siteData.ownerName}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              24/7 emergency ambulance and patient transfer service stationed at Madhya Kalikapur,
              near Barasat Hospital, serving North 24 Parganas and West Bengal.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">
              Quick Links
            </h3>
            <nav className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm" aria-label="Footer Navigation">
              {siteData.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-slate-300 hover:text-white transition-colors w-fit"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">
              24/7 Dispatch Contact
            </h3>
            <div className="space-y-3.5 text-sm text-slate-300">
              <a
                href={`tel:${siteData.phone}`}
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="font-semibold text-white">{siteData.phone}</span>
              </a>
              <a
                href={`mailto:${siteData.email}`}
                className="flex items-center gap-3 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{siteData.email}</span>
              </a>
              <a
                href={siteData.map.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                <span className="leading-relaxed">{siteData.address.full}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Lower Centered Credit (No "All rights reserved") */}
        <div className="pt-8 text-center text-sm text-slate-400">
          <span>Designed &amp; Developed by</span>
          <a
            href="https://www.teamdeoskolkata.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
          >
            Digital Exposure Online Service
          </a>
        </div>
      </div>
    </footer>
  );
}
