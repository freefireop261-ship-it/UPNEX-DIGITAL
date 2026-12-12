import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JOURNEY } from "@/lib/config";

/** Previous / next links that keep the visitor inside the Intro → Co-Founder → Courses → Connect sequence. */
export default function JourneyNav({ current }: { current: (typeof JOURNEY)[number]["href"] }) {
  const i = JOURNEY.findIndex((j) => j.href === current);
  const prev = i > 0 ? JOURNEY[i - 1] : undefined;
  const next = i < JOURNEY.length - 1 ? JOURNEY[i + 1] : undefined;
  return (
    <nav aria-label="Page sequence" className="container-x mt-20 flex flex-wrap items-center justify-between gap-4">
      {prev ? (
        <Link href={prev.href} className="btn btn-ghost">
          <ArrowLeft size={16} /> {prev.label}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className="btn btn-primary">
          {next.label} <ArrowRight size={16} />
        </Link>
      )}
    </nav>
  );
}
