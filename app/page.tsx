const journeyPreview = ["Apply", "Overview", "Interview", "Licensing", "Training", "Production"];

const trustItems = ["Structured Training", "Qualified Leads", "Remote Opportunity", "Leadership Development"];

const agentResponsibilities = [
  "Meet with prospective clients who requested information or agreed to a conversation.",
  "Explain life insurance and benefit options in clear, practical language.",
  "Identify household needs and help families compare suitable protection strategies.",
  "Complete applications accurately and follow carrier compliance requirements.",
  "Attend coaching, product training, and skill-development sessions.",
  "Build leadership skills over time by learning how to train and support others.",
];

const disclosures = [
  "Commission-based compensation",
  "No guaranteed salary or hourly wage",
  "Earnings vary by performance",
  "Life insurance licensing is required",
  "Unlicensed applicants may complete the licensing process if selected",
];

const processSteps = [
  "Company Overview",
  "Interview",
  "Final Interview",
  "Hired",
  "Study",
  "Exam",
  "Licensed",
  "Training",
  "Coded",
  "Producing",
  "Training and Recruiting",
];

const successTraits = [
  "Coachable",
  "Consistent",
  "Comfortable speaking with people",
  "Self-directed",
  "Willing to learn sales",
  "Able to handle performance-based compensation",
];

const notFitItems = [
  "People requiring guaranteed hourly pay",
  "People unwilling to obtain a license",
  "People unwilling to speak with clients",
  "People who cannot consistently attend training",
  "People looking for effortless income",
];

const firstThirtyDays = [
  "Learn the opportunity",
  "Complete licensing steps",
  "Begin product and sales training",
  "Practice the presentation",
  "Begin supported field activity",
];

const faqs = [
  {
    question: "Is this commission-only?",
    answer:
      "Yes. Compensation is commission-based, not salary or hourly. Earnings depend on licensing, activity, production, market conditions, and performance.",
  },
  {
    question: "Is this a W-2 position?",
    answer:
      "No. This is an independent contractor opportunity for candidates selected to move forward.",
  },
  {
    question: "Do I need a license?",
    answer:
      "A life insurance license is required before writing business. Unlicensed applicants may complete the licensing process if selected.",
  },
  {
    question: "Is the position remote?",
    answer:
      "The opportunity can include remote activity, virtual meetings, and remote training, subject to state licensing and team expectations.",
  },
  {
    question: "Is prior experience required?",
    answer:
      "Prior insurance experience is not required. Coachability, consistency, communication skills, and willingness to learn are important.",
  },
  {
    question: "Are earnings guaranteed?",
    answer:
      "No. Earnings are not guaranteed and vary by individual performance, licensing status, submitted business, and carrier approvals.",
  },
  {
    question: "Is recruiting required immediately?",
    answer:
      "No. The initial focus is learning the business, becoming licensed, training, and producing before leadership and recruiting responsibilities expand.",
  },
  {
    question: "What happens after applying?",
    answer:
      "Selected applicants are invited into the company overview and interview process before any licensing or onboarding steps begin.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07111f] text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/90 backdrop-blur-xl">
        <nav aria-label="Primary navigation" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a className="text-base font-black tracking-[0.18em] text-white uppercase" href="#top">
            Giddens Organization
          </a>
          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-300 lg:flex">
            <a className="transition hover:text-white" href="#opportunity">Opportunity</a>
            <a className="transition hover:text-white" href="#process">Process</a>
            <a className="transition hover:text-white" href="#fit">Who We&apos;re Looking For</a>
            <a className="transition hover:text-white" href="#faq">FAQ</a>
          </div>
          <a className="rounded-sm border border-emerald-300/50 px-4 py-2 text-sm font-bold text-emerald-100 transition hover:border-emerald-200 hover:bg-emerald-300/10" href="#apply">
            Apply Now
          </a>
        </nav>
      </header>

      <section className="relative px-5 pb-20 pt-16 sm:px-8 lg:px-10 lg:pb-28 lg:pt-24" id="top">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_15%,rgba(16,185,129,0.18),transparent_34%),radial-gradient(circle_at_20%_0%,rgba(59,130,246,0.12),transparent_32%)]" />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="animate-rise">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.28em] text-emerald-300">Life Insurance Recruiting</p>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.96] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
              Build a Career That Rewards Performance
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Join a performance-driven life insurance sales organization offering structured training, qualified leads, leadership development, and the opportunity to build long-term income.
            </p>
            <p className="mt-5 max-w-2xl border-l-2 border-emerald-300/70 pl-4 text-sm font-semibold leading-6 text-slate-300">
              Independent contractor opportunity. Commission-based compensation. Life insurance licensing required.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="bg-emerald-300 px-6 py-3 text-center text-sm font-black uppercase tracking-[0.16em] text-slate-950 transition hover:bg-emerald-200" href="#apply">
                Apply for Consideration
              </a>
              <a className="border border-white/20 px-6 py-3 text-center text-sm font-black uppercase tracking-[0.16em] text-white transition hover:border-white/50 hover:bg-white/5" href="#process">
                See How It Works
              </a>
            </div>
          </div>

          <aside aria-label="Recruiting journey preview" className="animate-rise-delay border border-white/10 bg-white/[0.035] p-5 shadow-2xl shadow-black/30 backdrop-blur">
            <div className="border-b border-white/10 pb-5">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">Recruiting Journey</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-white">From first conversation to production.</h2>
            </div>
            <ol className="mt-6 space-y-4">
              {journeyPreview.map((step, index) => (
                <li className="group grid grid-cols-[2.5rem_1fr] items-center gap-4" key={step}>
                  <span className="flex h-10 w-10 items-center justify-center border border-emerald-300/35 text-sm font-black text-emerald-200 transition group-hover:border-emerald-200 group-hover:bg-emerald-300/10">
                    {index + 1}
                  </span>
                  <span className="border-b border-white/10 pb-4 text-lg font-bold text-slate-100">{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section aria-label="Opportunity highlights" className="border-y border-white/10 bg-white/[0.03] px-5 py-6 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div className="border-l border-emerald-300/40 px-4 py-3" key={item}>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-slate-100">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10" id="opportunity">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">The Opportunity</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">What agents actually do.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              This is a client-facing sales opportunity for people who want a structured path into life insurance production, leadership development, and long-term business building.
            </p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-3">
            {agentResponsibilities.map((item) => (
              <article className="bg-[#0a1627] p-6 transition hover:bg-[#0d1b30]" key={item}>
                <p className="text-base font-semibold leading-7 text-slate-200">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:px-10" aria-labelledby="disclosure-heading">
        <div className="mx-auto grid max-w-7xl gap-8 border border-emerald-300/20 bg-[linear-gradient(135deg,rgba(16,185,129,0.12),rgba(15,23,42,0.18))] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">Transparency</p>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.035em] text-white sm:text-4xl" id="disclosure-heading">
              Compensation and licensing disclosure
            </h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {disclosures.map((item) => (
              <li className="border border-white/10 bg-[#07111f]/70 p-4 text-sm font-bold uppercase tracking-[0.12em] text-slate-200" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#050b14] px-5 py-20 sm:px-8 lg:px-10" id="process">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">Process</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">A clear path before production.</h2>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li className="relative border border-white/10 bg-white/[0.035] p-5 transition hover:-translate-y-1 hover:border-emerald-300/35 hover:bg-white/[0.055]" key={step}>
                <span className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">Step {String(index + 1).padStart(2, "0")}</span>
                <p className="mt-4 text-xl font-black text-white">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10" id="fit">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">Who We&apos;re Looking For</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">Who succeeds here.</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {successTraits.map((trait) => (
                <article className="border border-white/10 bg-white/[0.035] p-5 transition hover:border-emerald-300/35 hover:bg-white/[0.055]" key={trait}>
                  <h3 className="text-xl font-black text-white">{trait}</h3>
                </article>
              ))}
            </div>
          </div>
          <aside className="border border-amber-200/20 bg-amber-200/[0.04] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-amber-200">Not a fit</p>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.035em] text-white">Who should not apply.</h2>
            <ul className="mt-8 space-y-4">
              {notFitItems.map((item) => (
                <li className="border-b border-white/10 pb-4 text-base font-semibold leading-7 text-slate-300" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">First 30 Days</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">A realistic starting progression.</h2>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-5">
            {firstThirtyDays.map((item, index) => (
              <article className="border-t border-emerald-300/40 bg-[#07111f] p-5" key={item}>
                <span className="text-sm font-black text-emerald-300">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-black text-white">{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10" id="faq">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">FAQ</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">Direct answers before you apply.</h2>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {faqs.map((faq) => (
              <details className="group border border-white/10 bg-white/[0.035] p-5 transition hover:border-emerald-300/30" key={faq.question}>
                <summary className="cursor-pointer list-none text-lg font-black text-white marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-emerald-300 transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-slate-300">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050b14] px-5 py-20 sm:px-8 lg:px-10" id="apply">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">Apply</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">Apply for consideration.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Submit your information for review. Selected applicants will move into the company overview and interview process.
            </p>
          </div>
          <form action="/thank-you" className="grid gap-5 border border-white/10 bg-white/[0.035] p-5 sm:grid-cols-2 sm:p-7">
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Full name
              <input className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300" name="fullName" required type="text" />
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Phone
              <input className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300" name="phone" required type="tel" />
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Email
              <input className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300" name="email" required type="email" />
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              State
              <input className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300" name="state" required type="text" />
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Current occupation
              <input className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300" name="currentOccupation" type="text" />
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Insurance license status
              <select className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition focus:border-emerald-300" name="licenseStatus" required>
                <option value="">Select status</option>
                <option>Currently licensed</option>
                <option>Previously licensed</option>
                <option>Not licensed</option>
              </select>
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Sales experience
              <select className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition focus:border-emerald-300" name="salesExperience" required>
                <option value="">Select experience</option>
                <option>None</option>
                <option>Some sales experience</option>
                <option>Experienced salesperson</option>
              </select>
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Weekly availability
              <input className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300" name="weeklyAvailability" required type="text" />
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Earliest start date
              <input className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition focus:border-emerald-300" name="earliestStartDate" type="date" />
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
              Referral source
              <input className="mt-2 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300" name="referralSource" type="text" />
            </label>
            <label className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300 sm:col-span-2">
              Why are you considering this opportunity?
              <textarea className="mt-2 min-h-32 w-full border border-white/10 bg-[#07111f] px-4 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300" name="motivation" required />
            </label>
            <fieldset className="space-y-3 border border-white/10 p-4 sm:col-span-2">
              <legend className="px-2 text-sm font-bold uppercase tracking-[0.12em] text-slate-300">Required acknowledgments</legend>
              <label className="flex gap-3 text-sm font-semibold leading-6 text-slate-300">
                <input className="mt-1 h-4 w-4 accent-emerald-300" name="ackCommission" required type="checkbox" />
                I understand this is commission-based.
              </label>
              <label className="flex gap-3 text-sm font-semibold leading-6 text-slate-300">
                <input className="mt-1 h-4 w-4 accent-emerald-300" name="ackLicensing" required type="checkbox" />
                I understand licensing is required.
              </label>
              <label className="flex gap-3 text-sm font-semibold leading-6 text-slate-300">
                <input className="mt-1 h-4 w-4 accent-emerald-300" name="ackEarnings" required type="checkbox" />
                I understand earnings are not guaranteed.
              </label>
            </fieldset>
            <button className="bg-emerald-300 px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-slate-950 transition hover:bg-emerald-200 sm:col-span-2" type="submit">
              Submit Application
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10 sm:px-8 lg:px-10" id="contact">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-black uppercase tracking-[0.18em] text-white">Giddens Organization</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">A performance-driven life insurance sales organization focused on training, production, and leadership development.</p>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-300">Contact</p>
            <a className="mt-4 inline-block text-slate-300 transition hover:text-white" href="mailto:recruiting@example.com">recruiting@example.com</a>
          </div>
          <div>
            <a className="text-sm font-bold text-slate-300 underline-offset-4 transition hover:text-white hover:underline" href="#top">Privacy link placeholder</a>
            <p className="mt-4 text-xs leading-6 text-slate-500">
              Compensation disclaimer: this is an independent contractor, commission-based opportunity. No earnings, salary, or hourly wage are guaranteed. Licensing and carrier approval are required before production.
            </p>
            <p className="mt-4 text-xs text-slate-500">© 2026 Giddens Organization. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
