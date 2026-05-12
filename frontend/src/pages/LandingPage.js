import React from 'react';
import { Link } from 'react-router-dom';
import { FiZap, FiSmartphone, FiGlobe, FiStar, FiArrowRight, FiCheck } from 'react-icons/fi';

const features = [
  { icon: <FiZap />, title: 'Instant Website', desc: 'Fill your details and your website goes live in minutes — no coding needed.' },
  { icon: <FiSmartphone />, title: 'Mobile-First', desc: 'Your customers browse on phones. Your site looks perfect on every screen.' },
  { icon: <FiGlobe />, title: 'Custom URL', desc: 'Get your own link like cafeweb.com/site/yourname to share anywhere.' },
  { icon: <FiStar />, title: 'Digital Menu', desc: 'Beautiful menu with categories, prices, and food photos — easy to update.' },
];

const steps = [
  { num: '01', title: 'Sign Up Free', desc: 'Create your account in seconds.' },
  { num: '02', title: 'Fill Your Details', desc: 'Add your shop name, menu, photos, and contact info.' },
  { num: '03', title: 'Publish & Share', desc: 'Hit publish and share your link with customers!' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fdf8f0]">
      {/* Nav */}
      <nav className="max-w-6xl mx-auto px-4 py-5 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">☕</span>
          <span className="font-display font-bold text-xl text-stone-800">CafeWeb Builder</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-stone-600 hover:text-stone-800 font-medium text-sm transition-colors">Log in</Link>
          <Link to="/register" className="btn-primary text-sm">Get Started Free</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-16 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
          Designed for Indian Cafes & Food Shops
        </div>
        <h1 className="font-display text-5xl md:text-6xl font-bold text-stone-900 leading-tight mb-6">
          Your Cafe Deserves<br />
          <span className="text-amber-600">a Beautiful Website</span>
        </h1>
        <p className="text-stone-500 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Build a professional website for your cafe, snack shop, or sweet shop in minutes. 
          No design skills, no coding, no confusion — just your business, online.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/register" className="btn-primary text-base px-8 py-3">
            Create Your Free Website <FiArrowRight />
          </Link>
          <a href="#how-it-works" className="btn-secondary text-base px-8 py-3">See How It Works</a>
        </div>

        {/* Demo preview card */}
        <div className="mt-16 bg-white rounded-3xl shadow-xl border border-stone-100 overflow-hidden max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-32 flex items-end px-6 pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">Sharma&apos;s Sweet Shop</h2>
              <p className="text-amber-100 text-sm">Traditional sweets since 1985 • Jaipur, Rajasthan</p>
            </div>
          </div>
          <div className="p-6 grid grid-cols-3 gap-4">
            {['Gulab Jamun ₹40', 'Kaju Katli ₹80', 'Chai ₹25'].map((item, i) => (
              <div key={i} className="bg-amber-50 rounded-xl p-3 text-center">
                <div className="text-2xl mb-1">{['🍮','🪄','☕'][i]}</div>
                <p className="text-xs font-medium text-stone-700">{item}</p>
              </div>
            ))}
          </div>
          <div className="px-6 pb-5 flex gap-3">
            <div className="flex-1 bg-green-500 text-white text-sm text-center py-2 rounded-lg font-medium">📱 WhatsApp Us</div>
            <div className="flex-1 bg-stone-800 text-white text-sm text-center py-2 rounded-lg font-medium">📍 Find Us</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center text-stone-800 mb-3">Everything You Need</h2>
          <p className="text-stone-500 text-center mb-12">Built specifically for small food businesses in India</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl border border-stone-100 hover:border-amber-200 hover:shadow-md transition-all duration-200">
                <div className="text-amber-500 text-2xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-stone-800 mb-2">{f.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center text-stone-800 mb-3">How It Works</h2>
          <p className="text-stone-500 text-center mb-14">3 simple steps to get your cafe online</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 bg-amber-500 text-white rounded-2xl flex items-center justify-center font-display font-bold text-lg mx-auto mb-4">{s.num}</div>
                <h3 className="font-semibold text-stone-800 mb-2">{s.title}</h3>
                <p className="text-stone-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / CTA */}
      <section className="py-20 px-4 bg-stone-900">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-3">Free to Get Started</h2>
          <p className="text-stone-400 mb-8">Build and publish your cafe website — completely free.</p>
          <div className="bg-stone-800 rounded-2xl p-6 mb-8 text-left">
            {['Full website with menu', 'Mobile-responsive design', 'WhatsApp contact button', 'Google Maps integration', 'Custom shareable URL', 'Unlimited menu updates'].map((f, i) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <FiCheck className="text-amber-500 flex-shrink-0" />
                <span className="text-stone-300 text-sm">{f}</span>
              </div>
            ))}
          </div>
          <Link to="/register" className="btn-primary text-base px-10 py-3.5 w-full justify-center">
            Create My Website — Free <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 border-t border-stone-800 py-8 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-xl">☕</span>
          <span className="font-display font-bold text-stone-300">CafeWeb Builder</span>
        </div>
        <p className="text-stone-500 text-sm">Made with ❤️ for Indian food businesses</p>
      </footer>
    </div>
  );
}
