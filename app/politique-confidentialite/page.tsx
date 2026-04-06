import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CountdownBar from '@/components/layout/CountdownBar';

export const metadata: Metadata = {
  title: 'Politique de confidentialité — Koris Digital',
  description: 'Politique de confidentialité et protection des données personnelles de Koris Digital.',
};

export default function PolitiqueConfidentialite() {
  return (
    <>
      <CountdownBar />
      <Navbar />
      <main>
        <section className="section">
          <div className="container">
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>Politique de confidentialité</h1>
            <p className="form-section__sub" style={{ marginBottom: '2rem' }}>
              Dernière mise à jour : juillet 2025
            </p>

            <div className="legal-content">
              <h2>Responsable du traitement</h2>
              <p>
                Koris Digital — Ndeye Maty Diaw<br />
                18 avenue du Plateau, 69009 Lyon, France<br />
                contact@korisdigital.com
              </p>

              <h2>Données collectées</h2>
              <p>Dans le cadre de l&apos;utilisation de ce site, les données suivantes peuvent être collectées :</p>
              <ul>
                <li>Nom et prénom</li>
                <li>Adresse email</li>
                <li>Numéro de téléphone</li>
                <li>Secteur d&apos;activité / nom de l&apos;entreprise</li>
                <li>Données de navigation (cookies, adresse IP)</li>
              </ul>

              <h2>Finalités du traitement</h2>
              <p>Ces données sont utilisées pour :</p>
              <ul>
                <li>Gérer les candidatures et demandes de contact</li>
                <li>Assurer le suivi des projets en cours</li>
                <li>Envoyer des communications commerciales (avec votre accord)</li>
                <li>Améliorer le fonctionnement du site</li>
                <li>Prévenir la fraude et assurer la sécurité</li>
              </ul>

              <h2>Durée de conservation</h2>
              <p>
                Vos données sont conservées le temps nécessaire à la réalisation de la prestation, puis archivées conformément aux obligations légales en vigueur (3 ans pour les données de prospection commerciale, 10 ans pour les données comptables).
              </p>

              <h2>Cookies</h2>
              <p>
                Ce site peut déposer des cookies sur votre navigateur avec votre consentement. Les cookies de préférence sont conservés pendant treize (13) mois. Vous pouvez à tout moment désactiver les cookies depuis les paramètres de votre navigateur.
              </p>

              <h2>Vos droits</h2>
              <p>
                Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants sur vos données :
              </p>
              <ul>
                <li>Droit d&apos;accès</li>
                <li>Droit de rectification</li>
                <li>Droit à l&apos;effacement (« droit à l&apos;oubli »)</li>
                <li>Droit à la limitation du traitement</li>
                <li>Droit d&apos;opposition</li>
                <li>Droit à la portabilité</li>
              </ul>
              <p>
                Pour exercer ces droits, contactez-nous à <a href="mailto:contact@korisdigital.com">contact@korisdigital.com</a> en joignant une copie d&apos;un justificatif d&apos;identité. Vous disposez également du droit d&apos;introduire une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>).
              </p>

              <h2>Loi applicable</h2>
              <p>
                La présente politique est soumise au droit français. Tout litige sera porté devant les tribunaux compétents du ressort de Lyon.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
