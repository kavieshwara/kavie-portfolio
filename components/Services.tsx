"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";
import { fadeUp, staggerParent, EASE } from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="What I do"
          title={
            <>
              Automation that actually{" "}
              <span className="accent-text">moves the needle</span>
            </>
          }
          description="Each engagement is built to remove manual work, capture more revenue, and run without you babysitting it."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isCyan = service.accent === "cyan";
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="glass-card glow-border group relative overflow-hidden p-6 sm:p-7"
              >
                {/* Hover glow blob */}
                <div
                  className={cn(
                    "pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100",
                    isCyan ? "bg-cyan/20" : "bg-violet/20"
                  )}
                />

                <div
                  className={cn(
                    "relative mb-5 grid h-12 w-12 place-items-center rounded-xl border transition-colors",
                    isCyan
                      ? "border-cyan/30 bg-cyan/5 text-cyan"
                      : "border-violet/30 bg-violet/5 text-violet"
                  )}
                >
                  <Icon className="text-xl" />
                </div>

                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {service.outcome}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
