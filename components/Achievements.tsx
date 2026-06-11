import { Award, Sparkle, ShieldCheck, HeartPulse } from "./Icons";

const awards = [
  {
    icon: Award,
    year: "2024",
    title: "Best IVF / Fertility Chain of the Year",
    by: "IVF Excellence Awards · Voice of Healthcare",
  },
  {
    icon: Sparkle,
    year: "2019",
    title: "Most Trusted IVF Chain",
    by: "The Knights · MY FM Group",
  },
  {
    icon: ShieldCheck,
    year: "Jan 2025",
    title: "India's Largest IVF Chain",
    by: "CRISIL Market Intelligence",
  },
  {
    icon: HeartPulse,
    year: "FY 24–25",
    title: "72%+ Clinical Pregnancy Rate",
    by: "Measured via positive βhCG blood tests",
  },
];

export default function Achievements() {
  return (
    <section className="relative bg-rose-50/30 py-20 sm:py-24">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Awards & Recognition</span>
            <h2 className="section-title mt-3">
              Trusted by India.
              <br />
              <span className="display text-rose-600">Recognised globally.</span>
            </h2>
          </div>
          <p className="text-[15px] text-ink-700 lg:max-w-md">
            Two decades of compassionate care, world-class fertility science,
            and an unwavering focus on outcomes.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map(({ icon: Icon, year, title, by }) => (
            <div
              key={title}
              className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-ink-300/30 transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-500">
                  {year}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold leading-snug text-ink-900">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">{by}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
