'use client';
import Link from 'next/link';
import Tag from '@/components/ui/Tag';
import { usePromotion } from '@/hooks/usePromotion';

export default function Bonus({ children }: { children: React.ReactNode }) {
  const promo = usePromotion();

  const nombrePlaces = promo?.nombrePlaces ?? 10;
  const placesRestantes = promo?.placesRestantes ?? 10;
  const bonusParrainage = promo?.bonusParrainage ?? 50;
  const placesPrises = nombrePlaces - placesRestantes;
  const fillPct = Math.round((placesPrises / nombrePlaces) * 100);

  return (
    <div className="bonus-card">
      <div className="bonus-card__icon"><i className="ph ph-handshake"></i></div>
      <div className="bonus-card__body">
        <h4>− {bonusParrainage}€ par parrainage validé</h4>
        {children}
      </div>
    </div>

  );
}
