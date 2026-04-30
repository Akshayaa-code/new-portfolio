import { Section } from "@/components/sections/Section";

const features = [
  {
    title: "Premium UI",
    description: "Clean spacing, tasteful contrast, and details that feel expensive.",
  },
  {
    title: "Fast & responsive",
    description: "Optimized for mobile first, then polished for desktop.",
  },
  {
    title: "User-friendly",
    description: "Simple navigation and clear calls‑to‑action, no clutter.",
  },
  {
    title: "Maintainable",
    description: "Reusable components and a structure that’s easy to extend.",
  },
];

export function Features() {
  return (
    <Section
      id="features"
      eyebrow="My features"
      title="Built with care and clarity"
      description="A small set of principles that keep the experience simple, attractive, and reliable."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[var(--shadow)]"
          >
            <div className="mb-3 h-1 w-10 rounded-full bg-[var(--brand)]" />
            <h3 className="text-base font-medium text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/65">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

