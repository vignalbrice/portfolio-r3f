import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenu" className="wrap legal">
        <h1>Cette page n'existe pas</h1>
        <p>Elle a peut-être disparu avec l'ancien site.</p>
        <Link href="/" className="button accent">Revenir à l'accueil</Link>
      </main>
    </>
  );
}
