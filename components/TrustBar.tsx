import { HeartPulse, Stethoscope, Award, PinDrop } from "./Icons";

const stats = [
  { value: "2,00,000+", label: "IVF Pregnancies", Icon: HeartPulse },
  { value: "72%+", label: "Success Rate", Icon: Award },
  { value: "200+", label: "Clinics in India", Icon: PinDrop },
  { value: "340+", label: "Fertility Doctors", Icon: Stethoscope },
];

export default function TrustBar() {
  return (
    <section className="relative -mt-12 z-10">
      <div className="container-x">
        <div className="card overflow-hidden">
          <div className="grid grid-cols-2 divide-ink-300/20 sm:grid-cols-4 sm:divide-x">
            {stats.map(({ value, label, Icon }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-3 px-5 py-6 sm:px-6 sm:py-7"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-900">
                    {value}
                  </div>
                  <div className="text-xs text-ink-500">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-ink-500">
          <span className="font-semibold text-ink-700">CRISIL Report Jan 2025:</span>{" "}
          India&apos;s largest IVF chain by clinics, revenue & EBITDA.
        </p>
      </div>
    </section>
  );
}
