import Link from 'next/link';
import Tag from '@/components/ui/Tag';

export default function BonusScarcity() {
  return (
    <section className="section--tight section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <Tag>Bonus</Tag>
          <h2 className="section__title" style={{ marginBottom: '28px' }}>Un geste pour les solidaires.</h2>
          <div className="bonus-card">
            <div className="bonus-card__icon"><i className="ph ph-handshake"></i></div>
            <div className="bonus-card__body">
              <h4>− 50€ par parrainage validé</h4>
              <p>
                Vous connaissez un entrepreneur qui correspond au profil ? Partagez l&apos;offre.
                Si votre filleul est accepté et passe commande, vous récupérez 50€ directement déduits de votre facture (ou remboursés si déjà réglée).
              </p>
            </div>
          </div>
        </div>

        <div className="scarcity" id="places">
          <div className="scarcity__card">
            <Tag style={{ borderColor: 'rgba(232,93,93,.3)', color: 'var(--red)', background: 'rgba(232,93,93,.06)' }}>Rareté</Tag>
            <h2 className="scarcity__title">10 places. Ce mois-ci seulement.</h2>
            <p className="scarcity__desc">
<<<<<<< Updated upstream
              Pour garantir la qualité de chaque livraison, je limite cette offre à 10 entrepreneurs par mois.
              Une fois les 10 places prises, l&apos;offre est fermée sans exception.
=======
              Pour garantir la qualité de chaque livraison, l&apos;offre est limitée à {nombrePlaces} entrepreneurs par mois.
              Une fois les {nombrePlaces} places prises, l&apos;offre est fermée sans exception. Ce mois-ci seulement.
>>>>>>> Stashed changes
            </p>
            <div className="waves">
              <div className="wave">
                <div className="wave__label">Vague 1</div>
                <div className="wave__title">Semaines 1 &amp; 2</div>
                <div className="wave__sub">3 / 5 places restantes</div>
                <div className="wave__progress">
                  <div className="wave__bar" style={{ width: '40%', background: 'var(--red)' }}></div>
                </div>
              </div>
              <div className="wave">
                <div className="wave__label">Vague 2</div>
                <div className="wave__title">Semaines 3 &amp; 4</div>
                <div className="wave__sub">5 / 5 places disponibles</div>
                <div className="wave__progress">
                  <div className="wave__bar" style={{ width: '0%' }}></div>
                </div>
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
