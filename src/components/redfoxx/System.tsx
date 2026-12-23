import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

export const System = () => {
  const { t } = useLang();
  const s = t.system;
  return (
    <section id="system" className="relative py-24 md:py-32 bg-card/30 border-y border-border overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.08]" />
      <div className="container relative">
        <div className="max-w-2xl mb-10">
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

        <details className="group">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:border-primary/40 transition-colors [&::-webkit-details-marker]:hidden">
            {s.toggle}
            <ChevronDown className="h-4 w-4 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
        <div className="relative mt-12">
          <div className="absolute left-4 md:left-[140px] top-3 bottom-3 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />

          <div className="space-y-10">
            {s.steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative grid md:grid-cols-[140px_1fr] gap-6 md:gap-10"
              >
                <div className="relative pl-10 md:pl-0">
                  <span className="absolute left-0 md:left-auto md:right-[-17px] top-1.5 h-8 w-8 rounded-full bg-background border-2 border-primary/60 flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-primary shadow-ember" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    {step.step}
                  </span>
                </div>

                <div className="pl-10 md:pl-10">
                  <h3 className="text-xl md:text-2xl font-display font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground max-w-2xl">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        </details>

        <p className="mt-16 text-center text-sm text-muted-foreground">
          {t.services.footer1} <span className="text-foreground">{t.services.footer2}</span>
        </p>
      </div>
    </section>
  );
};
