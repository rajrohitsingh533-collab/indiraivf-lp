import { Check, ArrowRight, ShieldCheck } from "./Icons";

const plans = [
  {
    name: "IUI",
    desc: "Intra-Uterine Insemination — first-line fertility treatment.",
    price: "₹5,000",
    suffix: "per cycle (starting)",
    hero: false,
    bullets: [
      "Pre-treatment consult",
      "Follicular monitoring",
      "Sperm wash & insemination",
    ],
    cta: "Know more",
  },
  {
    name: "IVF / ICSI",
    desc: "Comprehensive IVF cycle with ICSI on indication.",
    price: "₹1,00,000",
    suffix: "per cycle (starting)",
    hero: true,
    badge: "Most chosen",
    bullets: [
      "Stimulation injections & medication",
      "Multiple specialist consultations",
      "Follicular monitoring scans",
      "Ovum pickup & semen processing",
      "IVF–ICSI lab procedures",
      "Embryo transfer + day-care",
    ],
    cta: "Get exact estimate",
  },
  {
    name: "Advanced add-ons",
    desc: "Specialised techniques basis your case.",
    price: "On consult",
    suffix: "based on indication",
    hero: false,
    bullets: [
      "Laser Assisted Hatching",
      "Blastocyst Culture",
      "PGT-A · Micro-TESE · DFI",
    ],
    cta: "Discuss with doctor",
  },
];

export default function CostTable() {
  return (
    <section id="cost" className="relative bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Transparent Pricing</span>
          <h2 className="section-title mt-3">
            IVF cost made <span className="display text-rose-600">simple & honest</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-700">
            Costs vary basis your test reports and the treatment your doctor
            recommends. Here&apos;s a transparent starting point — with
            zero-interest EMI options.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl p-7 transition ${
                p.hero
                  ? "bg-ink-900 text-white shadow-glow"
                  : "bg-white text-ink-900 shadow-card ring-1 ring-ink-300/30"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
                  {p.badge}
                </span>
              )}

              <div
                className={`text-[11px] font-semibold uppercase tracking-widest ${
                  p.hero ? "text-rose-300" : "text-rose-600"
                }`}
              >
                {p.name}
              </div>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  p.hero ? "text-white/80" : "text-ink-700"
                }`}
              >
                {p.desc}
              </p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl sm:text-[34px] font-semibold tracking-tight">
                  {p.price}
                </span>
                <span
                  className={`text-xs ${p.hero ? "text-white/70" : "text-ink-500"}`}
                >
                  {p.suffix}
                </span>
              </div>

              <ul
                className={`mt-6 flex-1 space-y-2.5 text-sm ${
                  p.hero ? "text-white/90" : "text-ink-700"
                }`}
              >
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 grid h-4 w-4 flex-none place-items-center rounded-full ${
                        p.hero
                          ? "bg-white/15 text-white"
                          : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <a
                href="#lead-form"
                className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition ${
                  p.hero
                    ? "bg-white text-ink-900 hover:bg-rose-50"
                    : "bg-ink-900 text-white hover:bg-ink-800"
                }`}
              >
                {p.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        {/* EMI strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-rose-50/50 px-6 py-5 ring-1 ring-rose-100 sm:flex-row">
          <div className="flex items-center gap-3 text-sm text-ink-800">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-rose-600">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <div className="font-semibold text-ink-900">
                Zero-interest EMI available
              </div>
              <div className="text-xs text-ink-500">
                Via partner financial institutions. Subject to eligibility.
              </div>
            </div>
          </div>
          <a href="#lead-form" className="btn-primary whitespace-nowrap">
            Check eligibility <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
