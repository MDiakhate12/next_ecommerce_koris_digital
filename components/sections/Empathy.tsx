import Link from 'next/link';
import Tag from '@/components/ui/Tag';

export default function Empathy() {
  return (
    <section className="section empathy">
      <div className="container">
        <Tag>Une offre adaptée à tous les budgets</Tag>
        <h2 className="empathy__title">
          Vous avez une activité.<br />
          Il vous manque juste la vitrine.
        </h2>
        <p className="empathy__body">
          La réalité quand on est freelance, artisan, petit producteur, créateur de contenu en début d&apos;activité ou avec peu de budget :
        </p>
        <ul className="pain-list">
          <li><span className="icon feature-item__icon"><i className="ph ph-prohibit"></i></span> Les agences demandent 2 000€, 3 000€ ou plus (hors budget).</li>
          <li><span className="icon feature-item__icon"><i className="ph ph-timer"></i></span> Créer votre site vous-même prendrait des semaines sans garantie de résultat.</li>
          <li><span className="icon feature-item__icon"><i className="ph ph-trend-down"></i></span> Chaque jour sans boutique, c&apos;est des ventes perdues à vos concurrents.</li>
          <li><span className="icon feature-item__icon"><i className="ph ph-question"></i></span> Vous ne savez pas par où commencer : hébergement, facturation, SEO…</li>
        </ul>
        <p className="empathy__bridge">
          C&apos;est exactement pourquoi nous avons créé
          &nbsp;<em>cette offre</em>&nbsp;: avoir votre boutique en ligne,
          sans vous ruiner, et avec un résultat professionnel dès la première semaine.
        </p>
        <div style={{ marginTop: '36px' }}>
          <Link href="#formulaire" className="btn btn--primary" style={{ fontSize: '1rem', padding: '16px 32px' }}>
            Je saisis cette opportunité →
          </Link>
        </div>
      </div>
    </section>
  );
}
