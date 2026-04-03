import Tag from '@/components/ui/Tag';

const days = [
  { day: 'J1', title: 'Cadrage & Préparation', items: ['Prise de contact et brief complet', 'Vérification de vos prérequis', 'Choix hébergement & nom de domaine', 'Validation branding (logo, couleurs, univers)'] },
  { day: 'J2', title: 'Paiements & Configuration', items: ['Intégration Stripe / PayPal', 'Configuration des infos de facturation', 'Mise en place des accès sécurisés'] },
  { day: 'J3', title: "Page d'accueil — Landing Page", items: ['Design optimisé pour convertir', 'Mise en valeur de votre offre', "Appels à l'action stratégiques"] },
  { day: 'J4', title: 'Produits & Commandes', items: ["Ajout de vos produits (jusqu'à 20)", "Configuration du tunnel d'achat", 'Paramétrage des commandes'] },
  { day: 'J5', title: 'Pages essentielles', items: ["Page \"À propos\" — votre histoire", 'Page "Contact" — accessible et rassurante'] },
  { day: 'J6', title: 'Tests & Ajustements', items: ['Test complet commandes, paiements, navigation', 'Cycle de modifications inclus', 'Vérifications UX et mobile'] },
  { day: 'J7', title: 'Livraison & Mise en ligne', items: ['Mise en ligne officielle', 'Transmission de tous vos accès', 'Formation rapide à la gestion de la boutique'] },
];

export default function Timeline() {
  return (
    <section className="section timeline-section">
      <div className="container">
        <Tag>Le déroulement</Tag>
        <h2 className="section__title">7 jours. Étape par étape.</h2>
        <p className="section__subtitle">Un processus clair, prévisible et rassurant — vous savez exactement où on en est chaque jour.</p>
        <div className="timeline">
          {days.map((d) => (
            <div className="timeline__item" key={d.day}>
              <div className="timeline__day">{d.day}</div>
              <div className="timeline__content">
                <h4>{d.title}</h4>
                <ul>
                  {d.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
