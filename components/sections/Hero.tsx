'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePromotion } from '@/hooks/usePromotion';
import Bonus from '../ui/Bonus';

export default function Hero() {
  const barRef = useRef<HTMLDivElement>(null);
  const promo = usePromotion();

  const placesRestantes = promo?.placesRestantes ?? 7;
  const nombrePlaces   = promo?.nombrePlaces ?? 10;
  const placesPrises   = nombrePlaces - placesRestantes;
  const prixPromo      = promo?.prixPromo ?? 500;
  const prixOriginal   = promo?.prixOriginal ?? 990;
  const fillPct        = Math.round((placesPrises / nombrePlaces) * 100);

  useEffect(() => {
    const t = setTimeout(() => {
      if (barRef.current) barRef.current.style.width = `${fillPct}%`;
    }, 400);
    return () => clearTimeout(t);
  }, [fillPct]);

  const bonusParrainage = promo?.bonusParrainage ?? 50;

  return (
    <section className="hero">
      <div className="glow-purple"></div>
      <div className="container">
        <div className="hero__eyebrow">
          <span className="dot"></span>
          Offre Spéciale — Avril 2026
        </div>
        <h1 className="hero__title">
          Votre boutique en ligne<br />
          <span className="highlight">opérationnelle en 7 jours.</span>
        </h1>
        <p className="hero__sub">
          Un site e-commerce 100% fonctionnel pour <strong>{prixPromo}€</strong> au lieu de{' '}
          <s className="price-strike">{prixOriginal}€</s>.<br />
          Votre site en une semaine. Offre limitée à <strong>{nombrePlaces} entrepreneurs éligibles</strong>.
        </p>
        <div className="hero__ctas">
          <Link href="#formulaire" className="btn btn--primary">Je veux ma boutique →</Link>
          <Link href="#offre" className="btn btn--ghost">Voir l&apos;offre complète</Link>
        </div>
        <div className="spots-bar">
          <div className="spots-bar__header">
            <div className="spots-bar__label">
              <span className="fire"><i className="ph ph-fire"></i></span>
              Places disponibles ce mois-ci
            </div>
            <div className="spots-bar__count">{placesRestantes} / {nombrePlaces} restantes</div>
          </div>
          <div className="spots-progress">
            <div className="spots-progress__bar" ref={barRef}></div>
          </div>
          <p className="spots-bar__sub">
            {placesPrises} place{placesPrises > 1 ? 's' : ''} déjà {placesPrises > 1 ? 'prises' : 'prise'} · Offre non reconduite une fois complète
          </p>
        </div>
      </div>
      <div className="container" style={{ textAlign: 'center', marginTop: '30px' }}>
        <Bonus>
          <p>
            Partagez l&apos;offre et récupérez <strong>{bonusParrainage}€</strong> par parrainage validé.
          </p>
        </Bonus>
      </div>
    </section>
  );
}
