import { PhoneRing, WhatsApp, Calendar } from "./Icons";

export default function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-3 z-40 px-3 sm:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-1 rounded-full bg-white p-1 shadow-glow ring-1 ring-ink-300/30">
        <a
          href="tel:7230054449"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-rose-50 px-3 py-2.5 text-xs font-medium text-rose-700"
        >
          <PhoneRing className="h-4 w-4" /> Call
        </a>
        <a
          href="https://wa.me/917230075550"
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-700"
        >
          <WhatsApp className="h-4 w-4" /> Chat
        </a>
        <a
          href="#lead-form"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-rose-600 px-3 py-2.5 text-xs font-medium text-white"
        >
          <Calendar className="h-4 w-4" /> Book
        </a>
      </div>
    </div>
  );
}
