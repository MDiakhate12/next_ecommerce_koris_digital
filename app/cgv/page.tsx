import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CountdownBar from '@/components/layout/CountdownBar';

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente — Koris Digital',
  description: 'Conditions générales de vente pour la prestation de création de boutique e-commerce en 7 jours par Koris Digital.',
};

export default function CGV() {
  return (
    <>
      <CountdownBar />
      <Navbar />
      <main>
        <section className="section">
          <div className="container">
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>Conditions Générales de Vente</h1>
            <p className="form-section__sub" style={{ marginBottom: '2rem' }}>
              Dernière mise à jour : juillet 2025
            </p>

            <div className="legal-content">
              <h2>Article 1 — Objet</h2>
              <p>
                Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre Koris Digital (entreprise individuelle exploitée par Ndeye Maty Diaw, SIRET 98906005800017, ci-après « le Prestataire ») et tout client ayant souscrit à la prestation de création de boutique e-commerce (ci-après « le Client »).
              </p>

              <h2>Article 2 — Prestation</h2>
              <p>
                Le Prestataire propose la création et la mise en ligne d&apos;une boutique e-commerce fonctionnelle dans un délai de 7 jours ouvrés à compter de la validation du profil du Client et de la réception de l&apos;ensemble des éléments nécessaires (contenus, visuels, informations produits).
              </p>

              <h2>Article 3 — Tarifs</h2>
              <p>La prestation est proposée aux tarifs suivants, toutes taxes comprises (TVA non applicable — art. 293 B du CGI) :</p>
              <ul>
                <li>500 € en une seule fois</li>
                <li>2 × 250 € sans frais</li>
                <li>3 × 167 € sans frais</li>
              </ul>
              <p>Les tarifs sont susceptibles d&apos;évoluer. Le tarif applicable est celui en vigueur au moment de la validation de la candidature.</p>

              <h2>Article 4 — Modalités de paiement</h2>
              <p>
                Le paiement s&apos;effectue par virement bancaire ou via le lien de paiement sécurisé communiqué après acceptation de la candidature. Aucune prestation ne commence avant réception du premier paiement.
              </p>

              <h2>Article 5 — Délai de livraison</h2>
              <p>
                Le délai de 7 jours ouvrés commence à courir à la date de réception du paiement et de l&apos;ensemble des éléments fournis par le Client. Tout retard dans la transmission des éléments entraîne un report du délai de livraison à due concurrence.
              </p>

              <h2>Article 6 — Droit de rétractation</h2>
              <p>
                Conformément à l&apos;article L221-28 du Code de la consommation, le droit de rétractation de 14 jours ne s&apos;applique pas aux prestations de services pleinement exécutées avant la fin du délai de rétractation, dès lors que le Client a expressément renoncé à son droit de rétractation. Le Client en est informé lors de la confirmation de commande.
              </p>
              <p>
                En dehors de ce cas, le Client dispose d&apos;un délai de 14 jours à compter de la confirmation de commande pour exercer son droit de rétractation, par email à <a href="mailto:contact@korisdigital.com">contact@korisdigital.com</a>.
              </p>

              <h2>Article 7 — Obligations du Client</h2>
              <p>Le Client s&apos;engage à :</p>
              <ul>
                <li>Fournir l&apos;ensemble des éléments nécessaires (textes, visuels, informations produits) dans les délais convenus</li>
                <li>Être disponible pour les échanges nécessaires à la bonne réalisation de la prestation</li>
                <li>S&apos;assurer que les contenus fournis ne violent aucun droit de propriété intellectuelle d&apos;un tiers</li>
              </ul>

              <h2>Article 8 — Responsabilité</h2>
              <p>
                Koris Digital s&apos;engage à mettre en œuvre tous les moyens nécessaires à la bonne réalisation de la prestation. Koris Digital ne peut être tenu responsable des résultats commerciaux obtenus par le Client après livraison de la boutique, ni des dommages indirects résultant de l&apos;utilisation du site livré.
              </p>

              <h2>Article 9 — Propriété intellectuelle</h2>
              <p>
                À compter du règlement intégral de la prestation, le Client acquiert les droits d&apos;usage sur les éléments créés spécifiquement pour son projet. Les outils, méthodes et composants génériques développés par Koris Digital restent la propriété exclusive du Prestataire.
              </p>

              <h2>Article 10 — Loi applicable et juridiction</h2>
              <p>
                Les présentes CGV sont soumises au droit français. En cas de litige, les parties s&apos;engagent à rechercher une solution amiable. À défaut, le litige sera porté devant les tribunaux compétents du ressort de Lyon.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
