import { ArrowRight, Award, Stethoscope } from "./Icons";

const doctors = [
  {
    name: "Dr. Ritu Hinduja",
    role: "Senior IVF Specialist",
    exp: "18+ yrs experience",
    tags: ["IVF", "ICSI", "Recurrent IVF Failure"],
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Anjali Malhotra",
    role: "Reproductive Endocrinologist",
    exp: "15+ yrs experience",
    tags: ["PCOS", "Endometriosis", "Egg Freezing"],
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Vikram Sethi",
    role: "Andrologist & Embryologist",
    exp: "14+ yrs experience",
    tags: ["Male Infertility", "Micro-TESE", "DFI"],
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Priya Sharma",
    role: "Fertility Consultant",
    exp: "12+ yrs experience",
    tags: ["IUI", "Preservation", "Donor Programs"],
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Doctors() {
  return (
    <section id="doctors" className="relative bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Meet Our Doctors</span>
            <h2 className="section-title mt-3">
              Senior specialists,{" "}
              <span className="display text-rose-600">one team for you</span>
            </h2>
          </div>
          <p className="text-[15px] text-ink-700 lg:max-w-md">
            Same doctor through your entire cycle — supported by embryologists,
            counsellors and care coordinators with 10+ years of experience.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => (
            <article
              key={d.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-ink-300/30 transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-rose-50">
                <img
                  src={d.img}
                  alt={d.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/55 to-transparent" />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-rose-700">
                  <Award className="h-3 w-3" /> Verified
                </span>
                <div className="absolute bottom-3 left-4 text-white">
                  <div className="text-[10px] uppercase tracking-widest opacity-80">
                    {d.exp}
                  </div>
                  <div className="text-base font-semibold leading-tight">
                    {d.name}
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-rose-700">
                  <Stethoscope className="h-3.5 w-3.5" />
                  {d.role}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {d.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-medium text-rose-700 ring-1 ring-rose-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href="#lead-form"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-ink-900 transition group-hover:text-rose-700"
                >
                  Book consult <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-rose-50/40 px-6 py-5 ring-1 ring-rose-100">
          <p className="text-sm text-ink-700">
            <span className="font-semibold text-ink-900">340+ fertility doctors</span>{" "}
            across 200+ Indira IVF centres.
          </p>
          <a
            href="#lead-form"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-700 hover:underline"
          >
            Match me with a specialist <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
