import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#07111f] px-5 py-16 text-white sm:px-8 lg:px-10">
      <section className="mx-auto max-w-3xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/30 sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">Application received</p>
        <h1 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-5xl">Thank you for applying.</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Selected applicants will be contacted with the next step in the Phase 1 recruiting funnel: the company overview, followed by interview consideration.
        </p>
        <div className="mt-8 border-l-2 border-emerald-300/70 pl-4 text-sm font-semibold leading-6 text-slate-300">
          Independent contractor opportunity. Commission-based compensation. Life insurance licensing required. Earnings are not guaranteed.
        </div>
        <Link className="mt-9 inline-flex bg-emerald-300 px-6 py-3 text-sm font-black uppercase tracking-[0.16em] text-slate-950 transition hover:bg-emerald-200" href="/">
          Back to homepage
        </Link>
      </section>
    </main>
  );
}
