import { useState } from "react";
import { Link } from "react-router";

function handleContactClick(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white w-full sticky top-0 z-50 border-b border-[#e8eae4]">
      <div className="flex items-center justify-between px-6 py-4 md:px-11 md:py-6 desk:px-20">
        <Link
          to="/"
          className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative flex items-center gap-1.5
            after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
            after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 10.5L12 3L21 10.5M5.5 8.5V20H18.5V8.5M9.5 20V13H14.5V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Home
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/#about"
            className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative
              after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
              after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
          >
            About me
          </Link>
          <a
            href="/case-study/act#contact"
            onClick={handleContactClick}
            className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative
              after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
              after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
          >
            Connect
          </a>
        </div>
        <button
          className="md:hidden p-1 -mr-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M18 6L6 18M6 6L18 18" stroke="#264D32" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z" fill="#264D32" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-[#e8eae4] px-6 py-4 flex flex-col gap-4">
          <Link
            to="/#about"
            onClick={() => setOpen(false)}
            className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative w-fit
              after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
              after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
          >
            About me
          </Link>
          <a
            href="/case-study/act#contact"
            onClick={(event) => {
              handleContactClick(event);
              setOpen(false);
            }}
            className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative w-fit
              after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
              after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
          >
            Connect
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

export function ContactBar() {
  return (
    <section className="bg-white w-full border-t border-[#e8eae4]" id="contact">
      <div className="flex flex-col gap-10 items-center px-6 pt-[60px] pb-8 md:px-11 md:pb-10 desk:px-20">
        {/* [The End] — Roboto Slab ExtraBold, light gray, large display text */}
        <p className="font-['Roboto_Slab',sans-serif] font-extrabold text-[#f2f2f2] text-[56px] md:text-[80px] desk:text-[96px] leading-[1.2] whitespace-nowrap text-center w-full max-w-[800px]">
          [The End]
        </p>
        <div className="w-full max-w-[800px] flex flex-col gap-3">
          <p className="font-['Manrope',sans-serif] font-semibold text-[#556b5d] text-[12px] uppercase leading-normal tracking-wide">
            👋 Hi! Like what you see?
          </p>
          <p className="font-['Roboto_Slab',sans-serif] font-extrabold text-[#264d32] text-[28px] md:text-[32px] leading-[1.1]">
            {`Let's Connect!`}
          </p>
          <a href="mailto:gaganmdes15@gmail.com" className="group flex items-center gap-3 mt-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
              <path d="M22 7L13 12.73C12.7 12.9 12.35 13 12 13C11.65 13 11.3 12.9 11 12.73L2 7M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#1A3020" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] md:text-[20px] leading-normal transition-colors duration-150 group-hover:text-[#264d32]">
              gaganmdes15@gmail.com
            </span>
          </a>
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mt-1">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/gagan-chandra-design1991/", icon: "li" },
              { label: "Instagram", href: "https://www.instagram.com/gaganchandra2191?igsh=MThlZThnbTJrYWdyYw==", icon: "ig" },
              { label: "WhatsApp", href: "https://wa.me/919643296340?text=%F0%9F%91%8B%20Hello%20Gagan%21", icon: "wa" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="contact-social-link flex w-fit items-center gap-2 font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-normal">
                <SocialIcon type={s.icon} />
                {s.label}
              </a>
            ))}
            <span className="flex items-center gap-2 font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-normal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 13a19.79 19.79 0 01-3.07-8.67A2 2 0 013.6 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 9.91a16 16 0 006.18 6.18l.91-.91a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              +91 9643 296 340
            </span>
          </div>
        </div>
        <div className="w-full max-w-[800px] border-t border-[#e8eae4]" />
      </div>
    </section>
  );
}

function SocialIcon({ type }: { type: string }) {
  if (type === "li") return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (type === "ig") return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-white w-full">
      <div className="flex flex-col items-center px-6 pt-4 pb-12 md:px-11 desk:px-20">
        <div className="w-full max-w-[800px]">
          <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[13px] leading-normal text-center">
            © 2026 Gagan Chandra. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
