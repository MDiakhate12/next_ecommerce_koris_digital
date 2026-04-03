import Link from 'next/link';
import Tag from '@/components/ui/Tag';

const items = [
  'Vous avez une activité existante ou un lancement imminent',
  'Vous êtes disponible et réactif dans les 7 jours à venir',
  'Vos contenus sont prêts ou presque (textes, images, logo)',
  'Vous avez validé votre budget (500€ ou paiement fractionné)',
  'Vous avez une vision claire de vos produits à vendre',
  'Votre motivation à développer votre activité est réelle',
];

export default function Selection() {
  return (
    <section className="section selection">
      <div className="container">
        <Tag>Profils recherchés</Tag>
        <h2 className="section__title">Cette offre est pour vous<br />si vous cochez ces cases.</h2>
        <p className="selection__intro">
          Pour livrer un résultat de qualité en 7 jours, je sélectionne des profils sérieux.
          Pas de filtre arbitraire — juste les conditions d&apos;un projet réussi.
        </p>
        <ul className="checklist">
          {items.map((item) => (
            <li key={item}>
              <span className="check">✓</span>
              {item}
            </li>
          ))}
        </ul>
        <Link href="#formulaire" className="btn btn--primary" style={{ fontSize: '1rem', padding: '16px 32px' }}>
          Postuler maintenant →
        </Link>
      </div>
    </section>
  );
}
