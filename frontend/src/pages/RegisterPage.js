import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiAtSign, FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { authAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const val = e.target.name === 'username' 
      ? e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, '')
      : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.username || !form.password) {
      toast.error('Please fill all fields');
      return;
    }
    if (form.username.length < 3) {
      toast.error('Username must be at least 3 characters');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const res = await authAPI.register(form);
      login(res.data.token, res.data.user);
      toast.success('Account created! Welcome to CafeWeb Builder 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdf8f0] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="text-3xl">☕</span>
            <span className="font-display font-bold text-2xl text-stone-800">CafeWeb Builder</span>
          </Link>
          <p className="text-stone-500 mt-2">Create your free account</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8">
          <h1 className="font-display text-2xl font-bold text-stone-800 mb-6">Get Started Free</h1>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Your Name</label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-3.5 text-stone-400" />
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Ramesh Sharma" className="input-field pl-10" />
              </div>
            </div>
            <div>
              <label className="label">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-3.5 text-stone-400" />
                <input type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="you@example.com" className="input-field pl-10" />
              </div>
            </div>
            <div>
              <label className="label">Username <span className="text-stone-400 text-xs">(for your site URL)</span></label>
              <div className="relative">
                <FiAtSign className="absolute left-3.5 top-3.5 text-stone-400" />
                <input type="text" name="username" value={form.username} onChange={handleChange}
                  placeholder="rameshsharma" className="input-field pl-10" maxLength={30} />
              </div>
              {form.username && (
                <p className="text-xs text-amber-600 mt-1">
                  Your site: <strong>cafeweb.com/site/{form.username}</strong>
                </p>
              )}
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-3.5 text-stone-400" />
                <input type={showPassword ? 'text' : 'password'} name="password"
                  value={form.password} onChange={handleChange}
                  placeholder="Min. 6 characters" className="input-field pl-10 pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-stone-400 hover:text-stone-600">
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base mt-2">
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span> Creating account...</>
              ) : 'Create Free Account'}
            </button>
          </form>

          <p className="text-center text-stone-500 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-amber-600 font-medium hover:text-amber-700">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
