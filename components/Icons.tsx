import React from "react";

type IconProps = { className?: string };

export const HeartPulse = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 12h3l2-5 3 9 2-6 2 2h5" />
    <path d="M20.5 12c.5-3.5-2-6-4.5-6-1.7 0-3 .8-4 2-1-1.2-2.3-2-4-2-2.5 0-5 2.5-4.5 6" opacity=".5" />
  </svg>
);

export const PhoneRing = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

export const PinDrop = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

export const ShieldCheck = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const Sparkle = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
  </svg>
);

export const BabyFeet = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M7 11.5a3 3 0 1 1 5.6-1.5c.2 1.4-.5 2.7-1.6 3.4-.9.6-1.4 1.4-1.4 2.3 0 1-.8 1.8-1.8 1.8s-1.8-.8-1.8-1.8c0-1.5.5-2.7 1-3.5.1-.2.1-.5 0-.7Z" opacity=".9"/>
    <circle cx="5.5" cy="7.5" r="1.2"/><circle cx="7.5" cy="6" r="1"/><circle cx="9.7" cy="6.2" r="1"/>
    <path d="M14 13.5a3 3 0 1 1 5.6-1.5c.2 1.4-.5 2.7-1.6 3.4-.9.6-1.4 1.4-1.4 2.3 0 1-.8 1.8-1.8 1.8s-1.8-.8-1.8-1.8c0-1.5.5-2.7 1-3.5.1-.2.1-.5 0-.7Z" opacity=".7"/>
    <circle cx="12.5" cy="9.5" r="1.1"/><circle cx="14.5" cy="8" r=".9"/><circle cx="16.6" cy="8.3" r=".9"/>
  </svg>
);

export const Stethoscope = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4v6a4 4 0 0 0 8 0V4" />
    <path d="M9 14v2a5 5 0 0 0 10 0v-3" />
    <circle cx="19" cy="11" r="2" />
  </svg>
);

export const Microscope = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 4l4 4-3 3-4-4 3-3Z" />
    <path d="M14 9l3 3" />
    <path d="M7 14a5 5 0 0 0 9 4" />
    <path d="M5 21h14" />
    <path d="M8 21v-3h6v3" />
  </svg>
);

export const Calendar = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="16" rx="3" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);

export const Award = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="9" r="6" />
    <path d="m8.5 14-2 7 5.5-3 5.5 3-2-7" />
  </svg>
);

export const ChevronDown = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ArrowRight = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

export const Check = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l5 5L20 7" />
  </svg>
);

export const Quote = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M9 7H5a3 3 0 0 0-3 3v7h7v-7H6a3 3 0 0 1 3-3Zm13 0h-4a3 3 0 0 0-3 3v7h7v-7h-3a3 3 0 0 1 3-3Z" opacity=".18"/>
  </svg>
);

export const Leaf = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 4c-9 0-16 5-16 12 0 2 1 4 2 4 0-7 7-11 14-12Z" />
    <path d="M4 20c5-2 9-6 12-12" />
  </svg>
);

export const DNA = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 3c0 5 10 7 10 12s-10 4-10 7" />
    <path d="M17 3c0 5-10 7-10 12s10 4 10 7" />
    <path d="M8 6h8M8 18h8M9 10h6M9 14h6" />
  </svg>
);

export const Menu = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const Close = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Globe = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
  </svg>
);

export const WhatsApp = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.05 4.91A10 10 0 0 0 4.1 17.39L3 21l3.7-1.07A10 10 0 1 0 19.05 4.91Zm-7.04 15.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.2.63.6-2.15-.19-.31a8.2 8.2 0 1 1 15.27-4.27 8.2 8.2 0 0 1-9 7.43Zm4.5-6.13c-.25-.13-1.47-.72-1.7-.8-.23-.09-.39-.13-.55.13s-.63.8-.78.97c-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.24a7.4 7.4 0 0 1-1.36-1.68c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.13-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.03c0 1.2.87 2.36.99 2.52.12.16 1.71 2.6 4.15 3.65.58.25 1.04.4 1.4.51.59.18 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.11-.21-.18-.46-.31Z" />
  </svg>
);
