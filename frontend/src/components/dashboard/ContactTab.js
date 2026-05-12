import React, { useState, useEffect } from 'react';
import { businessAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiMessageCircle, FiSave, FiClock } from 'react-icons/fi';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const DAY_LABELS = { monday: 'Mon', tuesday: 'Tue', wednesday: 'Wed', thursday: 'Thu', friday: 'Fri', saturday: 'Sat', sunday: 'Sun' };

const defaultHours = DAYS.reduce((acc, d) => ({
  ...acc, [d]: { open: '09:00', close: '21:00', closed: false }
}), {});

export default function ContactTab({ business, onUpdate }) {
  const [form, setForm] = useState({
    phone: '', email: '', address: '', city: '', state: '', pincode: '',
    googleMapsLink: '', googleMapsEmbedUrl: '',
    whatsapp: '', instagram: '', facebook: '',
  });
  const [openingHours, setOpeningHours] = useState(defaultHours);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (business) {
      setForm({
        phone: business.phone || '',
        email: business.email || '',
        address: business.address || '',
        city: business.city || '',
        state: business.state || '',
        pincode: business.pincode || '',
        googleMapsLink: business.googleMapsLink || '',
        googleMapsEmbedUrl: business.googleMapsEmbedUrl || '',
        whatsapp: business.whatsapp || '',
        instagram: business.instagram || '',
        facebook: business.facebook || '',
      });
      if (business.openingHours) {
        setOpeningHours({ ...defaultHours, ...business.openingHours });
      }
    }
  }, [business]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleHoursChange = (day, field, value) => {
    setOpeningHours(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value }
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await businessAPI.update({ ...form, openingHours });
      onUpdate(res.data.business);
      toast.success('Contact info saved! ✅');
    } catch (err) {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Contact Details */}
      <div className="card">
        <h2 className="section-title">📍 Contact & Location</h2>
        <p className="section-desc">Help customers find and reach you</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label">Phone Number</label>
            <div className="relative">
              <FiPhone className="absolute left-3.5 top-3.5 text-stone-400" />
              <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                placeholder="+91 98765 43210" className="input-field pl-10" />
            </div>
          </div>
          <div>
            <label className="label">WhatsApp Number <span className="text-xs text-green-600">(for contact button)</span></label>
            <div className="relative">
              <FiMessageCircle className="absolute left-3.5 top-3.5 text-stone-400" />
              <input type="tel" name="whatsapp" value={form.whatsapp} onChange={handleChange}
                placeholder="91XXXXXXXXXX (with country code)" className="input-field pl-10" />
            </div>
            <p className="text-xs text-stone-400 mt-1">E.g. 919876543210 (no +, no spaces)</p>
          </div>
          <div>
            <label className="label">Email Address</label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-3.5 text-stone-400" />
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="yourshop@gmail.com" className="input-field pl-10" />
            </div>
          </div>
          <div>
            <label className="label">Instagram (optional)</label>
            <div className="relative">
              <FiInstagram className="absolute left-3.5 top-3.5 text-stone-400" />
              <input type="text" name="instagram" value={form.instagram} onChange={handleChange}
                placeholder="https://instagram.com/yourshop" className="input-field pl-10" />
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="label">Full Address</label>
            <div className="relative">
              <FiMapPin className="absolute left-3.5 top-3.5 text-stone-400" />
              <input type="text" name="address" value={form.address} onChange={handleChange}
                placeholder="Shop No. 5, MG Road" className="input-field pl-10" />
            </div>
          </div>
          <div>
            <label className="label">City</label>
            <input type="text" name="city" value={form.city} onChange={handleChange}
              placeholder="Mumbai" className="input-field" />
          </div>
          <div>
            <label className="label">State</label>
            <input type="text" name="state" value={form.state} onChange={handleChange}
              placeholder="Maharashtra" className="input-field" />
          </div>
          <div>
            <label className="label">PIN Code</label>
            <input type="text" name="pincode" value={form.pincode} onChange={handleChange}
              placeholder="400001" className="input-field" maxLength={6} />
          </div>
        </div>
      </div>

      {/* Google Maps */}
      <div className="card">
        <h2 className="section-title">🗺️ Google Maps</h2>
        <p className="section-desc">Embed a map so customers can find you easily</p>
        <div className="space-y-4">
          <div>
            <label className="label">Google Maps Share Link</label>
            <input type="url" name="googleMapsLink" value={form.googleMapsLink} onChange={handleChange}
              placeholder="https://maps.google.com/..." className="input-field" />
          </div>
          <div>
            <label className="label">Google Maps Embed URL <span className="text-xs text-stone-400">(from Share → Embed)</span></label>
            <input type="url" name="googleMapsEmbedUrl" value={form.googleMapsEmbedUrl} onChange={handleChange}
              placeholder="https://www.google.com/maps/embed?pb=..." className="input-field" />
            <p className="text-xs text-stone-400 mt-1">
              Go to Google Maps → Share → Embed a map → copy the src URL from the iframe
            </p>
          </div>
        </div>
      </div>

      {/* Opening Hours */}
      <div className="card">
        <h2 className="section-title flex items-center gap-2"><FiClock /> Opening Hours</h2>
        <p className="section-desc">Set your shop timing for each day</p>
        <div className="space-y-2">
          {DAYS.map(day => (
            <div key={day} className="flex items-center gap-3">
              <div className="w-10 text-sm font-medium text-stone-600 capitalize">{DAY_LABELS[day]}</div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={!openingHours[day]?.closed}
                  onChange={(e) => handleHoursChange(day, 'closed', !e.target.checked)}
                  className="w-4 h-4 accent-amber-500" />
                <span className="text-xs text-stone-500">Open</span>
              </label>
              {!openingHours[day]?.closed ? (
                <div className="flex items-center gap-2 flex-1">
                  <input type="time" value={openingHours[day]?.open || '09:00'}
                    onChange={(e) => handleHoursChange(day, 'open', e.target.value)}
                    className="input-field text-sm py-1.5 flex-1" />
                  <span className="text-stone-400 text-sm">to</span>
                  <input type="time" value={openingHours[day]?.close || '21:00'}
                    onChange={(e) => handleHoursChange(day, 'close', e.target.value)}
                    className="input-field text-sm py-1.5 flex-1" />
                </div>
              ) : (
                <span className="text-sm text-red-400 italic">Closed</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={handleSave} disabled={saving} className="btn-primary px-8">
          {saving ? <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span> Saving...</>
            : <><FiSave /> Save Contact Info</>}
        </button>
      </div>
    </div>
  );
}
