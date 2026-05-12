import React from 'react';
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiExternalLink } from 'react-icons/fi';

export default function ContactSection({ site }) {
  const primary = site.themeColor || '#D97706';

  return (
    <section className="py-14 px-4 bg-stone-900 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl font-bold mb-1">Find Us</h2>
          <p className="text-stone-400 text-sm">We&apos;d love to see you!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Contact details */}
          <div className="space-y-5">
            {site.address && (
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: primary + '25' }}>
                  <FiMapPin style={{ color: primary }} />
                </div>
                <div>
                  <p className="text-stone-300 text-sm leading-relaxed">{site.address}</p>
                  {(site.city || site.state) && (
                    <p className="text-stone-500 text-xs mt-0.5">
                      {[site.city, site.state, site.pincode].filter(Boolean).join(', ')}
                    </p>
                  )}
                  {site.googleMapsLink && (
                    <a
                      href={site.googleMapsLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs mt-1.5 font-medium"
                      style={{ color: primary }}
                    >
                      Open in Google Maps <FiExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>
            )}

            {site.phone && (
              <div className="flex gap-3 items-center">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: primary + '25' }}>
                  <FiPhone style={{ color: primary }} />
                </div>
                <a href={`tel:${site.phone}`} className="text-stone-300 hover:text-white transition-colors text-sm">
                  {site.phone}
                </a>
              </div>
            )}

            {site.email && (
              <div className="flex gap-3 items-center">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: primary + '25' }}>
                  <FiMail style={{ color: primary }} />
                </div>
                <a href={`mailto:${site.email}`} className="text-stone-300 hover:text-white transition-colors text-sm">
                  {site.email}
                </a>
              </div>
            )}

            {site.instagram && (
              <div className="flex gap-3 items-center">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: primary + '25' }}>
                  <FiInstagram style={{ color: primary }} />
                </div>
                <a href={site.instagram} target="_blank" rel="noreferrer"
                  className="text-stone-300 hover:text-white transition-colors text-sm">
                  @{site.instagram.split('/').filter(Boolean).pop()}
                </a>
              </div>
            )}

            {/* CTA buttons */}
            <div className="flex flex-col gap-3 pt-3">
              {site.whatsapp && (
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-xl font-semibold text-sm transition-colors shadow"
                >
                  📱 Chat on WhatsApp
                </a>
              )}
              {site.phone && (
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-center justify-center gap-2 text-white py-3 px-6 rounded-xl font-semibold text-sm border border-stone-700 hover:bg-stone-800 transition-colors"
                >
                  <FiPhone size={15} /> Call Us Now
                </a>
              )}
            </div>
          </div>

          {/* Google Maps embed */}
          {site.googleMapsEmbedUrl ? (
            <div className="rounded-2xl overflow-hidden shadow-xl h-72 md:h-full min-h-[260px]">
              <iframe
                src={site.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '260px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shop Location"
              />
            </div>
          ) : site.address ? (
            <div
              className="rounded-2xl bg-stone-800 border border-stone-700 h-72 flex flex-col items-center justify-center text-center p-6 shadow"
            >
              <FiMapPin size={32} className="mb-3" style={{ color: primary }} />
              <p className="text-stone-400 text-sm mb-1">{site.address}</p>
              {site.googleMapsLink && (
                <a
                  href={site.googleMapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 text-sm font-semibold px-5 py-2 rounded-xl"
                  style={{ backgroundColor: primary, color: '#fff' }}
                >
                  Open in Google Maps
                </a>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
