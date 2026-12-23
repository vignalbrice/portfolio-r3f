"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { projectTypes, site } from "@/content";
import { QUOTE_EVENT } from "./QuoteLink";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({ project: initial = projectTypes[0] }: { project?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [project, setProject] = useState(initial);
  const result = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const choose = (e: Event) => {
      setProject((e as CustomEvent<string>).detail);
      setStatus((s) => (s === "sent" ? "idle" : s));
    };
    window.addEventListener(QUOTE_EVENT, choose);
    return () => window.removeEventListener(QUOTE_EVENT, choose);
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "error") result.current?.focus();
  }, [status]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch(site.formUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Demande de devis : ${project}` }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p ref={result} tabIndex={-1} className="form-done" role="status">
        Merci, votre demande est envoyée. Je vous réponds par e-mail avec un devis.
      </p>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="nom">Nom</label>
        <input id="nom" name="name" autoComplete="name" required maxLength={100} />
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="projet">Type de projet</label>
        <select id="projet" name="project" value={project} onChange={(e) => setProject(e.target.value)}>
          {projectTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Votre projet en quelques lignes</label>
        <textarea id="message" name="message" rows={4} required minLength={10} maxLength={5000} />
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="site">Ne pas remplir</label>
        <input id="site" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && (
        <p ref={result} tabIndex={-1} className="form-error" role="alert">
          L'envoi n'a pas fonctionné.{" "}
          {site.email
            ? <>Écrivez-moi directement à <a href={`mailto:${site.email}`}>{site.email}</a>.</>
            : "Réessayez dans quelques minutes."}
        </p>
      )}
      <button className="button accent" disabled={status === "sending"}>
        {status === "sending" ? "Envoi en cours" : "Envoyer ma demande"}
      </button>
      <p className="form-note">
        Vos données servent uniquement à vous répondre. <a href="/mentions-legales#confidentialite">En savoir plus</a>
      </p>
    </form>
  );
}
