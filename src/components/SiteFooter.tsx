import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col gap-3 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        <p className="text-white/40">
          Built with Next.js, Tailwind, and a touch of gold.
        </p>
      </Container>
    </footer>
  );
}

