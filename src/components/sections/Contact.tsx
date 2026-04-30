import { Section } from "@/components/sections/Section";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact me"
      title="Let’s build something"
      description="Email or phone—both work. I respond quickly."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[var(--shadow)]">
          <p className="text-xs uppercase tracking-[0.22em] text-white/50">
            EmailId
          </p>
          <a
            href="mailto:akshayaa1126@gmail.com"
            className="mt-3 block text-sm font-medium text-white hover:text-[var(--brand)]"
          >
            akshayaa1126@gmail.com
          </a>
          <p className="mt-2 text-sm text-white/55">Preferred for details.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[var(--shadow)]">
          <p className="text-xs uppercase tracking-[0.22em] text-white/50">
            Contact number
          </p>
          <a
            href="tel:+919994561739"
            className="mt-3 block text-sm font-medium text-white hover:text-[var(--brand)]"
          >
            +91 9994561739
          </a>
          <p className="mt-2 text-sm text-white/55">Call or WhatsApp.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[var(--shadow)]">
          <p className="text-xs uppercase tracking-[0.22em] text-white/50">
            Links
          </p>
          <div className="mt-3 space-y-2">
            <a
              href="https://github.com/Akshayaa-code"
              target="_blank"
              rel="noreferrer"
              className="block text-sm font-medium text-white hover:text-[var(--brand)]"
            >
              GitHub: Akshayaa-code
            </a>
            <a
              href="https://www.linkedin.com/in/akshayaans"
              target="_blank"
              rel="noreferrer"
              className="block text-sm font-medium text-white hover:text-[var(--brand)]"
            >
              LinkedIn: akshayaans
            </a>
          </div>
          <p className="mt-2 text-sm text-white/55">Connect with me here.</p>
        </div>
      </div>
    </Section>
  );
}

