'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Popup() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('popupDismissed')) return;
    const t = setTimeout(() => setActive(true), 6000);
    return () => clearTimeout(t);
  }, []);

  function close() {
    setActive(false);
    localStorage.setItem('popupDismissed', '1');
  }

  return (
    <div
      className={`popup-overlay${active ? ' active' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="popupTitle"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="popup-card">
        <button className="popup__close" onClick={close} aria-label="Fermer">
          <i className="ph ph-x"></i>
        </button>
        <span className="popup__icon"><i className="ph ph-gift"></i></span>
        <div className="popup__badge">Offre exclusive</div>
        <h2 className="popup__title" id="popupTitle">
          Parrainez un ami<br />= <span style={{ color: 'var(--gold)' }}>− 50€</span> pour vous
        </h2>
        <p className="popup__desc">
          Vous connaissez un entrepreneur qui a besoin d&apos;un site ?<br />
          <strong>Partagez l&apos;offre.</strong> Si votre filleul est accepté et passe commande, vous récupérez <strong>50€</strong> déduits de votre facture — ou remboursés.
        </p>
        <Link href="#formulaire" className="btn btn--primary" onClick={close} style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '16px' }}>
          Je m&apos;inscris et je parraine →
        </Link>
      </div>
    </div>
  );
}
