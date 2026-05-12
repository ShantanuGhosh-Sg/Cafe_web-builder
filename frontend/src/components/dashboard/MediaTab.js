import React, { useState, useRef, useEffect } from 'react';
import { businessAPI, uploadAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { FiUpload, FiTrash2, FiImage, FiSave } from 'react-icons/fi';

export default function MediaTab({ business, onUpdate }) {
  const [heroImage, setHeroImage] = useState('');
  const [shopImages, setShopImages] = useState([]);
  const [logoUrl, setLogoUrl] = useState('');
  const [uploading, setUploading] = useState({});
  const [saving, setSaving] = useState(false);
  const heroRef = useRef();
  const shopRef = useRef();
  const logoRef = useRef();

  useEffect(() => {
    if (business) {
      setHeroImage(business.heroImage || '');
      setShopImages(business.shopImages || []);
      setLogoUrl(business.logoUrl || '');
    }
  }, [business]);

  const uploadFile = async (file, type) => {
    const formData = new FormData();
    formData.append('image', file);
    setUploading(prev => ({ ...prev, [type]: true }));
    try {
      const res = await uploadAPI.uploadImage(formData);
      return res.data.url;
    } catch (err) {
      toast.error('Upload failed. Check your Cloudinary settings.');
      return null;
    } finally {
      setUploading(prev => ({ ...prev, [type]: false }));
    }
  };

  const handleHeroUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = await uploadFile(file, 'hero');
    if (url) setHeroImage(url);
    toast.success('Hero image uploaded!');
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = await uploadFile(file, 'logo');
    if (url) setLogoUrl(url);
    toast.success('Logo uploaded!');
  };

  const handleShopImagesUpload = async (e) => {
    const files = Array.from(e.target.files).slice(0, 8 - shopImages.length);
    if (files.length === 0) {
      toast.error('Maximum 8 shop images allowed');
      return;
    }
    setUploading(prev => ({ ...prev, shop: true }));
    try {
      const uploaded = [];
      for (const file of files) {
        const formData = new FormData();
        formData.append('image', file);
        const res = await uploadAPI.uploadImage(formData);
        uploaded.push(res.data.url);
      }
      setShopImages(prev => [...prev, ...uploaded]);
      toast.success(`${uploaded.length} image(s) uploaded!`);
    } catch (err) {
      toast.error('Upload failed');
    } finally {
      setUploading(prev => ({ ...prev, shop: false }));
    }
  };

  const removeShopImage = (index) => {
    setShopImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await businessAPI.update({ heroImage, shopImages, logoUrl });
      onUpdate(res.data.business);
      toast.success('Photos saved! ✅');
    } catch (err) {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Logo */}
      <div className="card">
        <h2 className="section-title">🏷️ Shop Logo</h2>
        <p className="section-desc">Optional — shown at the top of your website</p>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-stone-200 flex items-center justify-center overflow-hidden bg-stone-50">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <FiImage className="text-stone-300 text-2xl" />
            )}
          </div>
          <div>
            <input type="file" ref={logoRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
            <button onClick={() => logoRef.current.click()} disabled={uploading.logo}
              className="btn-secondary text-sm">
              {uploading.logo ? <><span className="w-3 h-3 border-2 border-amber-600 border-t-transparent rounded-full animate-spin"></span> Uploading...</> : <><FiUpload /> Upload Logo</>}
            </button>
            {logoUrl && (
              <button onClick={() => setLogoUrl('')} className="ml-2 text-red-500 hover:text-red-600 text-sm">Remove</button>
            )}
            <p className="text-xs text-stone-400 mt-2">PNG, JPG • Max 5MB</p>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="card">
        <h2 className="section-title">🖼️ Hero / Banner Image</h2>
        <p className="section-desc">The main banner image shown at the top of your website</p>
        <div className="space-y-4">
          {heroImage ? (
            <div className="relative rounded-2xl overflow-hidden">
              <img src={heroImage} alt="Hero" className="w-full h-48 object-cover" />
              <button onClick={() => setHeroImage('')}
                className="absolute top-3 right-3 bg-red-500 text-white p-1.5 rounded-lg hover:bg-red-600 transition-colors">
                <FiTrash2 size={14} />
              </button>
            </div>
          ) : (
            <div onClick={() => heroRef.current.click()}
              className="border-2 border-dashed border-stone-200 rounded-2xl h-40 flex flex-col items-center justify-center cursor-pointer upload-zone">
              {uploading.hero ? (
                <><span className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></span>
                  <p className="text-stone-500 text-sm mt-2">Uploading...</p></>
              ) : (
                <><FiUpload className="text-stone-400 text-2xl mb-2" />
                  <p className="text-stone-500 text-sm">Click to upload hero image</p>
                  <p className="text-stone-400 text-xs">Recommended: 1200×400px</p></>
              )}
            </div>
          )}
          <input type="file" ref={heroRef} className="hidden" accept="image/*" onChange={handleHeroUpload} />
          {!heroImage && (
            <div>
              <label className="label text-xs">Or paste an image URL</label>
              <input type="url" value={heroImage} onChange={e => setHeroImage(e.target.value)}
                placeholder="https://example.com/your-cafe.jpg" className="input-field text-sm" />
            </div>
          )}
        </div>
      </div>

      {/* Shop Images Gallery */}
      <div className="card">
        <h2 className="section-title">📸 Shop & Food Photos</h2>
        <p className="section-desc">Add up to 8 photos — interior, exterior, food dishes</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
          {shopImages.map((url, i) => (
            <div key={i} className="relative group rounded-xl overflow-hidden aspect-square">
              <img src={url} alt={`Shop ${i+1}`} className="w-full h-full object-cover" />
              <button onClick={() => removeShopImage(i)}
                className="absolute top-1.5 right-1.5 bg-red-500 text-white p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <FiTrash2 size={12} />
              </button>
            </div>
          ))}
          {shopImages.length < 8 && (
            <div onClick={() => shopRef.current.click()}
              className="border-2 border-dashed border-stone-200 rounded-xl aspect-square flex flex-col items-center justify-center cursor-pointer upload-zone">
              {uploading.shop ? (
                <span className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <><FiUpload className="text-stone-400 text-xl mb-1" />
                  <p className="text-stone-400 text-xs">Add Photo</p></>
              )}
            </div>
          )}
        </div>
        <input type="file" ref={shopRef} className="hidden" accept="image/*"
          multiple onChange={handleShopImagesUpload} />
        <p className="text-xs text-stone-400">{shopImages.length}/8 photos added</p>
      </div>

      <div className="flex justify-end">
        <button onClick={handleSave} disabled={saving} className="btn-primary px-8">
          {saving ? <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span> Saving...</>
            : <><FiSave /> Save Photos</>}
        </button>
      </div>
    </div>
  );
}
