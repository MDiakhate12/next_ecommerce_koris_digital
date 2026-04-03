'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (barRef.current) barRef.current.style.width = '30%';
    }, 400);
    return () => clearTimeout(t);
  }, []);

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
          Un site e-commerce 100% fonctionnel pour <strong>500€</strong> au lieu de <s className="price-strike">990€</s>.<br />
          Prêt à vendre dès la première semaine. Offre limitée à 10 entrepreneurs sérieux.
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
            <div className="spots-bar__count">7 / 10 restantes</div>
          </div>
          <div className="spots-progress">
            <div className="spots-progress__bar" ref={barRef}></div>
          </div>
          <p className="spots-bar__sub">3 places déjà prises · Offre non reconduite une fois complète</p>
        </div>
      </div>
    </section>
  );
}
