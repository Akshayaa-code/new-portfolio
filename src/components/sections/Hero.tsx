import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="top" className="noise py-14 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
            Open to work · Full Stack Developer
          </p>

          <h1 className="mt-6 font-[var(--font-display)] text-4xl tracking-tight text-white sm:text-5xl lg:text-6xl">
            N.S. Akshayaa
            <span className="block text-[var(--brand)]">Software Developer</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/65">
            Motivated Java Full Stack Developer with strong foundations in Java,
            Spring Boot, React, and SQL. I enjoy building scalable REST APIs and
            responsive UI components with clean, user‑friendly experiences.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#projects" variant="primary">
              View projects
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Contact me
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[var(--shadow)]">
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent" />
            <Image
              src="/akshayaa.png"
              alt="My photo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <p className="mt-4 text-center text-xs text-white/45">
            Photo loaded from `public/akshayaa.png`.
          </p>
        </div>
      </Container>
    </section>
  );
}

