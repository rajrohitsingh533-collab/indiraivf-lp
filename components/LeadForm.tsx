"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Calendar,
  PhoneRing,
  WhatsApp,
} from "./Icons";

const cities = ["Delhi", "Gurgaon", "Noida", "Faridabad", "Ghaziabad", "Other"];
const reasons = [
  "I want to start IVF",
  "I have tried IVF before",
  "I need a second opinion",
  "Other fertility concern",
];

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState({
    name: "",
    phone: "",
    city: "Delhi",
    reason: reasons[0],
    consent: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="lead-form" className="relative bg-white py-20 sm:py-24">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12">
        {/* Left */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <span className="eyebrow">Free Consultation</span>
          <h2 className="section-title mt-3">
            Begin your <span className="display text-rose-600">parenthood</span> journey today
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-700">
            Share a few details — our care coordinator will call within 30
            minutes to schedule a free consultation with a fertility specialist
            near you.
          </p>

          <ul className="mt-7 space-y-3 text-sm text-ink-800">
            {[
              "100% confidential — your data stays with you",
              "Zero-interest EMI options on IVF packages",
              "Personalised treatment plan & cost estimate",
              "Centres across Delhi, Gurgaon, Noida & NCR",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-rose-50 text-rose-600">
                  <Check className="h-3 w-3" />
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="tel:7230054449"
              className="inline-flex items-center gap-2.5 rounded-xl border border-ink-300/30 bg-white px-3.5 py-2.5 transition hover:border-rose-200"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-50 text-rose-600">
                <PhoneRing className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[10px] uppercase tracking-widest text-ink-500">
                  Call
                </span>
                <span className="block text-sm font-medium text-ink-900">
                  7230 054 449
                </span>
              </span>
            </a>
            <a
              href="https://wa.me/917230075550"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-ink-300/30 bg-white px-3.5 py-2.5 transition hover:border-emerald-200"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                <WhatsApp className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[10px] uppercase tracking-widest text-ink-500">
                  WhatsApp
                </span>
                <span className="block text-sm font-medium text-ink-900">
                  72300 75550
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-card ring-1 ring-ink-300/30">
            <div className="flex items-center justify-between border-b border-ink-300/20 pb-5">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-ink-900">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-600 text-white">
                  <Calendar className="h-4 w-4" />
                </span>
                Book your free consultation
              </div>
              <span className="hidden text-xs text-ink-500 sm:inline">
                ~30 seconds
              </span>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" required>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                    className="form-input"
                  />
                </Field>
                <Field label="Mobile Number" required>
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-lg border border-r-0 border-ink-300/40 bg-ink-300/10 px-3 text-sm text-ink-700">
                      +91
                    </span>
                    <input
                      required
                      inputMode="tel"
                      pattern="[0-9]{10}"
                      placeholder="10-digit mobile"
                      value={data.phone}
                      onChange={(e) =>
                        setData({ ...data, phone: e.target.value })
                      }
                      className="form-input rounded-l-none"
                    />
                  </div>
                </Field>

                <Field label="City">
                  <select
                    value={data.city}
                    onChange={(e) => setData({ ...data, city: e.target.value })}
                    className="form-input"
                  >
                    {cities.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field label="I am looking for">
                  <select
                    value={data.reason}
                    onChange={(e) =>
                      setData({ ...data, reason: e.target.value })
                    }
                    className="form-input"
                  >
                    {reasons.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <label className="flex items-start gap-2 text-xs text-ink-700">
                    <input
                      type="checkbox"
                      checked={data.consent}
                      onChange={(e) =>
                        setData({ ...data, consent: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-ink-300 text-rose-600"
                    />
                    <span>
                      I agree to be contacted by Indira IVF and accept the{" "}
                      <a href="#" className="underline">Privacy Policy</a> &{" "}
                      <a href="#" className="underline">Terms</a>.
                    </span>
                  </label>
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button type="submit" className="btn-primary">
                    Get Free Consultation
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="flex items-center gap-1.5 text-xs text-ink-500">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    100% safe · Private
                  </p>
                </div>
              </form>
            ) : (
              <div className="mt-6 grid place-items-center rounded-xl bg-rose-50/60 py-12 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-ink-900">
                  Thank you, {data.name || "friend"}!
                </h3>
                <p className="mt-1 max-w-md px-6 text-sm text-ink-700">
                  Our coordinator will call +91 {data.phone || "•••••"} within
                  30 minutes.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .form-input {
          width: 100%;
          background: #fff;
          border: 1px solid rgba(199, 201, 214, 0.5);
          border-radius: 0.625rem;
          padding: 0.7rem 0.9rem;
          font-size: 0.9rem;
          color: #121327;
          outline: none;
          transition: all 0.15s ease;
        }
        .form-input:focus {
          border-color: #f25c8b;
          box-shadow: 0 0 0 3px rgba(242, 92, 139, 0.15);
        }
        .form-input::placeholder {
          color: #9a9db2;
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink-700">
        {label} {required && <span className="text-rose-500">*</span>}
      </span>
      {children}
    </label>
  );
}
