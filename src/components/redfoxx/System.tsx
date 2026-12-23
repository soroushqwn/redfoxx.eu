import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";

export const System = () => {
  const { t } = useLang();
  const s = t.system;
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 60%", "end 55%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const progress = useTransform(reduced ? scrollYProgress : smooth, (v) => v);
  return (
    <section id="system" className="relative py-24 md:py-32 bg-card/30 border-y border-border overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.08]" />
      <div className="container relative">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-4">
            {s.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-balance">
            {s.title1} <span className="gradient-text">{s.titleAccent}</span>{s.title2}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            {s.desc}
          </p>
        </div>

        <div ref={track} className="relative">
          {/* the rail, and a red line that fills as the visitor scrolls through the steps */}
          <div className="absolute left-4 md:left-[140px] top-3 bottom-3 w-px bg-border" />
          <motion.div
            style={{ scaleY: progress }}
            className="absolute left-4 md:left-[140px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-primary to-primary-glow"
          />

          <div className="space-y-10">
            {s.steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial="rest"
                whileInView="active"
                viewport={{ once: false, margin: "-45% 0px -45% 0px" }}
                className="relative grid md:grid-cols-[140px_1fr] gap-6 md:gap-10"
              >
                <div className="relative pl-10 md:pl-0">
                  <motion.span
                    variants={{ rest: { scale: 1 }, active: { scale: 1.2 } }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute left-0 md:left-auto md:right-[-17px] top-1.5 h-8 w-8 rounded-full bg-background border-2 border-primary/60 flex items-center justify-center"
                  >
                    <motion.span
                      variants={{ rest: { scale: 1, opacity: 0.5 }, active: { scale: 1.8, opacity: 1 } }}
                      className="h-2 w-2 rounded-full bg-primary shadow-ember"
                    />
                  </motion.span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    {step.step}
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="pl-10 md:pl-10"
                >
                  <motion.div
                    variants={{ rest: { opacity: 0.55 }, active: { opacity: 1 } }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl md:text-2xl font-display font-semibold">{step.title}</h3>
                    <p className="mt-2 text-muted-foreground max-w-2xl">{step.desc}</p>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mt-16 text-center text-sm text-muted-foreground">
          {t.services.footer1} <span className="text-foreground">{t.services.footer2}</span>
        </p>
      </div>
    </section>
  );
};
