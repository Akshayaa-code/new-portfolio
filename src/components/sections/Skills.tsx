import { Section } from "@/components/sections/Section";

const skills: Array<{
  category: string;
  items: Array<{ name: string; level: number }>;
}> = [
  {
    category: "Backend",
    items: [
      { name: "Core Java", level: 82 },
      { name: "Spring Boot", level: 78 },
      { name: "REST APIs", level: 78 },
      { name: "MySQL / SQL", level: 75 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: 80 },
      { name: "HTML / CSS / Bootstrap", level: 84 },
      { name: "JavaScript", level: 78 },
    ],
  },
  {
    category: "Tools & Process",
    items: [
      { name: "Git / GitHub", level: 76 },
      { name: "Agile methodology", level: 66 },
      { name: "Networking basics", level: 60 },
    ],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="What I’m good at"
      description="Core strengths from my training, internships, and projects."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[var(--shadow)]"
          >
            <h3 className="text-sm font-medium text-white/85">
              {group.category}
            </h3>
            <div className="mt-4 space-y-4">
              {group.items.map((s) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/80">{s.name}</span>
                    <span className="text-white/45">{s.level}%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[var(--brand)]"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

