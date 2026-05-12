import React, { useState } from 'react';
import { businessAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { FiGlobe, FiExternalLink, FiCheck, FiAlertCircle, FiCopy } from 'react-icons/fi';

const checklist = [
  { key: 'businessName', label: 'Business name added', check: (b) => !!b?.businessName },
  { key: 'description', label: 'Description written', check: (b) => !!b?.description },
  { key: 'menu', label: 'At least 1 menu item', check: (b) => (b?.menuItems?.length || 0) > 0 },
  { key: 'phone', label: 'Phone number added', check: (b) => !!b?.phone },
  { key: 'address', label: 'Address added', check: (b) => !!b?.address },
  { key: 'whatsapp', label: 'WhatsApp number added', check: (b) => !!b?.whatsapp },
];

export default function PublishTab({ business, onUpdate, username }) {
  const [toggling, setToggling] = useState(false);
  const siteUrl = `${window.location.origin}/site/${username}`;

  const completedCount = checklist.filter(item => item.check(business)).length;
  const isReady = completedCount >= 4;

  const handleToggle = async () => {
    setToggling(true);
    try {
      const res = await businessAPI.togglePublish();
      onUpdate({ isPublished: res.data.isPublished });
      toast.success(res.data.message);
    } catch (err) {
      toast.error('Failed to update publish status');
    } finally {
      setToggling(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(siteUrl);
    toast.success('Link copied!');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
      {/* Status card */}
      <div className={`card border-2 ${business?.isPublished ? 'border-green-200 bg-green-50' : 'border-stone-100'}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-stone-800">Your Website</h2>
            <p className="text-stone-500 text-sm mt-1">
              {business?.isPublished ? '🟢 Live \u2014 customers can visit your site' : '⭕ Draft \u2014 not visible to the public yet'}
            </p>
          </div>
          <div className={`px-3 py-1.5 rounded-xl text-sm font-semibold ${
            business?.isPublished ? 'bg-green-100 text-green-700' : 'bg-stone-100 text-stone-600'
          }`}>
            {business?.isPublished ? 'Published' : 'Draft'}
          </div>
        </div>

        {business?.isPublished && (
          <div className="flex items-center gap-2 bg-white rounded-xl p-3 border border-green-200 mb-4">
            <FiGlobe className="text-green-500 flex-shrink-0" />
            <span className="text-sm text-stone-600 flex-1 truncate">{siteUrl}</span>
            <button onClick={copyLink} className="text-stone-400 hover:text-stone-600 transition-colors">
              <FiCopy size={16} />
            </button>
            <a href={siteUrl} target="_blank" rel="noreferrer" className="text-amber-600 hover:text-amber-700">
              <FiExternalLink size={16} />
            </a>
          </div>
        )}

        <button
          onClick={handleToggle}
          disabled={toggling || (!business?.isPublished && !isReady)}
          className={`w-full py-3 rounded-xl font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2
            ${business?.isPublished
              ? 'bg-red-50 text-red-600 border-2 border-red-200 hover:bg-red-100'
              : isReady
                ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-md'
                : 'bg-stone-100 text-stone-400 cursor-not-allowed'
            }`}
        >
          {toggling ? (
            <><span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span> Updating...</>
          ) : business?.isPublished ? (
            'Unpublish Site'
          ) : (
            <><FiGlobe /> Publish My Website</>
          )}
        </button>

        {!isReady && !business?.isPublished && (
          <p className="text-center text-xs text-amber-600 mt-2 flex items-center justify-center gap-1">
            <FiAlertCircle size={12} /> Complete at least 4 checklist items to publish
          </p>
        )}
      </div>

      {/* Checklist */}
      <div className="card">
        <h2 className="section-title">✅ Setup Checklist</h2>
        <p className="section-desc">{completedCount}/{checklist.length} completed</p>
        
        <div className="w-full bg-stone-100 rounded-full h-2 mb-5">
          <div className="bg-amber-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(completedCount / checklist.length) * 100}%` }} />
        </div>

        <div className="space-y-3">
          {checklist.map(item => {
            const done = item.check(business);
            return (
              <div key={item.key} className={`flex items-center gap-3 p-3 rounded-xl transition-colors
                ${done ? 'bg-green-50' : 'bg-stone-50'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                  ${done ? 'bg-green-500' : 'bg-stone-200'}`}>
                  {done ? <FiCheck className="text-white" size={12} /> : <span className="text-stone-400 text-xs">○</span>}
                </div>
                <span className={`text-sm ${done ? 'text-green-700 line-through' : 'text-stone-600'}`}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Share options */}
      {business?.isPublished && (
        <div className="card">
          <h2 className="section-title">📲 Share Your Site</h2>
          <p className="section-desc">Let your customers know you&apos;re online!</p>
          <div className="space-y-3">
            <button onClick={copyLink}
              className="w-full flex items-center gap-3 p-4 border border-stone-200 rounded-xl hover:border-amber-300 hover:bg-amber-50 transition-colors">
              <FiCopy className="text-amber-600" />
              <div className="text-left">
                <p className="text-sm font-medium text-stone-700">Copy Link</p>
                <p className="text-xs text-stone-400 truncate">{siteUrl}</p>
              </div>
            </button>
            <a href={`https://wa.me/?text=Check out my shop website: ${siteUrl}`}
              target="_blank" rel="noreferrer"
              className="w-full flex items-center gap-3 p-4 border border-stone-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-colors">
              <span className="text-green-500 text-lg">📱</span>
              <div className="text-left">
                <p className="text-sm font-medium text-stone-700">Share on WhatsApp</p>
                <p className="text-xs text-stone-400">Tell your contacts</p>
              </div>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
