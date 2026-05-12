import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLogOut, FiExternalLink, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Navbar({ business }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-stone-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl">☕</span>
          <span className="font-display font-bold text-lg text-stone-800">CafeWeb</span>
        </Link>

        <div className="flex items-center gap-3">
          {business?.isPublished && (
            <a
              href={`/site/${user?.username}`} target="_blank" rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-amber-600 hover:text-amber-700 text-sm font-medium border border-amber-200 bg-amber-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <FiExternalLink size={14} /> View Site
            </a>
          )}

          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-2 bg-stone-100 hover:bg-stone-200 rounded-xl px-3 py-2 transition-colors"
            >
              <div className="w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center">
                <FiUser className="text-white" size={14} />
              </div>
              <span className="text-sm font-medium text-stone-700 hidden sm:block">
                {user?.name?.split(' ')[0]}
              </span>
            </button>

            {showMenu && (
              <div className="absolute right-0 top-12 bg-white border border-stone-100 rounded-2xl shadow-lg p-1.5 w-48 z-50">
                <div className="px-3 py-2 border-b border-stone-100 mb-1">
                  <p className="text-xs text-stone-500">Signed in as</p>
                  <p className="text-sm font-medium text-stone-700 truncate">{user?.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full text-left px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <FiLogOut size={14} /> Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
