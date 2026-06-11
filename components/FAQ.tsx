"use client";

import { useState } from "react";
import { ChevronDown, PhoneRing, ArrowRight } from "./Icons";

const faqs = [
  {
    q: "How does IVF work?",
    a: "A female egg is retrieved under anaesthesia and fertilized with the partner's sperm in our embryology lab. The embryo formed after 3–5 days is transferred back into the uterus for a healthy pregnancy.",
  },
  {
    q: "How much time does IVF require?",
    a: "Typically three visits — one initial check-up and preparation, around 15 days for the procedure, and a final embryo transfer (subject to your case). Our coordinator helps you plan every visit.",
  },
  {
    q: "Is IVF painful?",
    a: "Modern IVF is largely painless. Stimulation injections are purified and administered subcutaneously. Egg collection is performed under mild anaesthesia, and embryo transfer is a quick outpatient procedure.",
  },
  {
    q: "How much does IVF cost in Delhi?",
    a: "IVF / ICSI cycles at Indira IVF start from ₹1,00,000 per cycle and IUI from ₹5,000. Final cost depends on your individual test reports and the treatment plan your doctor designs. Zero-interest EMI plans are available.",
  },
  {
    q: "What is the success rate of IVF at Indira?",
    a: "We report 72%+ clinical pregnancy rate measured via positive βhCG blood tests during FY ending March 31, 2025. Outcomes vary case-by-case — your doctor will share a personalised estimate.",
  },
  {
    q: "What does the IVF package include?",
    a: "Stimulation injections, multiple specialist consultations, follicular-monitoring ultrasounds, ovum pickup, semen processing, IVF–ICSI lab procedures, embryo transfer, day-care ward rent and operating-theatre charges.",
  },
  {
    q: "Is my data and treatment kept confidential?",
    a: "Absolutely. We follow strict data-privacy protocols. Your medical records and personal information are never shared without your consent.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="relative bg-white py-20 sm:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">Have questions?</span>
          <h2 className="section-title mt-3">
            Honest answers
            <br />
            <span className="display text-rose-600">from real doctors</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-700">
            Don&apos;t see your question? Our care coordinator is just a call
            away — happy to walk you through anything, with zero pressure.
          </p>

          <a
            href="tel:7230054449"
            className="mt-6 inline-flex items-center gap-3 rounded-xl border border-ink-300/30 bg-white px-4 py-3 transition hover:border-rose-200"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-rose-50 text-rose-600">
              <PhoneRing className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-[10px] uppercase tracking-widest text-ink-500">
                Talk to us
              </span>
              <span className="block text-sm font-medium text-ink-900">
                7230 054 449
              </span>
            </span>
          </a>

          <a
            href="#lead-form"
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-rose-700 hover:underline"
          >
            Or book a free consult <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl ring-1 ring-ink-300/30">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className="border-b border-ink-300/20 last:border-b-0"
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition hover:bg-rose-50/40"
                  >
                    <span className="text-[15px] font-medium text-ink-900">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 flex-none text-ink-500 transition-transform ${
                        isOpen ? "rotate-180 text-rose-600" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid overflow-hidden text-sm text-ink-700 transition-all ${
                      isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0">
                      <div className="px-5 leading-relaxed">{f.a}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
