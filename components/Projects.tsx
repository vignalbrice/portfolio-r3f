import Image from "next/image";
import type { Project } from "@/content";

export function Projects({ items }: { items: Project[] }) {
  return (
    <div className="projects">
      {items.map((p) => (
        <article key={p.name}>
          <div className="shot" style={{ background: p.bg, color: p.fg }}>
            {p.image ? (
              <Image src={p.image} alt={`${p.name} : ${p.text.charAt(0).toLowerCase()}${p.text.slice(1)}`} fill sizes="(max-width: 700px) 100vw, 580px" />
            ) : (
              <span aria-hidden="true">{p.name}</span>
            )}
          </div>
          <h3>{p.url ? <a href={p.url} target="_blank" rel="noopener">{p.name}</a> : p.name}</h3>
          <p>{p.text}</p>
        </article>
      ))}
    </div>
  );
}
