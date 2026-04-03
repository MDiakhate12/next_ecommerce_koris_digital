import Link from 'next/link';

interface ButtonProps {
  href: string;
  variant?: 'primary' | 'ghost';
  style?: React.CSSProperties;
  children: React.ReactNode;
}
export default function Button({ href, variant = 'primary', style, children }: ButtonProps) {
  return (
    <Link href={href} className={`btn btn--${variant}`} style={style}>
      {children}
    </Link>
  );
}
