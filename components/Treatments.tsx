import {
  HeartPulse,
  Microscope,
  DNA,
  Stethoscope,
  BabyFeet,
  ShieldCheck,
  Sparkle,
  Leaf,
  ArrowRight,
} from "./Icons";

const core = [
  {
    icon: HeartPulse,
    title: "IVF",
    desc: "Fertilization outside the uterus — the gold standard treatment.",
  },
  {
    icon: Microscope,
    title: "ICSI",
    desc: "A single healthy sperm injected directly into a mature egg.",
  },
  {
    icon: BabyFeet,
    title: "IUI",
    desc: "Washed sperm placed inside the uterus near ovulation.",
  },
  {
    icon: Sparkle,
    title: "Laser Hatching",
    desc: "Helps the embryo break through its shell for implantation.",
  },
  {
    icon: Stethoscope,
    title: "Laparoscopy",
    desc: "Minimally-invasive diagnostic & surgical fertility care.",
  },
  {
    icon: Leaf,
    title: "Blastocyst Culture",
    desc: "Embryos grown to day-5/6 to select the strongest.",
  },
  {
    icon: Microscope,
    title: "Hysteroscopy",
    desc: "Diagnosis & removal of fibroids, polyps and adhesions.",
  },
  {
    icon: DNA,
    title: "PGT-A",
    desc: "Pre-implantation screening for chromosomal abnormalities.",
  },
];

const advanced = [
  { icon: DNA, title: "DNA Fragmentation Index", desc: "Assesses sperm DNA damage." },
  {
    icon: Microscope,
    title: "Micro-TESE",
    desc: "Surgical sperm retrieval for severe male infertility.",
  },
  {
    icon: ShieldCheck,
    title: "Cryopreservation",
    desc: "Freeze eggs, sperm or embryos for the future.",
  },
];

const donor = [
  { title: "Embryo donor program", desc: "Carefully matched donor embryos." },
  { title: "Ovum donor program", desc: "Screened, healthy egg donors." },
  { title: "Sperm donor program", desc: "Quality-tested donor sperm samples." },
];

export default function Treatments() {
  return (
    <section id="treatments" className="relative bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Treatments</span>
            <h2 className="section-title mt-3">
              The full spectrum of <span className="display text-rose-600">fertility care</span>
            </h2>
          </div>
          <p className="text-[15px] text-ink-700 lg:max-w-md">
            From basic workups to advanced reproductive technologies, every
            Indira IVF centre offers complete fertility care under one roof.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {core.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="rounded-2xl bg-white p-6 ring-1 ring-ink-300/30 transition hover:-translate-y-1 hover:shadow-card"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-ink-900">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl bg-rose-50/40 p-7 ring-1 ring-rose-100">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-rose-700">
              <DNA className="h-4 w-4" /> Advanced procedures
            </div>
            <h3 className="mt-3 text-xl font-semibold text-ink-900">
              Specialised techniques for complex cases
            </h3>
            <ul className="mt-5 divide-y divide-rose-100">
              {advanced.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex items-start gap-3 py-3.5">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-white text-rose-600">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-ink-900">{title}</div>
                    <div className="text-xs text-ink-600">{desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-plum-50/40 p-7 ring-1 ring-plum-100">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-plum-700">
              <BabyFeet className="h-4 w-4" /> Donor programs
            </div>
            <h3 className="mt-3 text-xl font-semibold text-ink-900">
              Carefully matched, ethically screened
            </h3>
            <ul className="mt-5 grid gap-2.5">
              {donor.map((d) => (
                <li
                  key={d.title}
                  className="rounded-xl bg-white px-4 py-3 ring-1 ring-plum-100"
                >
                  <div className="text-sm font-semibold text-ink-900">{d.title}</div>
                  <div className="text-xs text-ink-600">{d.desc}</div>
                </li>
              ))}
            </ul>
            <a href="#lead-form" className="mt-6 inline-flex btn-primary">
              Speak to a counsellor <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
