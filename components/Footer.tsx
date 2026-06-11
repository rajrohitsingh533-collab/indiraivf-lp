import {
  HeartPulse,
  PhoneRing,
  WhatsApp,
  PinDrop,
  ArrowRight,
} from "./Icons";

const cols = [
  {
    title: "Treatments",
    links: [
      "IVF / ICSI",
      "IUI",
      "Laser Hatching",
      "Blastocyst Culture",
      "Hysteroscopy",
      "PGT-A",
    ],
  },
  {
    title: "Quick links",
    links: [
      "About",
      "Doctors",
      "Centres",
      "Success Stories",
      "Blogs",
      "Careers",
    ],
  },
  {
    title: "Support",
    links: [
      "Contact",
      "Privacy Policy",
      "Terms",
      "Refund Policy",
      "Sitemap",
      "Disclaimer",
    ],
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-ink-900 text-white">
      {/* CTA strip */}
      <div className="container-x relative -top-10 z-10">
        <div className="relative overflow-hidden rounded-2xl bg-rose-600 px-7 py-8 shadow-glow sm:px-12 sm:py-10">
          <div className="grid items-center gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Take the first step today.
              </h3>
              <p className="mt-2 text-sm text-rose-50/95">
                Free consultation · Zero-interest EMI · Personalised plan
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start gap-3 sm:justify-end">
              <a
                href="#lead-form"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-ink-900 hover:bg-rose-50"
              >
                Book Free Consult <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:7230054449"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
              >
                <PhoneRing className="h-4 w-4" /> 7230 054 449
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-x pt-6 pb-10">
        <div className="grid gap-10 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-rose-600">
                <HeartPulse className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold tracking-tight text-white">
                  Indira <span className="text-rose-300">IVF</span>
                </span>
                <span className="block text-[10px] tracking-[0.16em] text-white/60 uppercase">
                  Hope. Cared for.
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              India&apos;s most trusted IVF chain. 200+ clinics, 340+ doctors
              and 2,00,000+ IVF pregnancies — guided by science, powered by
              empathy.
            </p>

            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href="tel:7230054449"
                className="flex items-center gap-2.5 text-white/85 hover:text-white"
              >
                <PhoneRing className="h-4 w-4 text-rose-300" />
                +91 7230 054 449
              </a>
              <a
                href="https://wa.me/917230075550"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-white/85 hover:text-white"
              >
                <WhatsApp className="h-4 w-4 text-emerald-300" />
                +91 72300 75550
              </a>
              <div className="flex items-start gap-2.5 text-white/70">
                <PinDrop className="mt-0.5 h-4 w-4 flex-none text-plum-300" />
                <span>200+ centres across India · Delhi NCR.</span>
              </div>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest text-white/60">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-white/60">
              Newsletter
            </h4>
            <p className="mt-4 text-sm text-white/70">
              Monthly fertility tips & success stories.
            </p>
            <form className="mt-3 flex overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/50"
              />
              <button className="grid place-items-center bg-white px-3 text-ink-900">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-white/60">
          <strong className="text-white/85">Disclaimer:</strong> Zero-interest
          EMI is offered through third-party financial partners and is subject
          to eligibility. Success rates are computed from positive βhCG blood
          tests during FY ending March 31, 2025. Content is for general
          guidance — please consult a certified fertility expert.
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 mt-6 text-xs text-white/60">
          <div>
            © {new Date().getFullYear()} Indira IVF Hospitals. All rights
            reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
