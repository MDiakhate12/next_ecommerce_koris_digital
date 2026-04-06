import Link from 'next/link';
import Tag from '@/components/ui/Tag';

export default function Empathy() {
  return (
    <section className="section empathy">
      <div className="container">
        <Tag>Je vous comprends</Tag>
        <h2 className="empathy__title">
          Vous avez une activité.<br />
          Il vous manque juste la vitrine.
        </h2>
        <p className="empathy__body">
<<<<<<< Updated upstream
          Vous êtes freelance, artisan, créateur ou e-commerçant en démarrage.
          Vous savez exactement ce que vous vendez — mais vos ventes dépendent encore
          des réseaux sociaux, du bouche-à-oreille, ou du temps que vous n&apos;avez pas.
=======
          La réalité quand on est freelance, artisan, petit producteur, créateur de contenu en début d&apos;activité ou avec peu de budget :
>>>>>>> Stashed changes
        </p>
        <ul className="pain-list">
          <li><span className="icon"><i className="ph ph-prohibit"></i></span> Les agences demandent 2 000€, 3 000€ ou plus — hors budget.</li>
          <li><span className="icon"><i className="ph ph-timer"></i></span> Créer votre site vous-même prendrait des semaines sans garantie de résultat.</li>
          <li><span className="icon"><i className="ph ph-trend-down"></i></span> Chaque jour sans boutique, c&apos;est des ventes perdues à vos concurrents.</li>
          <li><span className="icon"><i className="ph ph-question"></i></span> Vous ne savez pas par où commencer : hébergement, paiements, SEO…</li>
        </ul>
        <p className="empathy__bridge">
          J&apos;ai moi-même vécu cette situation. C&apos;est exactement pourquoi j&apos;ai créé
          <em>cette offre</em> : vous permettre de passer ce cap rapidement,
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
