import {
  ArrowRight,
  Calendar,
  ShieldCheck,
  HeartPulse,
  Check,
  Sparkle,
  PhoneRing,
} from "./Icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient">
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-rose-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-plum-200/35 blur-3xl" />

      <div className="container-x relative grid items-center gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-20">
        {/* LEFT */}
        <div className="lg:col-span-6">
          <span className="eyebrow animate-fade-up">
            <span className="h-px w-6 bg-rose-300" />
            Delhi · NCR Fertility Care
          </span>

          <h1 className="mt-5 text-[40px] sm:text-5xl lg:text-[64px] font-semibold leading-[1.05] tracking-tightest text-ink-900 animate-fade-up">
            Where{" "}
            <span className="display text-rose-600">science</span> meets
            the joy of <span className="display text-plum-700">family</span>.
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink-700 animate-fade-up">
            India&apos;s most trusted fertility chain — 200+ clinics, 340+
            specialists, and a 72%+ success rate. Free consult, zero-interest
            EMI, and care that walks every step with you.
          </p>

          {/* Trust pills */}
          <div className="mt-7 flex flex-wrap gap-2 animate-fade-up">
            <Pill icon={<Calendar className="h-3.5 w-3.5" />} text="Free Consult" />
            <Pill icon={<HeartPulse className="h-3.5 w-3.5" />} text="72%+ Success" />
            <Pill icon={<ShieldCheck className="h-3.5 w-3.5" />} text="NABH Labs" />
            <Pill icon={<Sparkle className="h-3.5 w-3.5" />} text="0% EMI" />
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up">
            <a href="#lead-form" className="btn-primary">
              Book Free Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="tel:7230054449" className="btn-ghost">
              <PhoneRing className="h-4 w-4" />
              Call 7230 054 449
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center gap-4 animate-fade-up">
            <div className="flex -space-x-2.5">
              {avatarSeeds.map((s, i) => (
                <div
                  key={i}
                  className="h-9 w-9 rounded-full ring-2 ring-white overflow-hidden bg-rose-100"
                  style={{
                    backgroundImage: `url(https://i.pravatar.cc/72?img=${s})`,
                    backgroundSize: "cover",
                  }}
                />
              ))}
            </div>
            <div className="text-sm leading-snug">
              <div className="flex items-center gap-1 text-amber-500">
                ★★★★★
                <span className="ml-1 text-xs font-semibold text-ink-900">
                  4.8/5
                </span>
              </div>
              <div className="text-xs text-ink-500">
                from 2,00,000+ happy families
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[5/6] w-full max-w-md lg:max-w-none">
            {/* Soft circle backdrop */}
            <div className="absolute inset-x-4 bottom-0 top-6 -z-10 rounded-full bg-gradient-to-br from-rose-100 via-rose-50 to-plum-100" />
            <div className="absolute inset-x-12 bottom-4 top-16 -z-10 rounded-full bg-white/40 blur-2xl" />

            {/* Decorative dots */}
            <div className="pointer-events-none absolute right-2 top-4 h-24 w-24 dot-grid opacity-50" />
            <div className="pointer-events-none absolute -left-2 bottom-6 h-20 w-20 dot-grid opacity-40" />

            <img
              src="/hero-mom.png"
              alt="Expecting mother — Indira IVF Delhi"
              className="relative h-full w-full object-contain object-bottom drop-shadow-2xl"
            />

            {/* Floating stat card — bottom left */}
            <div className="absolute -left-2 bottom-8 sm:bottom-16 animate-float">
              <div className="glass flex items-center gap-3 px-4 py-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-rose-100 text-rose-700">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-900">
                    340+ Doctors
                  </div>
                  <div className="text-xs text-ink-500">Fertility experts</div>
                </div>
              </div>
            </div>

            {/* Floating badge — top right */}
            <div className="absolute -right-2 top-6 animate-float [animation-delay:1s]">
              <div className="glass px-4 py-3 text-center">
                <div className="text-2xl font-semibold text-rose-600">2L+</div>
                <div className="text-[11px] text-ink-500">Pregnancies</div>
              </div>
            </div>

            {/* Success rate badge — middle right */}
            <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 sm:block animate-float [animation-delay:2s]">
              <div className="glass flex items-center gap-2 px-3.5 py-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                  <Sparkle className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-ink-900">
                  72%+ Success
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pill({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-ink-800 ring-1 ring-ink-300/40 shadow-sm">
      <span className="text-rose-600">{icon}</span>
      {text}
    </span>
  );
}

const avatarSeeds = [1, 11, 5, 47];
