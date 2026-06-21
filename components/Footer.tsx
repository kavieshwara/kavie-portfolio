"use client";

import { FaWhatsapp, FaEnvelope, FaArrowUp } from "react-icons/fa6";
import { site, WHATSAPP_LINK, MAIL_LINK } from "@/lib/site";
import { navLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-ink-900/60">
      <div className="section-shell py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          {/* Brand */}
          <div className="max-w-xs text-center md:text-left">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03]">
                <span className="font-display text-base font-bold accent-text">
                  K
                </span>
              </span>
              <span className="font-display text-sm font-semibold">
                {site.shortName}
                <span className="text-white/40"> · {site.company}</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              {site.oneLiner}
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-cyan/40 hover:text-cyan"
            >
              <FaWhatsapp />
            </a>
            <a
              href={MAIL_LINK}
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-violet/40 hover:text-violet"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>
            © {year} {site.name}. Built with Next.js, Tailwind & R3F.
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 text-white/50 transition-colors hover:text-white"
          >
            Back to top <FaArrowUp className="text-[10px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
