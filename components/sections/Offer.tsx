import Link from 'next/link';
import Tag from '@/components/ui/Tag';

const features = [
  { icon: 'ph-shopping-cart-simple', title: 'Vente en ligne 24h/24', desc: 'Votre boutique travaille pendant que vous dormez' },
  { icon: 'ph-credit-card', title: 'Paiements sécurisés', desc: 'CB, Stripe, PayPal — tout configuré pour vous' },
  { icon: 'ph-package', title: 'Gestion automatique des commandes', desc: 'Notifications, confirmations, suivi client' },
  { icon: 'ph-chart-bar', title: 'Tableau de bord simple', desc: 'Suivez vos ventes, clients et stocks facilement' },
  { icon: 'ph-globe', title: 'Vente France & international', desc: 'Ouvrez votre boutique au monde entier dès le départ' },
  { icon: 'ph-lightning', title: 'Image professionnelle immédiate', desc: 'Design premium, rapide et optimisé conversion' },
  { icon: 'ph-magnifying-glass', title: 'Structure SEO optimisée', desc: 'Fondations solides pour être trouvé sur Google' },
  { icon: 'ph-graduation-cap', title: 'Formation à la gestion', desc: 'On vous remet les clés et on vous apprend à conduire' },
];

export default function Offer() {
  return (
    <section className="section offer" id="offre">
      <div className="container">
        <Tag>Ce que vous obtenez</Tag>
        <h2 className="section__title">Un e-commerce complet.<br />Livré en 7 jours.</h2>
        <p className="section__subtitle">Tout ce qu&apos;il vous faut pour commencer à vendre en ligne dès cette semaine.</p>
        <div className="offer__card">
          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-item" key={f.title}>
                <span className="feature-item__icon"><i className={`ph ${f.icon}`}></i></span>
                <div className="feature-item__text">
                  {f.title}
                  <small>{f.desc}</small>
                </div>
              </div>
            ))}
          </div>
          <div className="price-block">
            <div className="price-block__original">Prix réel : 990€</div>
            <div className="price-block__current"><sup>€</sup>500</div>
            <div className="price-block__badge">− 490€ · Offre Avril uniquement</div>
            <div className="price-block__installment">
              Ou paiement en <strong>2× 250€</strong> ou <strong>3× 167€</strong> sans frais
            </div>
          </div>
          <Link href="#formulaire" className="btn btn--primary" style={{ fontSize: '1.05rem', padding: '18px 36px' }}>
            Je veux ma boutique en 7 jours →
          </Link>
        </div>
      </div>
    </section>
  );
}
