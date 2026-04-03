import Tag from '@/components/ui/Tag';

const conditions = [
  { icon: 'ph-paint-brush', title: 'Template premium personnalisé', desc: "Commencez par un design adapté et engageant." },
  { icon: 'ph-package', title: 'Maximum 20 produits', desc: 'Pour garantir la qualité et le délai de 7 jours.' },
  { icon: 'ph-note-pencil', title: 'Contenus fournis par vous', desc: 'Images et logo : vous préparez, on fait le reste.' },
  { icon: 'ph-arrows-clockwise', title: '1 cycle de modifications inclus', desc: 'On teste, on ajuste, on valide.' },
  { icon: 'ph-globe', title: 'Domaine & hébergement à votre charge', desc: 'On vous guide sur le meilleur choix.' },
  { icon: 'ph-lightning', title: 'Délai conditionné à votre réactivité', desc: '7 jours si vous êtes disponible et réactif.' },
];

export default function Conditions() {
  return (
    <section className="section conditions">
      <div className="container">
        <Tag>Transparence totale</Tag>
        <h2 className="section__title">Ce qu&apos;il faut savoir<br />avant de postuler.</h2>
        <p className="section__subtitle">Cette offre est rendue possible grâce à un cadre précis. Pas de surprise, pas de mauvaise découverte.</p>
        <div className="conditions__grid">
          {conditions.map((c) => (
            <div className="condition-item" key={c.title}>
              <span className="icon"><i className={`ph ${c.icon}`}></i></span>
              <p><strong>{c.title}</strong>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
