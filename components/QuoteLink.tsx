"use client";

export const QUOTE_EVENT = "choisir-projet";

/** Mène au formulaire en présélectionnant la formule. */
export function QuoteLink({ project, className }: { project: string; className: string }) {
  return (
    <a
      href="#contact"
      className={className}
      aria-label={`Demander un devis : ${project}`}
      onClick={() => window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: project }))}
    >
      Demander un devis
    </a>
  );
}
