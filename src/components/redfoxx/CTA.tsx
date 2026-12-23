import { ArrowRight, Mail, Phone, Linkedin } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import logoLockup from "@/assets/redfoxx-lockup.png";
import soroushPhoto from "@/assets/soroush.jpg";
import helenaPhoto from "@/assets/helena.jpg";
import { HeroGrid } from "./HeroGrid";
import { useLang } from "@/i18n/LanguageContext";
import { CALENDLY_URL } from "@/chat/config";
import { pagePath } from "@/seo/site";


export const CTA = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLang();
  const c = t.cta;

  return (
    <section ref={sectionRef} id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <HeroGrid sectionRef={sectionRef} />
      <div className="absolute inset-0 bg-gradient-ember opacity-70 pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-[0.07] mask-radial pointer-events-none" />
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-5">
            {c.eyebrow}
          </p>
          <h2 className="text-5xl md:text-7xl font-display font-semibold text-balance leading-[1]">
            {c.title1} <br className="hidden md:block" />
            <span className="gradient-text">{c.titleAccent}</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            {c.desc}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-4 text-base font-medium text-primary-foreground shadow-ember hover:scale-[1.02] transition-transform"
            >
              {c.button}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div
            className="mt-10 mx-auto max-w-2xl rounded-2xl overflow-hidden border border-border bg-white"
            style={{ minWidth: "320px", height: "580px" }}
          >
            <iframe
              // Only the date picker, in the house colours: no host panel, no event title.
              src={`${CALENDLY_URL}?embed_type=Inline&hide_gdpr_banner=1&hide_event_type_details=1&hide_landing_page_details=1&primary_color=cb0303&text_color=0e2841`}
              title={c.iframeTitle}
              width="100%"
              height="100%"
              frameBorder="0"
              loading="lazy"
              className="w-full h-full"
            />
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-base text-muted-foreground">
            <a
              href="mailto:info@redfoxx.be"
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Mail className="h-4 w-4 text-primary-glow" />
              info@redfoxx.be
            </a>
            <a
              href="tel:+32456369848"
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Phone className="h-4 w-4 text-primary-glow" />
              +32 456 36 98 48
            </a>
            <a
              href="https://www.linkedin.com/company/redfoxx/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Linkedin className="h-4 w-4 text-primary-glow" />
              {c.connectCompany}
            </a>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3 text-base text-muted-foreground">
            <a
              href="https://www.linkedin.com/in/soroush-qanawizian/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 hover:text-foreground transition-colors"
            >
              <span className="relative inline-block">
                <img
                  src={soroushPhoto}
                  alt=""
                  className="h-9 w-9 rounded-full object-cover ring-1 ring-border group-hover:ring-primary transition-all"
                />
                <Linkedin className="absolute -bottom-1 -right-1 h-3.5 w-3.5 p-0.5 rounded-full bg-background text-primary-glow" />
              </span>
              {c.connectSoroush}
            </a>
            <a
              href="https://www.linkedin.com/in/helena-m-a38414103/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 hover:text-foreground transition-colors"
            >
              <span className="relative inline-block">
                <img
                  src={helenaPhoto}
                  alt=""
                  className="h-9 w-9 rounded-full object-cover ring-1 ring-border group-hover:ring-primary transition-all"
                />
                <Linkedin className="absolute -bottom-1 -right-1 h-3.5 w-3.5 p-0.5 rounded-full bg-background text-primary-glow" />
              </span>
              {c.connectHelena}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  const { t, lang } = useLang();
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center">
          <img src={logoLockup} alt="REDFOXX Sales Solutions" className="h-40 w-auto object-contain" />
        </div>
        <div className="flex flex-col items-center gap-2 md:items-end">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <Link to={pagePath("privacy", lang)} className="text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground">
            {t.footer.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
};
