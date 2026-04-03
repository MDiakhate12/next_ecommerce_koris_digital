import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav__logo">Koris<span>.</span>Digital</div>
      <Link href="#formulaire" className="nav__cta">Postuler →</Link>
    </nav>
  );
}
