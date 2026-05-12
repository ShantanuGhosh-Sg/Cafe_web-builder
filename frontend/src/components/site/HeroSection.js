import React from 'react';
import { FiPhone, FiChevronDown } from 'react-icons/fi';

/**
 * HeroSection — The big banner at the top of the generated site.
 */
export default function HeroSection({ site }) {
  const primary = site.themeColor || '#D97706';

  return (
    <section
      className="relative min-h-[65vh] flex flex-col justify-end overflow-hidden"
      style={{
        background: site.heroImage
          ? undefined
          : `linear-gradient(135deg, ${primary}ee 0%, ${primary}88 100%)`,
      }}
    >
      {/* Background image */}
      {site.heroImage && (
        <img
          src={site.heroImage}
          alt={site.businessName}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.4)' }}
        />
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: site.heroImage
            ? 'linear-gradient(to top, rgba(0,0,0,0.88) 35%, rgba(0,0,0,0.15) 100%)'
            : `linear-gradient(160deg, ${primary}cc, ${primary}66)`,
        }}
      />

      {/* Top nav bar */}
      <nav className="absolute top-0 left-0 right-0 px-5 py-4 flex justify-between items-center z-10">
        {site.logoUrl ? (
          <img src={site.logoUrl} alt="Logo" className="w-11 h-11 rounded-xl object-cover shadow" />
        ) : (
          <span className="text-white font-display font-bold text-lg drop-shadow">☕</span>
        )}
        {site.whatsapp && (
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg transition-colors"
          >
            📱 WhatsApp
          </a>
        )}
      </nav>

      {/* Hero content */}
      <div className="relative z-10 px-6 pb-12 pt-24 text-center max-w-3xl mx-auto w-full">
        <div className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-4 bg-white/20 text-white/90 backdrop-blur-sm">
          {site.businessType || 'Cafe'} {site.city ? `· ${site.city}` : ''}
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-white leading-tight mb-3 drop-shadow-lg">
          {site.businessName}
        </h1>
        {site.tagline && (
          <p className="text-white/75 text-lg sm:text-xl italic mb-6">{site.tagline}</p>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          {site.phone && (
            <a
              href={`tel:${site.phone}`}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
            >
              <FiPhone size={14} /> {site.phone}
            </a>
          )}
          {site.whatsapp && (
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow"
            >
              📱 Order on WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 animate-bounce z-10">
        <FiChevronDown size={22} />
      </div>
    </section>
  );
}
