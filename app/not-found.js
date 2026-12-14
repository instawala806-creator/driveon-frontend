import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-dvh grid place-items-center bg-cream px-6">
      <div className="text-center max-w-md">
        <p className="text-[120px] leading-none font-extrabold text-accent">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-ink">
          This road leads nowhere
        </h1>
        <p className="mt-3 text-muted">
          The page you are looking for has either moved or never existed. Let us
          get you back to the fleet.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-pill bg-ink px-6 font-semibold text-white transition hover:bg-ink-soft"
          >
            Back to home
          </Link>
          <Link
            href="/cars"
            className="inline-flex h-12 items-center rounded-pill border border-line bg-surface px-6 font-semibold text-ink transition hover:border-ink"
          >
            Browse cars
          </Link>
        </div>
      </div>
    </main>
  );
}
