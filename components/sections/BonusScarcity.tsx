'use client';
import Link from 'next/link';
import Tag from '@/components/ui/Tag';
import type { VagueStats } from '@/lib/types';
import { usePromotion } from '@/hooks/usePromotion';

export default function BonusScarcity() {
  const promo = usePromotion();

  const nombrePlaces   = promo?.nombrePlaces ?? 10;
  const bonusParrainage = promo?.bonusParrainage ?? 50;
  const vagues: VagueStats[] = promo?.vagues ?? [
    { nom: 'Vague 1', label: 'Semaines 1 & 2', nombrePlaces: 5, placesRestantes: 5, inscriptions: 0, dateDebut: '', dateFin: '' },
    { nom: 'Vague 2', label: 'Semaines 3 & 4', nombrePlaces: 5, placesRestantes: 5, inscriptions: 0, dateDebut: '', dateFin: '' },
  ];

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
            <Tag style={{ borderColor: 'rgba(232,93,93,.3)', color: 'var(--red)', background: 'rgba(232,93,93,.06)' }}>Nombre de places limité</Tag>
            <h2 className="scarcity__title">{nombrePlaces} places disponibles.</h2>
            <p className="scarcity__desc">
              Les vagues se font par ordre d'arrivée.
            </p>
            <div className="waves">
              {vagues.map((vague) => {
                const fillPct = Math.round((vague.inscriptions / vague.nombrePlaces) * 100);
                const isRed = vague.inscriptions > 0;
                return (
                  <div className="wave" key={vague.nom}>
                    <div className="wave__label">{vague.nom}</div>
                    <div className="wave__title">{vague.label}</div>
                    <div className="wave__sub">
                      {vague.placesRestantes} / {vague.nombrePlaces} place{vague.nombrePlaces > 1 ? 's' : ''} restante{vague.nombrePlaces > 1 ? 's' : ''}
                    </div>
                    <div className="wave__progress">
                      <div
                        className="wave__bar"
                        style={{
                          width: `${fillPct}%`,
                          background: isRed ? 'var(--red)' : 'var(--accent)',
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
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
