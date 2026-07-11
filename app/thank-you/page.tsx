import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 text-slate-950 shadow-2xl">
        <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Thank you</p>
        <h1 className="mt-3 text-4xl font-black">Your application interest has been received.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The next step in the Phase 1 recruiting funnel is a company overview followed by an interview for aligned applicants.
        </p>
        <Link className="mt-8 inline-flex rounded-full bg-teal-700 px-6 py-3 font-black text-white transition hover:bg-teal-800" href="/">
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
