import { Section } from "@/components/sections/Section";
import { ButtonLink } from "@/components/ui/Button";

const projects = [
  {
    name: "Portfolio Website (CRUD + Lux UI)",
    summary:
      "A luxury-styled portfolio with sections, contact messaging, and Supabase integration.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "Postgres"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    name: "REST API Practice (Spring Boot)",
    summary:
      "Trained in designing scalable REST APIs with clean endpoints and SQL data access.",
    tech: ["Java", "Spring Boot", "REST", "MySQL"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    name: "Responsive Web Pages",
    summary:
      "Built responsive UI pages using HTML, CSS, Bootstrap, and JavaScript during internship.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    liveUrl: "#",
    repoUrl: "#",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="A few projects that show design quality, clean code, and practical results."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.name}
            className="group rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[var(--shadow)] transition hover:bg-white/7"
          >
            <h3 className="text-base font-medium text-white">{p.name}</h3>
            <p className="mt-2 text-sm leading-6 text-white/65">{p.summary}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-5 flex gap-2">
              <ButtonLink href={p.liveUrl} variant="secondary" size="sm">
                Live
              </ButtonLink>
              <ButtonLink href={p.repoUrl} variant="ghost" size="sm">
                Code
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

