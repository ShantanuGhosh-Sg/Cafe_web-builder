import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { siteAPI } from '../utils/api';
import HeroSection from '../components/site/HeroSection';
import GallerySection from '../components/site/GallerySection';
import MenuSection from '../components/site/MenuSection';
import AboutSection from '../components/site/AboutSection';
import OpeningHoursSection from '../components/site/OpeningHoursSection';
import ContactSection from '../components/site/ContactSection';
import SiteFooter from '../components/site/SiteFooter';
import { FiArrowLeft, FiMapPin, FiPhone } from 'react-icons/fi';

export default function PublicSitePage() {
  const { username } = useParams();
  const [site, setSite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await siteAPI.get(username);
        setSite(res.data.site);
        document.title = `${res.data.site.businessName} – ${res.data.site.tagline || 'Welcome'}`;
      } catch (err) {
        setError(err.response?.data?.message || 'Site not found');
        document.title = 'Site Not Found – CafeWeb Builder';
      } finally {
        setLoading(false);
      }
    };
    load();
    return () => { document.title = 'CafeWeb Builder'; };
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdf8f0]">
        <div className="text-center">
          <div className="text-5xl mb-6 animate-pulse">☕</div>
          <div className="w-8 h-8 border-[3px] border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-stone-400 text-sm mt-3">Loading your cafe...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
        <div className="text-center max-w-sm">
          <div className="text-7xl mb-6">😕</div>
          <h1 className="font-display text-2xl font-bold text-stone-800 mb-2">Site Not Found</h1>
          <p className="text-stone-500 mb-8">{error}</p>
          <Link to="/" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
            <FiArrowLeft /> Go to CafeWeb Builder
          </Link>
        </div>
      </div>
    );
  }

  const primary = site.themeColor || '#D97706';

  return (
    <div className="min-h-screen bg-[#fdf8f0] font-body">
      <HeroSection site={site} />

      {(site.address || site.phone) && (
        <div className="bg-stone-800 text-white py-3 px-4">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-4 text-sm">
            {site.address && (
              <div className="flex items-center gap-1.5 text-stone-300">
                <FiMapPin size={13} style={{ color: primary }} />
                {site.address}{site.city ? `, ${site.city}` : ''}
              </div>
            )}
            {site.phone && (
              <a href={`tel:${site.phone}`} className="flex items-center gap-1.5 text-stone-300 hover:text-white">
                <FiPhone size={13} style={{ color: primary }} /> {site.phone}
              </a>
            )}
          </div>
        </div>
      )}

      <GallerySection shopImages={site.shopImages} />
      <MenuSection menuItems={site.menuItems} themeColor={primary} />
      <AboutSection businessName={site.businessName} description={site.description} themeColor={primary} />
      <OpeningHoursSection openingHours={site.openingHours} themeColor={primary} />
      <ContactSection site={site} />
      <SiteFooter businessName={site.businessName} whatsapp={site.whatsapp} instagram={site.instagram} />

      {site.whatsapp && (
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
          title="Chat on WhatsApp"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      )}
    </div>
  );
}
