import Link from "next/link";

export function Header() {
  return (
    <header className="header wrap">
      <Link href="/" className="brand">VignalDevIT</Link>
      <nav aria-label="Navigation principale">
        <Link href="/#services">Services</Link>
        <Link href="/#projets">Réalisations</Link>
        <Link href="/#tarifs">Tarifs</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
