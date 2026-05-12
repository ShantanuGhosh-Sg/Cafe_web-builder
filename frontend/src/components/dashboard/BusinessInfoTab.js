import React, { useState, useEffect } from 'react';
import { businessAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { FiSave } from 'react-icons/fi';

const BUSINESS_TYPES = ['Cafe', 'Snack Shop', 'Sweet Shop', 'Restaurant', 'Bakery', 'Juice Bar', 'Other'];
const COLORS = ['#D97706', '#DC2626', '#7C3AED', '#059669', '#0891B2', '#DB2777', '#EA580C', '#1D4ED8'];

export default function BusinessInfoTab({ business, onUpdate }) {
  const [form, setForm] = useState({
    businessName: '',
    tagline: '',
    description: '',
    businessType: 'Cafe',
    themeColor: '#D97706',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (business) {
      setForm({
        businessName: business.businessName || '',
        tagline: business.tagline || '',
        description: business.description || '',
        businessType: business.businessType || 'Cafe',
        themeColor: business.themeColor || '#D97706',
      });
    }
  }, [business]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (!form.businessName.trim()) {
      toast.error('Business name is required');
      return;
    }
    setSaving(true);
    try {
      const res = await businessAPI.update(form);
      onUpdate(res.data.business);
      toast.success('Business info saved! ✅');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="card">
        <h2 className="section-title">🏪 Business Information</h2>
        <p className="section-desc">Tell your customers about your shop</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label">Business Name *</label>
            <input
              type="text" name="businessName" value={form.businessName}
              onChange={handleChange} placeholder="e.g. Sharma's Sweet Shop"
              className="input-field" maxLength={100}
            />
          </div>
          <div>
            <label className="label">Business Type</label>
            <select name="businessType" value={form.businessType}
              onChange={handleChange} className="input-field">
              {BUSINESS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">Tagline / Slogan</label>
            <input
              type="text" name="tagline" value={form.tagline}
              onChange={handleChange} placeholder="e.g. Fresh & Delicious Since 1990"
              className="input-field" maxLength={150}
            />
            <p className="text-xs text-stone-400 mt-1">{form.tagline.length}/150</p>
          </div>
          <div className="md:col-span-2">
            <label className="label">About Your Shop</label>
            <textarea
              name="description" value={form.description} onChange={handleChange}
              placeholder="Tell customers what makes your shop special, your story, specialties..."
              className="input-field h-28 resize-none" maxLength={1000}
            />
            <p className="text-xs text-stone-400 mt-1">{form.description.length}/1000</p>
          </div>
        </div>
      </div>

      {/* Theme color */}
      <div className="card">
        <h2 className="section-title">🎨 Brand Color</h2>
        <p className="section-desc">Choose the primary color for your website</p>
        <div className="flex flex-wrap gap-3 mb-4">
          {COLORS.map(color => (
            <button
              key={color}
              onClick={() => setForm({ ...form, themeColor: color })}
              style={{ backgroundColor: color }}
              className={`w-9 h-9 rounded-xl transition-all duration-150 ${
                form.themeColor === color ? 'ring-2 ring-offset-2 ring-stone-400 scale-110' : 'hover:scale-105'
              }`}
            />
          ))}
          <div className="flex items-center gap-2">
            <input
              type="color" value={form.themeColor}
              onChange={(e) => setForm({ ...form, themeColor: e.target.value })}
              className="w-9 h-9 rounded-xl cursor-pointer border border-stone-200"
            />
            <span className="text-xs text-stone-500">Custom</span>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: form.themeColor + '15' }}>
          <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: form.themeColor }}></div>
          <div>
            <p className="text-sm font-medium" style={{ color: form.themeColor }}>Preview Color</p>
            <p className="text-xs text-stone-500">{form.themeColor}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={handleSave} disabled={saving} className="btn-primary px-8">
          {saving ? (
            <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span> Saving...</>
          ) : (
            <><FiSave /> Save Changes</>
          )}
        </button>
      </div>
    </div>
  );
}
