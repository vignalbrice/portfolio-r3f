import { site } from "@/content";
import { ContactForm } from "./ContactForm";

export function Contact({ project }: { project?: string }) {
  return (
    <section id="contact" className="wrap">
      <div className="contact">
        <div>
          <h2>Une idée de projet ?<br /><span>Racontez-la-moi.</span></h2>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        </div>
        <ContactForm project={project} />
      </div>
    </section>
  );
}
