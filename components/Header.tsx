"use client";

import { useState } from "react";
import { Menu, Close, PhoneRing, ChevronDown, HeartPulse } from "./Icons";

const navLinks = [
  { label: "Treatments", href: "#treatments", caret: true },
  { label: "Centres", href: "#centres" },
  { label: "IVF Cost", href: "#cost" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink-300/30 bg-white/85 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-rose-600 text-white">
            <HeartPulse className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold tracking-tight text-ink-900">
              Indira <span className="text-rose-600">IVF</span>
            </span>
            <span className="block text-[10px] tracking-[0.16em] text-ink-500 uppercase">
              Delhi NCR
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="group inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm text-ink-700 transition hover:text-rose-700"
            >
              {n.label}
              {n.caret && <ChevronDown className="h-3.5 w-3.5 opacity-50" />}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:7230054449"
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-ink-900 transition hover:text-rose-700 md:inline-flex"
          >
            <PhoneRing className="h-4 w-4 text-rose-600" />
            7230 054 449
          </a>

          <a href="#lead-form" className="hidden md:inline-flex btn-primary">
            Book Consult
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-300/40 bg-white text-ink-900 lg:hidden"
            aria-label="menu"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ink-300/30 bg-white">
          <div className="container-x flex flex-col gap-1 py-4">
            {navLinks.map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-ink-800 hover:bg-rose-50"
              >
                {n.label}
              </a>
            ))}
            <a
              href="tel:7230054449"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-rose-50 px-3 py-3 text-sm font-medium text-rose-700"
            >
              <PhoneRing className="h-4 w-4" /> 7230 054 449
            </a>
            <a
              href="#lead-form"
              onClick={() => setOpen(false)}
              className="btn-primary mt-1 w-full"
            >
              Book Consult
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
