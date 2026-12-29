import Link from "next/link";
import { Container } from "@/components/ui";

export default function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <main className="min-h-[65vh] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-deep">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-medium leading-tight tracking-[-0.02em] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg">{description}</p>
          <p className="mt-7 text-sm text-ink-muted">This page is being prepared.</p>
          <Link href="/" className="ui-button ui-button--secondary mt-5">Back to home</Link>
        </div>
      </Container>
    </main>
  );
}
