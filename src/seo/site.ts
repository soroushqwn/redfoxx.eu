// Single source of truth for pages, URLs and per-page metadata.
// Imported by the app (Seo component, language switcher) AND by vite.config.ts (sitemap).
// Keep this file free of JSX / path aliases.

export const SITE_URL = "https://redfoxx.be";
export const OG_IMAGE = `${SITE_URL}/android-chrome-512x512.png`;

export type Lang = "nl" | "en" | "fr";
export const LANGS: Lang[] = ["nl", "en", "fr"];

export const HTML_LANG: Record<Lang, string> = { nl: "nl-BE", en: "en", fr: "fr-BE" };
export const OG_LOCALE: Record<Lang, string> = { nl: "nl_BE", en: "en_GB", fr: "fr_BE" };

export type PageKey = "home" | "outbound" | "inbound" | "jobs" | "privacy";

/** Pages that exist in all three languages (get hreflang alternates). */
export const MULTILINGUAL_PAGES: PageKey[] = ["home", "outbound", "inbound", "privacy"];

const SLUG: Record<PageKey, string> = { home: "", outbound: "outbound", inbound: "inbound", jobs: "jobs", privacy: "privacy" };

/** Router path, e.g. "/", "/outbound", "/en/", "/fr/inbound". */
export const pagePath = (page: PageKey, lang: Lang = "nl"): string => {
  const prefix = lang === "nl" ? "" : `/${lang}`;
  const slug = SLUG[page];
  if (!slug) return `${prefix}/`;
  return `${prefix}/${slug}`;
};

export const pageUrl = (page: PageKey, lang: Lang = "nl") => `${SITE_URL}${pagePath(page, lang)}`;

/** Resolve a pathname to its page + language. */
export const parsePath = (pathname: string): { lang: Lang; page: PageKey | null } => {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const m = clean.match(/^\/(en|fr)(\/.*)?$/);
  const lang: Lang = m ? (m[1] as Lang) : "nl";
  const rest = (m ? m[2] : clean) || "/";
  const entry = (Object.keys(SLUG) as PageKey[]).find((k) => `/${SLUG[k]}` === rest || (SLUG[k] === "" && rest === "/"));
  return { lang, page: entry ?? null };
};

type Meta = { title: string; description: string };

export const META: Record<PageKey, Partial<Record<Lang, Meta>>> = {
  home: {
    nl: {
      title: "REDFOXX | Outbound GTM en sales voor technische B2B",
      description:
        "REDFOXX neemt je outbound go-to-market (GTM) van A tot Z over: listbuilding, bellen, mailen en afspraken in je agenda. Voor technische B2B in België.",
    },
    en: {
      title: "REDFOXX | Outbound GTM and sales for technical B2B",
      description:
        "REDFOXX takes over your outbound go-to-market (GTM) from A to Z: list building, calling, emailing and booked meetings. For technical B2B in Belgium.",
    },
    fr: {
      title: "REDFOXX | GTM outbound et ventes pour le B2B technique",
      description:
        "REDFOXX prend en charge votre go-to-market (GTM) outbound de A à Z : listes, appels, e-mails et rendez-vous. Pour le B2B technique en Belgique.",
    },
  },
  outbound: {
    nl: {
      title: "Outbound GTM en sales uitbesteden in België | REDFOXX",
      description:
        "Outbound GTM voor technische B2B: REDFOXX bouwt je lijst, belt en mailt je prospects en boekt gekwalificeerde afspraken. Van A tot Z uitbesteed.",
    },
    en: {
      title: "Outsource outbound GTM and sales in Belgium | REDFOXX",
      description:
        "Outbound GTM for technical B2B: REDFOXX builds your list, calls and emails your prospects and books qualified meetings. Outsourced from A to Z.",
    },
    fr: {
      title: "Externaliser GTM outbound et ventes en Belgique | REDFOXX",
      description:
        "GTM outbound pour le B2B technique : REDFOXX construit votre liste, appelle et écrit à vos prospects et fixe des rendez-vous qualifiés. De A à Z.",
    },
  },
  inbound: {
    nl: {
      title: "Inbound lead management uitbesteden | REDFOXX",
      description:
        "Leads blijven te lang liggen? REDFOXX volgt prijsaanvragen, downloads en vragen snel op, kwalificeert en plant demo's in jouw agenda.",
    },
    en: {
      title: "Outsource inbound lead management | REDFOXX",
      description:
        "Leads sitting too long? REDFOXX follows up price requests, downloads and questions fast, qualifies them and books demos in your calendar.",
    },
    fr: {
      title: "Externaliser la gestion des leads inbound | REDFOXX",
      description:
        "Vos leads attendent trop longtemps ? REDFOXX traite rapidement demandes de prix, téléchargements et questions, qualifie et planifie des démos.",
    },
  },
  jobs: {
    nl: {
      title: "Business Development Representative (BDR) — Jobs bij REDFOXX",
      description:
        "REDFOXX zoekt een Business Development Representative (BDR) voor B2B outbound sales in Aarschot. Cold calling, e-mail en LinkedIn voor technische B2B-klanten.",
    },
  },
  privacy: {
    nl: { title: "Privacyverklaring | REDFOXX", description: "Hoe REDFOXX omgaat met persoonsgegevens: welke gegevens, waarom, hoe lang en welke rechten je hebt." },
    en: { title: "Privacy statement | REDFOXX", description: "How REDFOXX handles personal data: which data, why, for how long and what rights you have." },
    fr: { title: "Déclaration de confidentialité | REDFOXX", description: "Comment REDFOXX traite les données personnelles : quelles données, pourquoi, combien de temps et vos droits." },
  },
};

/** Every pre-rendered, indexable route. Used for SSG and sitemap generation. */
export const ALL_ROUTES: { page: PageKey; lang: Lang; path: string }[] = [
  ...MULTILINGUAL_PAGES.flatMap((page) => LANGS.map((lang) => ({ page, lang, path: pagePath(page, lang) }))),
  { page: "jobs", lang: "nl", path: pagePath("jobs", "nl") },
];

export const buildSitemap = (lastmod: string) => {
  // /outbound redirects to the home page, so it is left out of the sitemap.
  const urls = ALL_ROUTES.filter((r) => r.page !== "outbound").map(({ page, lang }) => {
    const alts = MULTILINGUAL_PAGES.includes(page)
      ? [
          ...LANGS.map(
            (l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${pageUrl(page, l)}"/>`,
          ),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(page, "nl")}"/>`,
        ].join("\n")
      : "";
    return `  <url>\n    <loc>${pageUrl(page, lang)}</loc>\n    <lastmod>${lastmod}</lastmod>${alts ? `\n${alts}` : ""}\n  </url>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
};
