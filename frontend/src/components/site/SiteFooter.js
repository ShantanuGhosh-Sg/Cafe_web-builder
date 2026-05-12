import React from 'react';
import { Link } from 'react-router-dom';

export default function SiteFooter({ businessName, whatsapp, instagram }) {
  return (
    <footer className="bg-black py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-sm text-center">
            © {new Date().getFullYear()} <span className="text-stone-300">{businessName}</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {whatsapp && (
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"
                className="text-stone-500 hover:text-green-400 transition-colors text-sm">
                WhatsApp
              </a>
            )}
            {instagram && (
              <a href={instagram} target="_blank" rel="noreferrer"
                className="text-stone-500 hover:text-pink-400 transition-colors text-sm">
                Instagram
              </a>
            )}
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-stone-900 text-center">
          <p className="text-stone-600 text-xs">
            Website powered by{' '}
            <Link to="/" className="text-amber-600 hover:text-amber-400 transition-colors">
              CafeWeb Builder ☕
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
