import { useRef, type CSSProperties, type PointerEvent } from "react";
import { useLang } from "@/i18n/LanguageContext";

// Icons of the data sources and tools behind the list building. They live in /public/sources
// under neutral names on purpose (no names are shown on the site); which file is which
// provider is documented outside the repository. Add an icon only after the owner confirmed it.
const FILES = [
  "001.webp", "002.webp", "003.webp", "004.webp", "005.webp", "006.webp", "007.webp", "008.webp", "009.webp", "010.webp",
  "011.webp", "012.webp", "013.webp", "014.webp", "015.webp", "016.webp", "017.webp", "018.webp", "019.webp", "020.webp",
  "021.webp", "022.webp", "023.webp", "024.webp", "025.webp", "026.webp", "027.webp", "028.webp", "029.webp", "030.webp",
  "031.webp", "032.webp", "033.webp", "034.webp", "035.svg", "036.webp", "037.webp", "038.webp", "039.webp", "040.webp",
  "041.webp", "042.webp", "043.webp", "044.webp", "045.webp", "046.webp", "047.webp", "048.svg", "049.webp", "050.webp",
  "051.webp", "052.webp", "053.webp", "054.webp", "055.webp", "056.webp", "057.webp", "058.webp", "059.webp", "060.webp",
  "061.webp", "062.webp", "063.webp", "064.svg", "065.webp", "066.webp", "067.webp", "068.webp", "069.webp", "070.webp",
  "071.webp", "072.webp", "073.webp", "074.webp", "075.webp", "076.svg", "077.webp", "078.webp", "079.webp", "080.webp",
  "081.webp", "082.webp", "083.webp", "084.webp", "085.svg", "086.webp", "087.webp", "088.webp", "089.webp", "090.webp",
  "091.webp", "092.webp", "093.webp", "094.webp", "095.webp", "096.webp", "097.webp", "098.webp", "099.webp", "100.webp",
  "101.webp", "102.webp", "103.webp", "104.webp", "105.webp",
];
/** How many icons a phone shows; the rest only appear from tablet size up. */
const PHONE_COUNT = 48;
/** How many icons a tablet or small laptop shows (the full set needs 1280px). */
const MID_COUNT = 72;

// Small seeded generator: the same layout on the server and in the browser.
const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// A jittered grid: icons start evenly spread and then drift, so the band looks busy but stays legible.
// Positions are fractions (0..1) of the band's width and height.
const grid = (count: number, cols: number, rand: () => number) => {
  const rows = Math.ceil(count / cols);
  return Array.from({ length: count }, (_, i) => ({
    x: 0.02 + ((i % cols + 0.5 + (rand() - 0.5) * 0.3) / cols) * 0.96,
    y: 0.08 + ((Math.floor(i / cols) + 0.5 + (rand() - 0.5) * 0.3) / rows) * 0.84,
  }));
};
const pct = (n: number) => `${(n * 100).toFixed(2)}%`;
const wide = grid(FILES.length, 27, seeded(7));
const mid = grid(MID_COUNT, 18, seeded(5));
const narrow = grid(PHONE_COUNT, 8, seeded(11));
const rand = seeded(23);
const items = FILES.map((file, i) => ({
  file,
  show: i < PHONE_COUNT ? "" : i < MID_COUNT ? "hidden md:block" : "hidden xl:block",
  style: {
    "--ld": pct(wide[i].x),
    "--td": pct(wide[i].y),
    "--lt": pct(mid[i % MID_COUNT].x),
    "--tt": pct(mid[i % MID_COUNT].y),
    "--lm": pct(narrow[i % PHONE_COUNT].x),
    "--tm": pct(narrow[i % PHONE_COUNT].y),
    // small drifts that stay inside the icon's own cell, so icons never cross each other
    "--dx": `${Math.round(5 + rand() * 6) * (rand() > 0.5 ? 1 : -1)}px`,
    "--dy": `${Math.round(4 + rand() * 6) * (rand() > 0.5 ? 1 : -1)}px`,
    "--rot": `${Math.round((rand() - 0.5) * 8)}deg`,
    "--tx": `${(6 + rand() * 7).toFixed(1)}s`,
    "--ty": `${(4 + rand() * 5).toFixed(1)}s`,
    "--delay": `${(-rand() * 8).toFixed(1)}s`,
    "--scale": (0.9 + rand() * 0.2).toFixed(2),
  } as CSSProperties,
}));

const REACH = 130; // px around the pointer in which icons move away
const PUSH = 26; // px an icon right under the pointer is pushed

export const LogoMarquee = () => {
  const { t } = useLang();
  const band = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // Icons step aside for the mouse. Mouse only (no touch), and not when the visitor asked for less motion.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !band.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = band.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const layout = window.matchMedia("(min-width: 1280px)").matches
        ? wide
        : window.matchMedia("(min-width: 768px)").matches
          ? mid
          : narrow;
      el.querySelectorAll<HTMLElement>(".logo-cloud").forEach((node, i) => {
        const p = layout[i % layout.length];
        const dx = r.left + p.x * r.width - clientX;
        const dy = r.top + p.y * r.height - clientY;
        const d = Math.hypot(dx, dy);
        if (d < REACH && d > 0) {
          const k = ((1 - d / REACH) * PUSH) / d;
          node.style.setProperty("--px", `${(dx * k).toFixed(1)}px`);
          node.style.setProperty("--py", `${(dy * k).toFixed(1)}px`);
        } else if (node.style.getPropertyValue("--px")) {
          node.style.removeProperty("--px");
          node.style.removeProperty("--py");
        }
      });
    });
  };
  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    band.current?.querySelectorAll<HTMLElement>(".logo-cloud").forEach((node) => {
      node.style.removeProperty("--px");
      node.style.removeProperty("--py");
    });
  };

  return (
    <section className="relative py-16 md:py-20 border-y border-border bg-card/30 overflow-hidden">
      <div className="container mb-6">
        <h2 className="mx-auto max-w-3xl text-center text-2xl md:text-4xl font-display font-semibold text-balance">
          {t.marquee.label}
        </h2>
      </div>
      <div
        ref={band}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative w-full h-[300px] md:h-[270px]"
        aria-hidden="true"
      >
        {items.map((it) => (
          <div key={it.file} className={`logo-cloud absolute ${it.show}`} style={it.style}>
            <div className="logo-cloud-x">
              <div className="logo-cloud-y">
                <img
                  src={`/sources/${it.file}`}
                  alt=""
                  width={28}
                  height={28}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-6 w-6 md:h-7 md:w-7 rounded-[7px] object-contain"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
