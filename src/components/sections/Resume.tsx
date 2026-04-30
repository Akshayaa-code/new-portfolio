import { Section } from "@/components/sections/Section";
import { ButtonLink } from "@/components/ui/Button";

export function Resume() {
  return (
    <Section
      id="resume"
      eyebrow="My resume"
      title="Resume highlights"
      description="A quick overview. You can also download the full PDF."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[var(--shadow)] lg:col-span-2">
          <h3 className="text-sm font-medium text-white/85">Profile summary</h3>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Motivated Java Full Stack Developer with strong foundations in Java,
            Spring Boot, React, and SQL. Trained in building scalable REST APIs
            and responsive UI components, with hands-on experience through
            academic and personal projects using full‑stack workflows.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                Education
              </p>
              <p className="mt-3 text-sm font-medium text-white">
                B.E (CSE), 2022–2026
              </p>
              <p className="mt-1 text-sm text-white/65">
                Nadar Saraswathi College of Engineering and Technology, Tamil
                Nadu
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                Languages
              </p>
              <p className="mt-3 text-sm text-white/75">Tamil · English · Hindi</p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">
              Internships
            </p>
            <ul className="mt-3 space-y-3 text-sm text-white/70">
              <li>
                <span className="font-medium text-white/85">
                  Maegham Infotech Pvt Ltd
                </span>
                : Java programming and Oracle database management (real-time
                tasks).
              </li>
              <li>
                <span className="font-medium text-white/85">Radix Ventures</span>
                : Built responsive web pages with HTML, CSS, Bootstrap,
                JavaScript, and PHP.
              </li>
            </ul>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">
              Certifications
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>Cisco Network Basics (Cisco Systems) · 2024</li>
              <li>Intel Artificial Intelligence Program (Intel) · 2025</li>
              <li>IBM Generative AI in Action (IBM) · 2025</li>
              <li>Python Essentials (Cisco Systems) · 2025</li>
            </ul>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <p className="text-sm font-medium text-white/85">View resume</p>
              <ButtonLink href="/resume.pdf" variant="secondary" size="sm">
                Open in new tab
              </ButtonLink>
            </div>
            <iframe
              title="Resume PDF"
              src="/resume.pdf"
              className="h-[520px] w-full"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[var(--shadow)]">
          <p className="text-sm font-medium text-white">Resume (PDF)</p>
          <p className="mt-1 text-sm text-white/60">
            Download the full resume PDF.
          </p>
          <div className="mt-5">
            <ButtonLink href="/resume.pdf" variant="primary">
              Download
            </ButtonLink>
          </div>
          <p className="mt-4 text-xs text-white/45">
            Current file: “Akshayaa RESUME.pdf”
          </p>
        </div>
      </div>
    </Section>
  );
}

