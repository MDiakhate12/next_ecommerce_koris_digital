import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="glow-purple"></div>
      <div className="container">
        <h2 className="final-cta__title">
          Plus un seul jour<br />
          <span style={{ background: 'linear-gradient(135deg, var(--accent2), #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            sans votre boutique.
          </span>
        </h2>
        <p className="final-cta__sub">
          Dans 7 jours, vous pouvez avoir une boutique professionnelle, opérationnelle, et prête à encaisser vos premières ventes.
        </p>
        <Link href="#formulaire" className="btn btn--primary" style={{ fontSize: '1.05rem', padding: '18px 36px' }}>
          Je veux démarrer cette semaine →
        </Link>
        <p style={{ marginTop: '20px', fontSize: '.82rem', color: 'var(--muted)' }}>
          Offre valable jusqu&apos;au 30 avril 2026 — ou jusqu&apos;aux 10 places atteintes.
        </p>
      </div>
    </section>
  );
}
