'use client';
import { useEffect, useState, useCallback } from 'react';
import type { PromotionActive } from '@/lib/types';

const POLL_INTERVAL = 60_000; // 60 secondes

export function usePromotion() {
  const [promo, setPromo] = useState<PromotionActive | null>(null);

  const fetchPromo = useCallback(() => {
    fetch('/api/promotions/active')
      .then((r) => r.json())
      .then((json) => { if (json.success) setPromo(json.data); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchPromo();

    // Polling toutes les 60 secondes
    const interval = setInterval(fetchPromo, POLL_INTERVAL);

    // Mise à jour immédiate après une inscription réussie
    window.addEventListener('inscription:success', fetchPromo);

    return () => {
      clearInterval(interval);
      window.removeEventListener('inscription:success', fetchPromo);
    };
  }, [fetchPromo]);

  return promo;
}
