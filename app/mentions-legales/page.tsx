import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CountdownBar from '@/components/layout/CountdownBar';

export const metadata: Metadata = {
  title: 'Mentions légales — Koris Digital',
  description: 'Mentions légales de Koris Digital, entreprise individuelle de création de boutiques e-commerce.',
};

export default function MentionsLegales() {
  return (
    <>
      <CountdownBar />
      <Navbar />
      <main>
        <section className="section">
          <div className="container">
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>Mentions légales</h1>
            <p className="form-section__sub" style={{ marginBottom: '2rem' }}>
              Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance en l&apos;économie numérique.
            </p>

            <div className="legal-content">
              <h2>Éditeur du site</h2>
              <p>
                <strong>Koris Digital</strong> — Entreprise individuelle<br />
                Exploitée par Ndeye Maty Diaw<br />
                18 avenue du Plateau, 69009 Lyon, France<br />
                SIRET : 98906005800017<br />
                Code APE : 62.02A<br />
                Immatriculée au RNE le 09/07/2025<br />
                Non assujettie à la TVA — article 293 B du CGI
              </p>

              <h2>Contact</h2>
              <p>
                Email : <a href="mailto:contact@korisdigital.com">contact@korisdigital.com</a><br />
                Téléphone : +33 6 95 41 12 92
              </p>

              <h2>Directeur de la publication</h2>
              <p>Ndeye Maty Diaw</p>

              <h2>Hébergement</h2>
              <p>
                Ce site est hébergé par :<br />
                <strong>Hostinger (UAB)</strong><br />
                Švitrigailos str. 34, Vilnius 03230, Lituanie<br />
                <a href="https://www.hostinger.fr" target="_blank" rel="noopener noreferrer">www.hostinger.fr</a>
              </p>

              <h2>Propriété intellectuelle</h2>
              <p>
                L&apos;ensemble des contenus présents sur ce site (textes, images, graphismes, logo, icônes) est la propriété exclusive de Koris Digital, sauf mention contraire. Toute reproduction, distribution ou utilisation sans autorisation écrite préalable est interdite.
              </p>

              <h2>Responsabilité</h2>
              <p>
                Koris Digital s&apos;efforce de maintenir les informations publiées sur ce site aussi précises et à jour que possible. La responsabilité de l&apos;éditeur ne peut toutefois être engagée en cas d&apos;interruption du site, d&apos;inexactitudes dans les informations publiées ou de dommages résultant d&apos;une intrusion frauduleuse.
              </p>

              <h2>Loi applicable</h2>
              <p>
                Le présent site est soumis au droit français. Tout litige relatif à son utilisation sera soumis aux tribunaux compétents du ressort du siège social de Koris Digital.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
