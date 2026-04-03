import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer">
        <div className="footer__logo">Koris<span>.</span>Digital</div>
        <div className="footer__links">
          <Link href="#offre">L&apos;offre</Link>
          <Link href="#formulaire">Postuler</Link>
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/politique-confidentialite">Confidentialité</Link>
          <Link href="/cgv">CGV</Link>
        </div>
        <p className="footer__copy">&copy; 2026 Koris Digital · Tous droits réservés · contact@korisdigital.fr</p>
      </div>
    </footer>
  );
}
