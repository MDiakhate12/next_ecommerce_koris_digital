'use client';
import Link from 'next/link';
import Tag from '@/components/ui/Tag';
import { usePromotion } from '@/hooks/usePromotion';

export default function BonusScarcity() {
  const promo = usePromotion();

  const nombrePlaces    = promo?.nombrePlaces ?? 10;
  const placesRestantes = promo?.placesRestantes ?? 10;
  const bonusParrainage = promo?.bonusParrainage ?? 50;
  const placesPrises    = nombrePlaces - placesRestantes;
  const fillPct         = Math.round((placesPrises / nombrePlaces) * 100);

  return (
    <section className="section--tight section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <Tag>Bonus</Tag>
          <h2 className="section__title" style={{ marginBottom: '28px' }}>Un geste pour les solidaires.</h2>
          <div className="bonus-card">
            <div className="bonus-card__icon"><i className="ph ph-handshake"></i></div>
            <div className="bonus-card__body">
              <h4>− {bonusParrainage}€ par parrainage validé</h4>
              <p>
                Vous connaissez un entrepreneur qui correspond au profil ? Partagez l&apos;offre.
                Si votre filleul est accepté et passe commande, vous récupérez {bonusParrainage}€ directement déduits de votre facture (ou remboursés si déjà réglée).
              </p>
            </div>
          </div>
        </div>

        <div className="scarcity" id="places">
          <div className="scarcity__card">
            <Tag style={{ borderColor: 'rgba(232,93,93,.3)', color: 'var(--red)', background: 'rgba(232,93,93,.06)' }}>Places limitées</Tag>
            <h2 className="scarcity__title">{placesRestantes} place{placesRestantes > 1 ? 's' : ''} restante{placesRestantes > 1 ? 's' : ''}.</h2>
            <p className="scarcity__desc">
              Pour garantir la qualité de chaque livraison, je limite cette offre à {nombrePlaces} entrepreneurs par mois.
              Une fois les {nombrePlaces} places prises, l&apos;offre est fermée sans exception. Ce mois-ci seulement.
            </p>
            <div className="wave" style={{ marginBottom: '32px' }}>
              <div className="wave__sub" style={{ marginBottom: '10px' }}>
                {placesPrises} / {nombrePlaces} place{nombrePlaces > 1 ? 's' : ''} prise{placesPrises > 1 ? 's' : ''}
              </div>
              <div className="wave__progress">
                <div
                  className="wave__bar"
                  style={{
                    width: `${fillPct}%`,
                    background: placesPrises > 0 ? 'var(--red)' : 'var(--accent)',
                  }}
                ></div>
              </div>
            </div>
            <Link href="#formulaire" className="btn btn--primary" style={{ fontSize: '1rem', padding: '16px 32px', boxShadow: '0 0 30px rgba(232,93,93,.25)' }}>
              Sécuriser ma place →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
