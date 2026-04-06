import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="nav">
      <Link href="/"><div className="nav__logo">Koris Digital</div></Link>
      <Link href="#formulaire" className="nav__cta">Postuler →</Link>
    </nav>
  );
}
