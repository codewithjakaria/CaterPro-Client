import HealthStatus from "@/components/health-status";

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center gap-3">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
              <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="20" cy="20" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M5 11v8m-2-8v6c0 3 4 3 4 0v-6m-2 9v9M35 11v18m0-18c-4 4-4 9 0 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-2xl font-bold tracking-tight">CaterPro</span>
        </header>
        <section className="welcome-panel mt-20 rounded-3xl px-7 py-14 sm:mt-28 sm:px-14 sm:py-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-800">
            Welcome to CaterPro
          </p>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
            Catering for your next event
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
            Discover catering packages and plan your event in one place.
          </p>
        </section>
        <HealthStatus />
      </div>
    </main>
  );
}
