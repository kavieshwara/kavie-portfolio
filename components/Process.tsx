"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { processSteps } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import { fadeUp, staggerParent } from "./Reveal";

export default function Process() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Progress along the horizontal (desktop) / vertical (mobile) track
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="How we'll work"
          title={
            <>
              A clear path from{" "}
              <span className="accent-text">idea to autopilot</span>
            </>
          }
          description="No vague timelines, no black boxes. Four predictable stages with weekly visibility."
        />

        <div ref={trackRef} className="relative mt-16">
          {/* Track + animated progress line */}
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              style={{ scaleY }}
              className="origin-top absolute inset-0 bg-gradient-to-b from-cyan via-cyan to-violet"
            />
          </div>

          <motion.ol
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-10 md:gap-16"
          >
            {processSteps.map((s, i) => {
              const isRight = i % 2 === 1;
              return (
                <motion.li
                  key={s.step}
                  variants={fadeUp}
                  className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12"
                >
                  {/* Node dot */}
                  <span className="absolute left-[19px] top-1 z-10 grid h-4 w-4 place-items-center rounded-full border-2 border-cyan bg-ink-900 md:left-1/2 md:-translate-x-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  </span>

                  {/* Card — alternates sides on desktop */}
                  <div
                    className={[
                      "pl-12 md:pl-0",
                      isRight
                        ? "md:col-start-2 md:pl-12"
                        : "md:col-start-1 md:text-right md:pr-12",
                    ].join(" ")}
                  >
                    <div className="glass-card glow-border inline-block w-full p-6">
                      <span className="font-display text-3xl font-bold text-white/15">
                        {s.step}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/60">
                        {s.detail}
                      </p>
                    </div>
                  </div>

                  {/* Empty cell on the opposite side (desktop only) */}
                  <div className="hidden md:block" />
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
