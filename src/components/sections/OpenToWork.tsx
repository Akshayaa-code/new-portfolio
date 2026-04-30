import { Section } from "@/components/sections/Section";

export function OpenToWork() {
  return (
    <Section
      id="opentowork"
      eyebrow="Open to work"
      title="Available for opportunities"
      description="Freelance, part‑time, or full‑time roles. Remote or onsite."
    >
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[var(--shadow)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/80">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--brand)]" />
            Currently open to work
          </span>
          <span className="text-sm text-white/60">
            Interested? Use the message form below.
          </span>
        </div>
      </div>
    </Section>
  );
}

