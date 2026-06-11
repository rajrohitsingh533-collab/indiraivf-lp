const steps = [
  {
    n: "01",
    title: "Ovarian Stimulation",
    desc: "Gentle, personalised medication to produce multiple healthy eggs.",
  },
  {
    n: "02",
    title: "Egg Retrieval",
    desc: "A minimally-invasive day procedure under mild anaesthesia.",
  },
  {
    n: "03",
    title: "Sperm Collection",
    desc: "Partner or donor sperm processed in our embryology lab.",
  },
  {
    n: "04",
    title: "Fertilization",
    desc: "Eggs combined with sperm via IVF / ICSI in a sterile lab.",
  },
  {
    n: "05",
    title: "Embryo Culture",
    desc: "Embryos nurtured in time-lapse incubators for 3–5 days.",
  },
  {
    n: "06",
    title: "Embryo Transfer",
    desc: "Best embryos gently placed inside the uterus — quick & painless.",
  },
  {
    n: "07",
    title: "Hormonal Support",
    desc: "Personalised hormonal support for healthy implantation.",
  },
  {
    n: "08",
    title: "Pregnancy Test",
    desc: "A βhCG blood test confirms the news, ~14 days after transfer.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">The IVF Journey</span>
          <h2 className="section-title mt-3">
            A gentle <span className="display text-rose-600">8-step path</span> to parenthood
          </h2>
          <p className="mt-4 text-[15px] text-ink-700">
            Every step is led by certified fertility specialists with
            empathetic care coordinators by your side.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <article
              key={s.n}
              className="rounded-2xl bg-white p-6 ring-1 ring-ink-300/30 transition hover:border-rose-200 hover:shadow-card"
            >
              <div className="text-xs font-semibold tracking-widest text-rose-600">
                STEP {s.n}
              </div>
              <h3 className="mt-3 text-base font-semibold text-ink-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
