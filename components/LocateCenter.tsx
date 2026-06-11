import { PinDrop, PhoneRing, ArrowRight, Calendar } from "./Icons";

const centres = [
  {
    name: "Pitampura",
    city: "Delhi",
    addr: "Plot 16, Aggarwal Cyber Plaza-II, Netaji Subhash Place, Pitampura 110034",
    phone: "7230054449",
    timing: "Mon–Sun · 9 AM – 7 PM",
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Lajpat Nagar",
    city: "Delhi",
    addr: "C-Block, Main Ring Road, Lajpat Nagar III, New Delhi 110024",
    phone: "7230041118",
    timing: "Mon–Sun · 9 AM – 7 PM",
    img: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sector 14",
    city: "Gurgaon",
    addr: "Plot 19, Sector 14, Gurugram, Haryana 122001",
    phone: "7230054449",
    timing: "Mon–Sun · 9 AM – 7 PM",
    img: "https://images.unsplash.com/photo-1666886573302-7f23b9018cb1?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sector 16",
    city: "Noida",
    addr: "B-2, Sector 16, Near Metro Station, Noida 201301",
    phone: "7230054449",
    timing: "Mon–Sun · 9 AM – 7 PM",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
  },
];

export default function LocateCenter() {
  return (
    <section id="centres" className="relative bg-rose-50/30 py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="eyebrow">Locate a Centre</span>
            <h2 className="section-title mt-3">
              An Indira IVF clinic <span className="display text-rose-600">near you</span>
            </h2>
            <p className="mt-3 text-[15px] text-ink-700">
              Visit a centre across Delhi NCR for an in-person consultation or
              to meet your care team. Walk-ins welcome.
            </p>
          </div>
          <a
            href="#lead-form"
            className="inline-flex items-center gap-2 text-sm font-medium text-rose-700 hover:underline"
          >
            <PinDrop className="h-4 w-4" /> Find my nearest centre
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {centres.map((c) => (
            <article
              key={c.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-ink-300/30 transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={c.img}
                  alt={c.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <div className="text-[10px] uppercase tracking-widest opacity-80">
                    {c.city}
                  </div>
                  <div className="text-lg font-semibold">{c.name}</div>
                </div>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Open
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs leading-relaxed text-ink-500">{c.addr}</p>

                <div className="mt-3 flex items-center gap-1.5 text-xs text-ink-700">
                  <Calendar className="h-3.5 w-3.5 text-rose-500" />
                  {c.timing}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-ink-300/20 pt-4">
                  <a
                    href={`tel:${c.phone}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-900 hover:text-rose-700"
                  >
                    <PhoneRing className="h-3.5 w-3.5" /> {c.phone}
                  </a>
                  <a
                    href="#lead-form"
                    className="text-xs font-medium text-rose-700 hover:underline"
                  >
                    Book →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
