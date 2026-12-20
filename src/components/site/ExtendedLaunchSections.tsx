import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  CheckCircle2,
  Dumbbell,
  FlaskConical,
  HeartHandshake,
  Leaf,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/data/products";

const SCOOP_SPECS = [
  {
    id: "protein",
    label: "Protein",
    amount: "24g",
    pct: 80,
    color: "#FF5E1E",
    role: "Pure Whey Isolate + Concentrate",
    detail:
      "Fast-absorbing intact dairy protein designed to kickstart muscle protein synthesis within 30–45 minutes post-training.",
    badge: "GOLD STANDARD",
  },
  {
    id: "bcaa",
    label: "BCAAs",
    amount: "5.5g",
    pct: 62,
    color: "#C7F94B",
    role: "Leucine, Isoleucine & Valine",
    detail:
      "Naturally occurring branched-chain amino acids — never artificially spiked with cheap free-form glycine or taurine.",
    badge: "ZERO SPIKING",
  },
  {
    id: "glutamine",
    label: "Glutamine",
    amount: "4.0g",
    pct: 48,
    color: "#38BDF8",
    role: "Recovery & Gut Support",
    detail:
      "Helps protect lean muscle tissue during heavy training blocks and supports faster bounce-back between gym days.",
    badge: "RECOVERY",
  },
  {
    id: "sugar",
    label: "Sugar",
    amount: "<1g",
    pct: 8,
    color: "#FFD13B",
    role: "Clean Lean Profile",
    detail:
      "Zero sucrose dumps or bloated filler sugars — clean taste without crashing your daily calorie goals.",
    badge: "CLEAN FUEL",
  },
  {
    id: "fillers",
    label: "Fillers",
    amount: "0g",
    pct: 0,
    color: "#FF6EA1",
    role: "No Hidden Junk",
    detail:
      "Zero banned substances, zero heavy metal failures, and full batch traceability printed on every single tub.",
    badge: "PURE 0%",
  },
];

const COMPARE_ROWS = [
  ["Independent NABL Batch Certificate", true, false],
  ["Zero Amino Spiking Verified", true, false],
  ["Heavy Metal & Microbial Screening", true, false],
  ["2-Minute Beginner Fit Guide", true, false],
  ["10-Day Doorstep Pickup Returns", true, false],
  ["Full Ingredient Breakdown On Page", true, false],
  ["Free Express Shipping Over ₹999", true, true],
];

const GEAR_SPECS = [
  {
    slug: "bowflex-selecttech-552-adjustable",
    title: "SelectTech 552",
    kicker: "15-IN-1 PRECISION DIAL",
    color: "#38BDF8",
    specs: [
      ["Weight Range", "2.5 – 24 kg"],
      ["Increments", "15 Dial Settings"],
      ["Footprint", "1.5 sq ft"],
    ],
  },
  {
    slug: "rogue-rubber-hex-dumbbells-pair",
    title: "Hex Dumbbell Pair",
    kicker: "CAST IRON · ANTI-ROLL",
    color: "#FFD13B",
    specs: [
      ["Core", "Solid Cast Iron"],
      ["Coating", "Low-Odor Rubber"],
      ["Grip", "Knurled Chrome"],
    ],
  },
  {
    slug: "manduka-pro-yoga-mat-6mm",
    title: "Manduka Pro 6mm",
    kicker: "CLOSED-CELL CUSHION",
    color: "#C7F94B",
    specs: [
      ["Thickness", "6mm High Density"],
      ["Surface", "Sweat-Proof Grip"],
      ["Lifespan", "Built For Years"],
    ],
  },
  {
    slug: "harbinger-pro-wristwrap-gloves",
    title: "Pro WristWrap Gloves",
    kicker: "JOINT LOCK SUPPORT",
    color: "#FF6EA1",
    specs: [
      ["Palm", "Dual-Layer Leather"],
      ["Support", "Integrated Wrap"],
      ["Fit", "Breathable Mesh"],
    ],
  },
];

const LAB_TABS = [
  {
    id: "purity",
    label: "Protein Purity",
    color: "#C7F94B",
    rows: [
      { param: "Protein (Dry Basis)", claimed: "24.0 g", found: "24.3 g", pass: true },
      { param: "Nitrogen Spiking Check", claimed: "Negative", found: "Negative", pass: true },
      { param: "Total BCAAs / Serving", claimed: "5.5 g", found: "5.6 g", pass: true },
      { param: "Sugar Content", claimed: "≤ 1.0 g", found: "0.8 g", pass: true },
    ],
  },
  {
    id: "metals",
    label: "Heavy Metals",
    color: "#38BDF8",
    rows: [
      { param: "Lead (Pb)", claimed: "< 1.0 ppm", found: "Not Detected", pass: true },
      { param: "Arsenic (As)", claimed: "< 0.5 ppm", found: "Not Detected", pass: true },
      { param: "Cadmium (Cd)", claimed: "< 0.5 ppm", found: "0.02 ppm", pass: true },
      { param: "Mercury (Hg)", claimed: "< 0.1 ppm", found: "Not Detected", pass: true },
    ],
  },
  {
    id: "microbial",
    label: "Safety & Hygiene",
    color: "#FFD13B",
    rows: [
      { param: "Total Plate Count", claimed: "< 10,000 cfu/g", found: "140 cfu/g", pass: true },
      { param: "Yeast & Mold", claimed: "< 100 cfu/g", found: "< 10 cfu/g", pass: true },
      { param: "E. Coli", claimed: "Absent / 10g", found: "Absent", pass: true },
      { param: "Salmonella", claimed: "Absent / 25g", found: "Absent", pass: true },
    ],
  },
];

const REVIEWS = [
  {
    name: "Aarav M.",
    city: "Bengaluru",
    tag: "BEGINNER",
    color: "#C7F94B",
    quote:
      "I had zero clue what protein to buy. The 2-minute quiz picked ON Whey and literally showed me the lab report before checkout. Zero clumps, zero stomach issues.",
  },
  {
    name: "Priya S.",
    city: "Mumbai",
    tag: "YOGA PRO",
    color: "#FF6EA1",
    quote:
      "My Manduka mat arrived in 2 days and my knees finally stopped hurting during long flows. Packaging looked insane too.",
  },
  {
    name: "Rohan K.",
    city: "Delhi NCR",
    tag: "LIFTER",
    color: "#38BDF8",
    quote:
      "Switched to Creapure here after checking the NABL CoA. Huge difference in rep strength by week three.",
  },
  {
    name: "Neha T.",
    city: "Pune",
    tag: "VEG FRIENDLY",
    color: "#FFD13B",
    quote:
      "As a vegetarian hitting protein goals used to feel impossible. Fast&Up plant isolate from D&S tastes clean and mixes smoothly.",
  },
  {
    name: "Karthik R.",
    city: "Hyderabad",
    tag: "HOME GYM",
    color: "#FF5E1E",
    dark: false,
    quote:
      "Replaced an entire rack in my bedroom with the SelectTech 552 pair. Click, dial, lift. Best purchase of the year.",
  },
  {
    name: "Simran D.",
    city: "Chandigarh",
    tag: "EASY RETURN",
    color: "#34D399",
    quote:
      "Ordered gloves one size too small. Doorstep pickup happened in 24 hours and the replacement showed up right after. Smooth like Amazon.",
  },
];

const GUARANTEES = [
  [Award, "FSSAI Licensed", "100% compliant Indian nutrition standards", "#FFD13B"],
  [Lock, "Tamper-Proof Seals", "Direct-from-brand sealed inventory only", "#38BDF8"],
  [Leaf, "Veg & Vegan Friendly", "Clear diet tags on every single product", "#C7F94B"],
  [RotateCcw, "10-Day Doorstep Pickup", "No awkward calls, no surprise fees", "#FF6EA1"],
  [Truck, "Tracked Express Shipping", "Free across India on orders over ₹999", "#34D399"],
  [HeartHandshake, "Beginners Welcome", "Plain-English guides with zero ego", "#FF5E1E"],
];

export function ExtendedLaunchSections() {
  const reduced = useReducedMotion() ?? false;
  const [scoopIdx, setScoopIdx] = useState(0);
  const [labTabIdx, setLabTabIdx] = useState(0);

  const scoop = SCOOP_SPECS[scoopIdx];
  const labTab = LAB_TABS[labTabIdx];

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* CHAPTER A — Inside Every Scoop (Apple Chip Cutaway Style) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="inline-flex -rotate-2 items-center gap-1.5 rounded-full border-2 border-stone-950 bg-[#C7F94B] px-4 py-1 text-xs font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
            <Zap className="size-3.5" /> Deep Spec Breakdown
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.88] text-stone-950 sm:text-6xl">
            Inside Every Single Scoop.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-stone-700 sm:text-base">
            Tap a nutrient to inspect what actually powers your recovery — down to
            the tenth of a gram.
          </p>
        </div>

        <div className="grid min-w-0 gap-6 overflow-hidden rounded-[2rem] border-[3px] border-stone-950 bg-[#12100E] p-4 text-white shadow-[6px_6px_0_0_#111] sm:gap-8 sm:rounded-[2.4rem] sm:p-8 sm:shadow-[12px_12px_0_0_#111] lg:grid-cols-12 lg:p-10">
          {/* Interactive Selector Stack */}
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
            {SCOOP_SPECS.map((s, idx) => {
              const active = idx === scoopIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScoopIdx(idx)}
                  style={active ? { backgroundColor: s.color } : undefined}
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border-[3px] px-4 py-3.5 text-left transition-all ${
                    active
                      ? "border-stone-950 text-stone-950 shadow-[5px_5px_0_0_#000] -translate-y-0.5"
                      : "border-white/15 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
                  }`}
                >
                  <div>
                    <p className="font-display text-xl font-black uppercase leading-none">
                      {s.label}
                    </p>
                    <p className={`mt-0.5 text-[11px] font-semibold ${active ? "text-stone-900/80" : "text-stone-400"}`}>
                      {s.role}
                    </p>
                  </div>
                  <span className="font-display text-2xl font-black">
                    {s.amount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Macro Stage */}
          <div className="flex min-w-0 flex-col justify-between rounded-[1.6rem] border-[3px] border-stone-950 bg-[#1C1917] p-5 sm:rounded-[2rem] sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={scoop.id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
              >
                <span
                  style={{ backgroundColor: scoop.color }}
                  className="inline-block -rotate-2 rounded-full border-2 border-stone-950 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-stone-950 shadow-[2px_2px_0_0_#000]"
                >
                  {scoop.badge}
                </span>

                <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                  <h3 className="font-display text-5xl font-black uppercase leading-none sm:text-7xl">
                    {scoop.amount}
                  </h3>
                  <p className="font-display text-2xl font-black uppercase text-stone-300">
                    {scoop.label}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
                  {scoop.detail}
                </p>

                {/* Animated Meter Bar */}
                <div className="mt-7">
                  <div className="mb-2 flex justify-between text-[11px] font-bold uppercase tracking-wider text-stone-400">
                    <span>Per 30g Serving Share</span>
                    <span style={{ color: scoop.color }}>{scoop.pct}%</span>
                  </div>
                  <div className="h-5 w-full overflow-hidden rounded-full border-2 border-stone-950 bg-black/60 p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(scoop.pct, 4)}%` }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      style={{ backgroundColor: scoop.color }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-300">
                <CheckCircle2 className="size-4 text-[#C7F94B]" />
                Lab Verified Per Batch
              </span>
              <Link
                to="/certificates"
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#C7F94B] hover:underline"
              >
                Inspect Real CoA <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER B — D&S vs Random Market Tubs (Apple Compare Matrix) */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="inline-block rotate-1 rounded-full border-2 border-stone-950 bg-[#FF6EA1] px-4 py-1 text-xs font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
            Side-By-Side Proof
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.88] text-stone-950 sm:text-6xl">
            Why We Beat Random Tubs.
          </h2>
        </div>

        <div className="overflow-hidden rounded-[1.8rem] border-[3px] border-stone-950 bg-white shadow-[6px_6px_0_0_#111] sm:rounded-[2rem] sm:shadow-[10px_10px_0_0_#111]">
          <div className="grid grid-cols-12 border-b-[3px] border-stone-950 bg-stone-950 px-4 py-4 text-xs font-black uppercase tracking-wider text-white sm:px-6 sm:text-sm">
            <div className="col-span-6 sm:col-span-7">Standard</div>
            <div className="col-span-3 text-center text-[#C7F94B] sm:col-span-2">D&amp;S</div>
            <div className="col-span-3 text-center text-stone-400">Random</div>
          </div>

          {COMPARE_ROWS.map(([label, dsHas, otherHas], i) => (
            <motion.div
              key={label as string}
              initial={reduced ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-12 items-center border-b-2 border-stone-950/10 px-4 py-4 last:border-b-0 sm:px-6"
            >
              <div className="col-span-6 pr-2 text-xs font-bold text-stone-900 sm:col-span-7 sm:text-sm">
                {label as string}
              </div>
              <div className="col-span-3 flex justify-center sm:col-span-2">
                <span className="grid size-8 place-items-center rounded-full border-2 border-stone-950 bg-[#C7F94B] text-stone-950 shadow-[2px_2px_0_0_#111]">
                  {dsHas ? <Check className="size-4 stroke-[3]" /> : <X className="size-4 stroke-[3]" />}
                </span>
              </div>
              <div className="col-span-3 flex justify-center">
                <span
                  className={`grid size-8 place-items-center rounded-full border-2 border-stone-950 shadow-[2px_2px_0_0_#111] ${
                    otherHas ? "bg-[#FFD13B] text-stone-950" : "bg-stone-200 text-stone-500"
                  }`}
                >
                  {otherHas ? <Check className="size-4 stroke-[3]" /> : <X className="size-4 stroke-[3]" />}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CHAPTER C — Gear Engineered For Real Rooms */}
      <section className="border-y-[3px] border-stone-950 bg-[#110F0E] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex -rotate-2 items-center gap-1.5 rounded-full border-2 border-stone-950 bg-[#38BDF8] px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#000]">
                <Dumbbell className="size-3.5" /> Hardware Spec Sheet
              </span>
              <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.9] sm:text-6xl">
                Gear Built For Real Rooms.
              </h2>
            </div>
            <Link
              to="/shop"
              search={{ category: "equipment" }}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border-[3px] border-stone-950 bg-[#FFD13B] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-stone-950 shadow-[4px_4px_0_0_#000] hover:-translate-y-0.5"
            >
              All Equipment <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GEAR_SPECS.map((g, idx) => {
              const prod = PRODUCTS.find((p) => p.slug === g.slug);
              return (
                <motion.div
                  key={g.slug}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08, type: "spring", stiffness: 250, damping: 20 }}
                  whileHover={reduced ? undefined : { y: -8, rotate: idx % 2 === 0 ? -1 : 1 }}
                  className="flex flex-col overflow-hidden rounded-[2rem] border-[3px] border-stone-950 bg-[#1B1816] shadow-[8px_8px_0_0_#000]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b-[3px] border-stone-950 bg-white">
                    {prod && (
                      <img
                        src={prod.image}
                        alt={prod.name}
                        loading="lazy"
                        className="size-full object-contain p-2 transition-transform duration-700 hover:scale-105"
                      />
                    )}
                    <span
                      style={{ backgroundColor: g.color }}
                      className="absolute left-3 top-3 -rotate-2 rounded-full border-2 border-stone-950 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-stone-950 shadow-[2px_2px_0_0_#000]"
                    >
                      {g.kicker}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-2xl font-black uppercase leading-none text-white">
                      {g.title}
                    </h3>
                    <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                      {g.specs.map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between text-xs">
                          <span className="text-stone-400">{k}</span>
                          <span className="font-bold text-white">{v}</span>
                        </div>
                      ))}
                    </div>
                    {prod && (
                      <Link
                        to="/product/$slug"
                        params={{ slug: prod.slug }}
                        style={{ backgroundColor: g.color }}
                        className="mt-5 inline-flex items-center justify-between rounded-full border-2 border-stone-950 px-4 py-2 text-xs font-black uppercase tracking-wider text-stone-950 shadow-[3px_3px_0_0_#000] transition-transform hover:-translate-y-0.5"
                      >
                        <span>₹{prod.price.toLocaleString("en-IN")}</span>
                        <span className="inline-flex items-center gap-1">
                          View <ArrowUpRight className="size-3.5" />
                        </span>
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAPTER D — Interactive Sample Certificate Viewer */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="inline-flex -rotate-1 items-center gap-1.5 rounded-full border-2 border-stone-950 bg-[#34D399] px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
              <FlaskConical className="size-3.5" /> Live CoA Preview
            </span>
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-none text-stone-950 sm:text-6xl">
              Real Numbers. Zero Secrets.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {LAB_TABS.map((t, idx) => {
              const active = idx === labTabIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLabTabIdx(idx)}
                  style={active ? { backgroundColor: t.color } : undefined}
                  className={`cursor-pointer rounded-full border-[3px] border-stone-950 px-4 py-2 text-xs font-black uppercase tracking-wider transition-all ${
                    active
                      ? "-translate-y-0.5 text-stone-950 shadow-[4px_4px_0_0_#111]"
                      : "bg-white text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.8rem] border-[3px] border-stone-950 bg-white shadow-[6px_6px_0_0_#111] sm:rounded-[2.2rem] sm:shadow-[10px_10px_0_0_#111]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-stone-950 bg-[#141210] px-6 py-4 text-white">
            <div className="flex items-center gap-2.5">
              <BadgeCheck className="size-5 text-[#34D399]" />
              <span className="font-display text-lg font-black uppercase tracking-wide">
                Equinox Labs · NABL Accredited Sample Report
              </span>
            </div>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-300">
              STATUS: ALL PASS
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={labTab.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="divide-y-2 divide-stone-950/10"
            >
              {labTab.rows.map((row) => (
                <div
                  key={row.param}
                  className="flex flex-col gap-2 px-4 py-4 text-xs sm:grid sm:grid-cols-12 sm:items-center sm:gap-2 sm:px-6 sm:text-sm"
                >
                  <div className="flex items-center justify-between gap-2 sm:col-span-5">
                    <span className="font-bold text-stone-950">{row.param}</span>
                    <span
                      style={{ backgroundColor: labTab.color }}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-stone-950 px-2.5 py-0.5 text-[10px] font-black uppercase text-stone-950 shadow-[2px_2px_0_0_#111] sm:hidden"
                    >
                      <Check className="size-3 stroke-[3]" /> PASS
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:contents">
                    <div className="text-stone-500 sm:col-span-3">
                      <span className="mr-1 font-semibold text-stone-400 sm:hidden">Limit:</span>
                      {row.claimed}
                    </div>
                    <div className="font-black text-stone-950 sm:col-span-2">
                      <span className="mr-1 font-semibold text-stone-400 sm:hidden">Found:</span>
                      {row.found}
                    </div>
                  </div>
                  <div className="hidden sm:col-span-2 sm:flex sm:justify-end">
                    <span
                      style={{ backgroundColor: labTab.color }}
                      className="inline-flex items-center gap-1 rounded-full border-2 border-stone-950 px-2.5 py-0.5 text-[10px] font-black uppercase text-stone-950 shadow-[2px_2px_0_0_#111]"
                    >
                      <Check className="size-3 stroke-[3]" /> PASS
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-stone-950 bg-[#FAF7F2] px-6 py-4">
            <p className="text-xs font-semibold text-stone-600">
              Every edible SKU carries its own verified batch certificate.
            </p>
            <Button
              asChild
              className="rounded-full border-2 border-stone-950 bg-stone-950 font-black uppercase tracking-wider text-white shadow-[3px_3px_0_0_#FF5E1E] hover:bg-[#FF5E1E]"
            >
              <Link to="/certificates">
                Open Full Lab Vault <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CHAPTER E — Athlete Review Sticker Wall */}
      <section className="border-y-[3px] border-stone-950 bg-[#FFF4E0] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="inline-flex rotate-2 items-center gap-1.5 rounded-full border-2 border-stone-950 bg-[#FFD13B] px-4 py-1 text-xs font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
              <Star className="size-3.5 fill-stone-950" /> Club Voices
            </span>
            <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.88] text-stone-950 sm:text-6xl">
              Loved By Beginners &amp; Beasts.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r, idx) => (
              <motion.article
                key={r.name}
                initial={reduced ? false : { opacity: 0, y: 24, rotate: idx % 2 === 0 ? -1.2 : 1.2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05, type: "spring", stiffness: 250, damping: 20 }}
                whileHover={reduced ? undefined : { y: -6, rotate: idx % 2 === 0 ? -1 : 1 }}
                className="flex flex-col justify-between rounded-[2rem] border-[3px] border-stone-950 bg-white p-6 shadow-[7px_7px_0_0_#111]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: r.color }}
                      className={`rounded-full border-2 border-stone-950 px-3 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-[2px_2px_0_0_#111] ${
                        r.dark === false ? "text-white" : "text-stone-950"
                      }`}
                    >
                      {r.tag}
                    </span>
                    <div className="flex text-amber-500" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="size-3.5 fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-medium leading-relaxed text-stone-800">
                    &ldquo;{r.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t-2 border-stone-950/10 pt-3">
                  <span className="font-display text-lg font-black uppercase text-stone-950">
                    {r.name}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    {r.city}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER F — Every Single Promise Specified */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="inline-flex -rotate-2 items-center gap-1.5 rounded-full border-2 border-stone-950 bg-[#C7F94B] px-4 py-1 text-xs font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
            <ShieldCheck className="size-3.5" /> The D&amp;S Promise
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.88] text-stone-950 sm:text-6xl">
            Every Detail Covered.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUARANTEES.map(([Icon, title, desc, color], idx) => {
            const I = Icon as typeof Sparkles;
            return (
              <motion.div
                key={title as string}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: idx * 0.05, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={reduced ? undefined : { y: -4 }}
                className="flex items-start gap-4 rounded-[1.8rem] border-[3px] border-stone-950 bg-white p-5 shadow-[6px_6px_0_0_#111]"
              >
                <span
                  style={{ backgroundColor: color as string }}
                  className="grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-stone-950 text-stone-950 shadow-[3px_3px_0_0_#111]"
                >
                  <I className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-black uppercase leading-tight text-stone-950">
                    {title as string}
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-stone-600">
                    {desc as string}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
