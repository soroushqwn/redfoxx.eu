import type { CSSProperties } from "react";
import aircall from "@/assets/logos/aircall.png";
import apify from "@/assets/logos/apify.png";
import apollo from "@/assets/logos/apollo.png";
import calendly from "@/assets/logos/calendly.png";
import claude from "@/assets/logos/claude.png";
import clay from "@/assets/logos/clay.png";
import fathom from "@/assets/logos/fathom.png";
import findymail from "@/assets/logos/findymail.png";
import googleMeet from "@/assets/logos/google-meet.png";
import hubspot from "@/assets/logos/hubspot.png";
import lemlist from "@/assets/logos/lemlist.png";
import notion from "@/assets/logos/notion.png";
import prospeo from "@/assets/logos/prospeo.png";
import salesNav from "@/assets/logos/sales-nav.png";
import teams from "@/assets/logos/teams.png";
import { useLang } from "@/i18n/LanguageContext";

// Only tools and data sources REDFOXX really uses (directly or through an enrichment
// waterfall). Add a logo here only after the owner confirmed it. No names are shown.
const logos = [
  apollo, clay, lemlist, prospeo, findymail, salesNav, hubspot,
  notion, fathom, calendly, googleMeet, teams, aircall, claude, apify,
];

// Small seeded generator: the same layout on the server and in the browser.
const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Two layouts from the same seed: a wide grid for desktop, a narrow one for phones.
const grid = (cols: number, rand: () => number) => {
  const rows = Math.ceil(logos.length / cols);
  return logos.map((_, i) => ({
    left: `${8 + ((i % cols + 0.5 + (rand() - 0.5) * 0.5) / cols) * 84}%`,
    top: `${6 + ((Math.floor(i / cols) + 0.5 + (rand() - 0.5) * 0.4) / rows) * 88}%`,
  }));
};
const wide = grid(Math.ceil(Math.sqrt(logos.length * 2.2)), seeded(7));
const narrow = grid(3, seeded(11));
const rand = seeded(23);
const items = logos.map((src, i) => ({
  src,
  style: {
    "--ld": wide[i].left,
    "--td": wide[i].top,
    "--lm": narrow[i].left,
    "--tm": narrow[i].top,
    "--dx": `${Math.round(30 + rand() * 50) * (rand() > 0.5 ? 1 : -1)}px`,
    "--dy": `${Math.round(20 + rand() * 40) * (rand() > 0.5 ? 1 : -1)}px`,
    "--rot": `${Math.round((rand() - 0.5) * 16)}deg`,
    "--tx": `${(5 + rand() * 6).toFixed(1)}s`,
    "--ty": `${(4 + rand() * 5).toFixed(1)}s`,
    "--delay": `${(-rand() * 8).toFixed(1)}s`,
    "--scale": (0.8 + rand() * 0.5).toFixed(2),
  } as CSSProperties,
}));

export const LogoMarquee = () => {
  const { t } = useLang();
  return (
    <section className="relative py-20 border-y border-border bg-card/30 overflow-hidden">
      <div className="container mb-6">
        <h2 className="mx-auto max-w-3xl text-center text-2xl md:text-4xl font-display font-semibold text-balance">
          {t.marquee.label}
        </h2>
      </div>
      <div className="container">
        <div className="relative mx-auto max-w-5xl h-[440px] md:h-[360px]" aria-hidden="true">
          {items.map((it, i) => (
            <div key={i} className="logo-cloud absolute" style={it.style}>
              <div className="logo-cloud-x">
                <div className="logo-cloud-y">
                  <img
                    src={it.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-6 md:h-11 w-auto max-w-[76px] md:max-w-[130px] object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
