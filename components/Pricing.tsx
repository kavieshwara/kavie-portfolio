"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaArrowRight, FaBolt } from "react-icons/fa6";
import { WHATSAPP_LINK } from "@/lib/site";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";
import { Reveal, EASE } from "./Reveal";

const voiceFeatures = [
  "One-time ₹20,000 setup fee",
  "2 months of free support included",
  "Automated cold calling & support",
  "Custom voice + script tuning",
];

const customFeatures = [
  "WhatsApp bots & CRM automation",
  "Web development & integrations",
  "Cold outreach + digital marketing",
  "Quote tailored to your scope",
];

export default function Pricing() {
  const [billing, setBilling] = useState<"voice" | "custom">("voice");

  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Simple, transparent{" "}
              <span className="accent-text">engagements</span>
            </>
          }
          description="Start with a packaged AI Voice Agent, or get a custom quote for the rest of the stack."
        />

        {/* Toggle */}
        <Reveal className="mt-10 flex justify-center">
          <div className="inline-flex items-center rounded-2xl border border-white/10 bg-white/[0.03] p-1 backdrop-blur">
            <ToggleBtn
              active={billing === "voice"}
              onClick={() => setBilling("voice")}
            >
              AI Voice Agent
            </ToggleBtn>
            <ToggleBtn
              active={billing === "custom"}
              onClick={() => setBilling("custom")}
            >
              Other Services
            </ToggleBtn>
          </div>
        </Reveal>

        {/* Card */}
        <div className="mx-auto mt-10 max-w-xl">
          {billing === "voice" ? (
            <PriceCard
              key="voice"
              tag="Most popular"
              accent="cyan"
              title="AI Voice Agent"
              price="₹20,000"
              cadence="one-time setup"
              sub="then ₹1.7 / min running cost"
              features={voiceFeatures}
              cta="Book the setup"
              href={WHATSAPP_LINK}
            />
          ) : (
            <PriceCard
              key="custom"
              tag="Scoped to you"
              accent="violet"
              title="Custom Build"
              price="Custom"
              cadence="quote based on scope"
              sub="WhatsApp bots · CRM · outreach · web · marketing"
              features={customFeatures}
              cta="Get a Quote"
              href={WHATSAPP_LINK}
            />
          )}
        </div>

        <p className="mx-auto mt-6 max-w-md text-center text-xs text-white/40">
          All engagements include a discovery call, documentation, and a clear
          timeline before any work begins.
        </p>
      </div>
    </section>
  );
}

function ToggleBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
        active ? "text-ink-900" : "text-white/70 hover:text-white"
      )}
    >
      {active && (
        <motion.span
          layoutId="pricing-toggle"
          className="absolute inset-0 rounded-xl bg-cyan"
          transition={{ duration: 0.3, ease: EASE }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

function PriceCard({
  tag,
  accent,
  title,
  price,
  cadence,
  sub,
  features,
  cta,
  href,
}: {
  tag: string;
  accent: "cyan" | "violet";
  title: string;
  price: string;
  cadence: string;
  sub: string;
  features: string[];
  cta: string;
  href: string;
}) {
  const isCyan = accent === "cyan";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={cn(
        "glass-card glow-border relative overflow-hidden p-8",
        isCyan ? "glow-cyan" : "glow-violet"
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-25 blur-3xl",
          isCyan ? "bg-cyan" : "bg-violet"
        )}
      />

      <div className="relative">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
            isCyan
              ? "border-cyan/30 bg-cyan/10 text-cyan"
              : "border-violet/30 bg-violet/10 text-violet"
          )}
        >
          <FaBolt /> {tag}
        </span>

        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
          {title}
        </h3>

        <div className="mt-4 flex items-end gap-2">
          <span className="font-display text-5xl font-bold tracking-tight">
            {price}
          </span>
          <span className="pb-1 text-sm text-white/50">{cadence}</span>
        </div>
        <p className="mt-1 text-sm text-white/55">{sub}</p>

        <ul className="mt-6 space-y-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-white/75">
              <span
                className={cn(
                  "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border",
                  isCyan
                    ? "border-cyan/30 bg-cyan/10 text-cyan"
                    : "border-violet/30 bg-violet/10 text-violet"
                )}
              >
                <FaCheck className="text-[10px]" />
              </span>
              {f}
            </li>
          ))}
        </ul>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all hover:scale-[1.02]",
            isCyan
              ? "bg-cyan text-ink-900 hover:shadow-glow"
              : "bg-violet text-white hover:shadow-glow-violet"
          )}
        >
          {cta}
          <FaArrowRight className="transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.div>
  );
}
