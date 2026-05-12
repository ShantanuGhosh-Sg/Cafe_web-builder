import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { businessAPI } from '../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../components/dashboard/Navbar';
import BusinessInfoTab from '../components/dashboard/BusinessInfoTab';
import MenuTab from '../components/dashboard/MenuTab';
import MediaTab from '../components/dashboard/MediaTab';
import ContactTab from '../components/dashboard/ContactTab';
import PublishTab from '../components/dashboard/PublishTab';
import {
  FiInfo, FiList, FiImage, FiMapPin, FiGlobe, FiLoader
} from 'react-icons/fi';

const tabs = [
  { id: 'info', label: 'Business Info', icon: <FiInfo /> },
  { id: 'menu', label: 'Menu', icon: <FiList /> },
  { id: 'media', label: 'Photos', icon: <FiImage /> },
  { id: 'contact', label: 'Contact', icon: <FiMapPin /> },
  { id: 'publish', label: 'Publish Site', icon: <FiGlobe /> },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('info');
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBusiness();
  }, []);

  const loadBusiness = async () => {
    try {
      const res = await businessAPI.get();
      setBusiness(res.data.business);
    } catch (err) {
      toast.error('Failed to load business data');
    } finally {
      setLoading(false);
    }
  };

  const updateBusiness = (updatedData) => {
    setBusiness(prev => ({ ...prev, ...updatedData }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf8f0] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <FiLoader className="text-amber-500 text-3xl animate-spin" />
          <p className="text-stone-500 text-sm">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf8f0]">
      <Navbar business={business} onPublishToggle={updateBusiness} />

      {/* Welcome banner */}
      <div className="max-w-6xl mx-auto px-4 pt-8 pb-4">
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl px-6 py-5 text-white flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold">Hello, {user?.name?.split(' ')[0]}! 👋</h2>
            <p className="text-amber-100 text-sm mt-0.5">
              {business?.isPublished 
                ? `Your site is live at /site/${user?.username}` 
                : 'Complete your profile and publish your website'}
            </p>
          </div>
          <div className="text-4xl hidden sm:block">☕</div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="max-w-6xl mx-auto px-4 mb-6">
        <div className="flex gap-1 bg-white rounded-2xl p-1.5 border border-stone-100 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 flex-1 justify-center
                ${activeTab === tab.id
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-800 hover:bg-stone-50'
                }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        {activeTab === 'info' && (
          <BusinessInfoTab business={business} onUpdate={updateBusiness} />
        )}
        {activeTab === 'menu' && (
          <MenuTab business={business} onUpdate={updateBusiness} />
        )}
        {activeTab === 'media' && (
          <MediaTab business={business} onUpdate={updateBusiness} />
        )}
        {activeTab === 'contact' && (
          <ContactTab business={business} onUpdate={updateBusiness} />
        )}
        {activeTab === 'publish' && (
          <PublishTab business={business} onUpdate={updateBusiness} username={user?.username} />
        )}
      </div>
    </div>
  );
}
