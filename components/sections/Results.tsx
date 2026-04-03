import Tag from '@/components/ui/Tag';

const results = [
  { icon: 'ph-money', title: 'Vendez sans être présent', desc: 'Votre boutique encaisse 24h/24 pendant que vous gérez le reste de votre vie.' },
  { icon: 'ph-trophy', title: 'Image pro dès le premier clic', desc: 'Un site soigné inspire confiance et convainc là où les réseaux sociaux montrent leurs limites.' },
  { icon: 'ph-device-mobile', title: 'Gérez tout depuis votre téléphone', desc: 'Interface intuitive pour voir vos commandes, vos clients et vos revenus en temps réel.' },
  { icon: 'ph-globe-hemisphere-west', title: 'Indépendant des algorithmes', desc: "Votre boutique vous appartient. Pas d'algorithme, pas de panne Instagram, pas de dépendance." },
  { icon: 'ph-trend-up', title: 'Crédible face aux concurrents', desc: 'Un site professionnel vous place au même niveau que les marques établies de votre secteur.' },
  { icon: 'ph-clock', title: 'Du temps retrouvé', desc: 'Fini les DM manuels pour prendre des commandes. Votre boutique automatise tout ça pour vous.' },
];

export default function Results() {
  return (
    <section className="section results">
      <div className="container">
        <Tag>Ce que ça change pour vous</Tag>
        <h2 className="section__title">Dès la semaine prochaine,<br />votre business change de dimension.</h2>
        <div className="results-grid">
          {results.map((r) => (
            <div className="result-card" key={r.title}>
              <div className="result-card__icon"><i className={`ph ${r.icon}`}></i></div>
              <div className="result-card__title">{r.title}</div>
              <p className="result-card__desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
