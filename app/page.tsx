const funnelSteps = [
  "Company overview",
  "Interview",
  "Final interview",
  "Hired",
  "Study",
  "Exam",
  "Licensed",
  "Training",
  "Coded",
  "Producing",
  "Training and recruiting",
];

const phaseOneFeatures = [
  "Homepage built for mobile-first conversion",
  "Opportunity information with expectations and next steps",
  "Clear disclosures for licensing and income expectations",
  "FAQ for common applicant objections",
  "Application form for interested candidates",
  "Thank-you page experience after submission",
  "Contact section for direct follow-up",
];

const faqs = [
  {
    question: "Do I need life insurance experience?",
    answer:
      "No. Phase 1 focuses on helping motivated applicants understand the opportunity, licensing path, and training process before they apply.",
  },
  {
    question: "What happens after I apply?",
    answer:
      "The current funnel moves from company overview to interview, final interview, hiring, study, exam, licensing, training, coding, production, and eventually training and recruiting others.",
  },
  {
    question: "Are future dashboard or automation tools available now?",
    answer:
      "Not yet. Applicant dashboards, analytics, recruiter accounts, referral tracking, and email or text automation are reserved for future phases after Phase 1 is live and tested.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="bg-[linear-gradient(135deg,#0f766e_0%,#102033_100%)] px-6 py-16 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center">
          <div className="flex-1">
            <p className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-amber-200">
              Phase 1 Recruiting Website
            </p>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Build a career helping families protect what matters most.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
              Learn the life insurance recruiting opportunity, see the path from first overview to production, and apply for a conversation with our team.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="rounded-full bg-amber-400 px-6 py-3 text-center font-bold text-slate-950 shadow-lg shadow-black/20 transition hover:bg-amber-300" href="#apply">
                Apply now
              </a>
              <a className="rounded-full border border-white/30 px-6 py-3 text-center font-bold text-white transition hover:bg-white/10" href="#opportunity">
                View opportunity
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 text-slate-950 shadow-2xl lg:w-[24rem]">
            <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Current funnel</p>
            <ol className="mt-4 space-y-3">
              {funnelSteps.map((step, index) => (
                <li className="flex items-center gap-3" key={step}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-black text-teal-800">
                    {index + 1}
                  </span>
                  <span className="font-semibold">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 sm:px-8 lg:px-12" id="opportunity">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Opportunity information</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950">A focused path from applicant to producing agent.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              This public recruiting website is designed to convert qualified visitors into applicants by explaining the business, clarifying the licensing journey, and setting expectations before the first interview.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {phaseOneFeatures.map((feature) => (
                <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200" key={feature}>
                  <p className="font-bold text-slate-950">{feature}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-3xl bg-teal-900 p-8 text-white shadow-sm">
            <p className="text-sm font-bold uppercase tracking-wide text-amber-200">Disclosures</p>
            <h2 className="mt-3 text-3xl font-black">Know the requirements.</h2>
            <p className="mt-4 leading-7 text-teal-50">
              Life insurance sales generally require state licensing, exam completion, carrier appointment, ongoing training, and compliance with applicable rules. Income is not guaranteed and depends on effort, licensing status, market conditions, and production.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-white px-6 py-14 sm:px-8 lg:px-12" id="faq">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-wide text-teal-700">FAQ</p>
          <h2 className="mt-3 text-3xl font-black text-slate-950">Questions applicants ask first.</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {faqs.map((faq) => (
              <article className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200" key={faq.question}>
                <h3 className="text-xl font-black text-slate-950">{faq.question}</h3>
                <p className="mt-3 leading-7 text-slate-700">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14 sm:px-8 lg:px-12" id="apply">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Application form</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950">Start with a simple conversation.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Submit your information and the recruiting team can follow up with the company overview and interview process. After submission, applicants should see a thank-you page in the completed Phase 1 flow.
            </p>
          </div>
          <form className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="font-bold text-slate-800">
                First name
                <input className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" name="firstName" placeholder="Jane" type="text" />
              </label>
              <label className="font-bold text-slate-800">
                Last name
                <input className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" name="lastName" placeholder="Smith" type="text" />
              </label>
              <label className="font-bold text-slate-800 sm:col-span-2">
                Email
                <input className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" name="email" placeholder="jane@example.com" type="email" />
              </label>
              <label className="font-bold text-slate-800 sm:col-span-2">
                Phone
                <input className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal" name="phone" placeholder="(555) 555-5555" type="tel" />
              </label>
            </div>
            <button className="mt-6 w-full rounded-full bg-teal-700 px-6 py-3 font-black text-white transition hover:bg-teal-800" type="button">
              Request interview information
            </button>
          </form>
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-14 text-white sm:px-8 lg:px-12" id="contact">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-amber-200">Contact</p>
            <h2 className="mt-3 text-3xl font-black">Ready to learn more?</h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              Contact the recruiting team to confirm fit, next steps, and licensing requirements in your state.
            </p>
          </div>
          <a className="rounded-full bg-white px-6 py-3 text-center font-black text-slate-950 transition hover:bg-slate-200" href="mailto:recruiting@example.com">
            recruiting@example.com
          </a>
        </div>
      </section>
    </main>
  );
}
