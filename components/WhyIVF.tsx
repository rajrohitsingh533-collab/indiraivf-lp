import { Check, HeartPulse, Sparkle, ShieldCheck, BabyFeet } from "./Icons";

const reasons = [
  "Blocked or damaged fallopian tubes",
  "Male infertility (low count / motility)",
  "Advanced maternal age",
  "Endometriosis",
  "Previous unsuccessful treatments",
  "Fertility preservation needs",
  "Recurrent miscarriages",
  "Unexplained infertility",
];

const benefits = [
  {
    icon: HeartPulse,
    title: "Higher success rates",
    desc: "Significantly better outcomes than IUI or natural conception.",
  },
  {
    icon: Sparkle,
    title: "Works where others fail",
    desc: "Effective when tubes, ovulation or sperm quality are concerns.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & well-studied",
    desc: "Four decades of clinical evidence and proven protocols.",
  },
  {
    icon: BabyFeet,
    title: "Family on your terms",
    desc: "Choose your timing through egg or embryo freezing.",
  },
];

export default function WhyIVF() {
  return (
    <section id="why" className="relative bg-rose-50/30 py-20 sm:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Image */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-2xl shadow-card ring-1 ring-ink-300/30">
              <img
                src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1000&q=80"
                alt="Empathetic care from an Indira IVF doctor"
                className="aspect-[5/6] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 -left-2 hidden sm:block">
              <div className="glass max-w-xs p-5">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-rose-600">
                  IVF may be right if…
                </div>
                <ul className="mt-3 space-y-2 text-xs text-ink-800">
                  {reasons.slice(0, 4).map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-rose-600" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6">
          <span className="eyebrow">Why IVF</span>
          <h2 className="section-title mt-3">
            Science-led care that
            <br />
            <span className="display text-rose-600">honours every story</span>
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-700">
            IVF is recommended when natural conception or simpler treatments
            haven&apos;t led to pregnancy. With personalised protocols, advanced
            labs and senior doctors, we give your family every chance to begin.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-5 ring-1 ring-ink-300/30 transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-rose-50 text-rose-600">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-ink-900">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-600">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-700">
              IVF is recommended for
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {reasons.map((r) => (
                <span key={r} className="chip">
                  <Check className="h-3 w-3" />
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
