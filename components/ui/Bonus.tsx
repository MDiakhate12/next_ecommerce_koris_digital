'use client';
import { usePromotion } from '@/hooks/usePromotion';

export default function Bonus({ children }: { children: React.ReactNode }) {
  const promo = usePromotion();
  const bonusParrainage = promo?.bonusParrainage ?? 50;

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
