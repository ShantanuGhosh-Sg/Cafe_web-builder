import { useState, useEffect, useCallback } from 'react';
import { businessAPI } from '../utils/api';
import toast from 'react-hot-toast';

/**
 * useBusiness — fetches and manages the current user's business data.
 * Provides helpers to refresh and patch local state without a full reload.
 */
export const useBusiness = () => {
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBusiness = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await businessAPI.get();
      setBusiness(res.data.business);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load business data');
      toast.error('Could not load your business data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBusiness();
  }, [fetchBusiness]);

  /** Merge partial updates into local state (avoids refetch) */
  const patchBusiness = useCallback((updates) => {
    setBusiness((prev) => (prev ? { ...prev, ...updates } : updates));
  }, []);

  return { business, loading, error, refetch: fetchBusiness, patchBusiness };
};
