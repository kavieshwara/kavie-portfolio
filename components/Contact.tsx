"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPaperPlane,
  FaCircleCheck,
  FaCircleExclamation,
} from "react-icons/fa6";
import { site, WHATSAPP_LINK, MAIL_LINK } from "@/lib/site";
import { Reveal, EASE } from "./Reveal";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/5 blur-[120px]" />

      <div className="section-shell">
        <Reveal className="text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-6 bg-gradient-to-r from-cyan to-violet" />
            Contact
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Let&apos;s build{" "}
            <span className="accent-text">something.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/60">
            Tell me what you want to automate. I usually reply within a few
            hours.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Contact channels */}
          <Reveal className="flex flex-col gap-4">
            <ChannelCard
              href={WHATSAPP_LINK}
              external
              icon={<FaWhatsapp className="text-xl" />}
              label="WhatsApp"
              value={`+${site.whatsappIntl}`}
              accent="cyan"
              note="Fastest — usually replies within hours"
            />
            <ChannelCard
              href={MAIL_LINK}
              external
              icon={<FaEnvelope className="text-xl" />}
              label="Email"
              value={site.email}
              accent="violet"
              note="For longer briefs & RFPs"
            />
            <div className="glass-card mt-1 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                Based in
              </p>
              <p className="mt-1.5 text-sm font-medium text-white/80">
                {site.location}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-white/50">
                Working with founders & teams worldwide — fully remote, async
                friendly.
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="glass-card glow-border flex flex-col gap-4 p-6 sm:p-7"
            >
              <Field label="Name">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="input"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="input"
                />
              </Field>
              <Field label="Message">
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="What do you want to automate?"
                  className="input resize-none"
                />
              </Field>

              <button
                type="submit"
                disabled={status === "loading"}
                className="group mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan px-5 py-3.5 text-sm font-semibold text-ink-900 transition-all hover:scale-[1.02] hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-900/30 border-t-ink-900" />
                    Sending…
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="transition-transform group-hover:translate-x-0.5" />
                    Send message
                  </>
                )}
              </button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="flex items-center gap-2 rounded-lg border border-cyan/30 bg-cyan/10 px-3 py-2 text-sm text-cyan"
                  >
                    <FaCircleCheck /> Thanks! I&apos;ll get back to you shortly.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
                  >
                    <FaCircleExclamation /> Something went wrong. Try WhatsApp
                    instead.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>

      {/* Local input styling */}
      <style jsx>{`
        :global(.input) {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
          padding: 0.7rem 0.9rem;
          font-size: 0.9rem;
          color: #fff;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        :global(.input::placeholder) {
          color: rgba(255, 255, 255, 0.35);
        }
        :global(.input:focus) {
          border-color: rgba(0, 240, 255, 0.5);
          box-shadow: 0 0 0 3px rgba(0, 240, 255, 0.12);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-white/50">
        {label}
      </span>
      {children}
    </label>
  );
}

function ChannelCard({
  href,
  external,
  icon,
  label,
  value,
  note,
  accent,
}: {
  href: string;
  external?: boolean;
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
  accent: "cyan" | "violet";
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="glass-card glow-border group flex items-center gap-4 p-5 transition-transform hover:scale-[1.02]"
    >
      <span
        className={
          "grid h-12 w-12 shrink-0 place-items-center rounded-xl border " +
          (accent === "cyan"
            ? "border-cyan/30 bg-cyan/5 text-cyan"
            : "border-violet/30 bg-violet/5 text-violet")
        }
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs uppercase tracking-wider text-white/40">
          {label}
        </span>
        <span className="block truncate text-sm font-semibold text-white/90">
          {value}
        </span>
        <span className="block text-xs text-white/45">{note}</span>
      </span>
    </a>
  );
}
