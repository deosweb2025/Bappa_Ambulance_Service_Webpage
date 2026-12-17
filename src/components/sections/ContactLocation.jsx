import { useState } from 'react';
import { Phone, Mail, MapPin, User, ExternalLink, Send } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function ContactLocation() {
  const [form, setForm] = useState({ name: '', phone: '', pickup: '', notes: '' });

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const message = `Hello Bappa Ambulance Service,%0AName: ${encodeURIComponent(
      form.name
    )}%0APhone: ${encodeURIComponent(form.phone)}%0APickup Location: ${encodeURIComponent(
      form.pickup
    )}%0ADetails: ${encodeURIComponent(form.notes)}`;
    window.open(
      `https://wa.me/${siteData.whatsappNumber}?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="location" className="py-24 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-rose-600">
            Location &amp; Contact
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Find Us Near Barasat Hospital
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Reach us immediately by phone, WhatsApp, or visit our dispatch point at Madhya Kalikapur.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Map */}
          <div className="lg:col-span-7 animated-card-border p-2.5 flex flex-col">
            <div className="relative flex-1 min-h-[360px] rounded-2xl overflow-hidden bg-slate-100">
              <iframe
                title="Bappa Ambulance Service Location Map"
                src={siteData.map.embedUrl}
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <MapPin className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{siteData.businessName} — Barasat Hospital Landmark</span>
              </div>
              <a
                href={siteData.map.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-600 hover:text-rose-700 transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact Info & Quick Dispatch Form */}
          <div id="contact" className="lg:col-span-5 flex flex-col gap-6">
            <div className="animated-card-border p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <User className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Owner / Contact
                  </p>
                  <p className="text-base font-bold text-slate-900">{siteData.ownerName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    24/7 Mobile
                  </p>
                  <a
                    href={`tel:${siteData.phone}`}
                    className="text-base font-bold text-slate-900 hover:text-rose-600 transition-colors"
                  >
                    {siteData.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteData.email}`}
                    className="text-base font-medium text-slate-700 hover:text-rose-600 transition-colors break-all"
                  >
                    {siteData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Address
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {siteData.address.full}
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleWhatsAppSubmit}
              className="animated-card-border p-6 space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900">Quick WhatsApp Dispatch</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-rose-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-rose-500"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Pickup Location (e.g., Barasat Hospital)"
                value={form.pickup}
                onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-rose-500"
              />
              <textarea
                rows={2}
                placeholder="Patient / Drop Details (Optional)"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-rose-500 resize-none"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-rose-600 via-red-600 to-orange-500 shadow-md shadow-rose-600/20 hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
