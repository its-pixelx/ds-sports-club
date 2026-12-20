import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Dumbbell,
  Flame,
  FlaskConical,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wind,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AppleHero } from "@/components/site/AppleHero";
import { ExtendedLaunchSections } from "@/components/site/ExtendedLaunchSections";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { ScrollRow } from "@/components/site/ScrollRow";
import { CATEGORIES, PRODUCTS, type Category, type Goal } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "D&S Sports Club — Train Smarter, Fuel Honest" },
      {
        name: "description",
        content:
          "Lab-tested supplements and gym gear, matched to your goals in a personalized questionnaire. Beginner friendly with Amazon-style easy returns.",
      },
      { property: "og:title", content: "D&S Sports Club — Train Smarter, Fuel Honest" },
      {
        property: "og:description",
        content:
          "Take our personalized beginner fitness guide and discover lab-tested supplements and gym gear.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CAT_IMG: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, PRODUCTS.find((p) => p.category === c.id)?.image ?? ""]),
);

const SHOWCASE_COLLECTIONS = [
  ...CATEGORIES.map((c, idx) => ({
    id: c.id,
    label: c.label,
    blurb: c.blurb,
    image: CAT_IMG[c.id],
    search: { category: c.id },
    sticker: ["POWER UP!", "HEAVY METAL", "DRIP CHECK", "PRO TOOLS"][idx % 4],
    accent: ["#FF5E1E", "#38BDF8", "#FF4D8D", "#C7F94B"][idx % 4],
    rotate: [-1.5, 1.2, -1, 1.5][idx % 4],
  })),
  {
    id: "bulking-stack",
    label: "Bulking & Mass Stacks",
    blurb: "Caloric dense gainers and pure Creapure creatine for muscle building",
    image: PRODUCTS.find((p) => p.slug === "muscleblaze-super-gainer-xxl")?.image ?? "",
    search: { goal: "bulking" as const },
    sticker: "BEAST MODE",
    accent: "#FFD13B",
    rotate: -1.4,
  },
  {
    id: "mobility-yoga",
    label: "Yoga & Flexibility",
    blurb: "Manduka non-slip mats and loop resistance bands",
    image: PRODUCTS.find((p) => p.slug === "manduka-pro-yoga-mat-6mm")?.image ?? "",
    search: { goal: "yoga" as const },
    sticker: "ZEN AF",
    accent: "#34D399",
    rotate: 1.4,
  },
];

const MARQUEE_TOP = [
  "LAB TESTED BOOM",
  "24G PURE PROTEIN",
  "ZERO AMINO SPIKING",
  "10-DAY EASY RETURNS",
  "FREE SHIPPING ₹999+",
  "2-MIN FIT QUIZ",
];

const MARQUEE_BOTTOM = [
  "OPTIMUM NUTRITION",
  "MUSCLEBLAZE BIOZYME",
  "CREAPURE CREATINE",
  "BOWFLEX SELECTTECH",
  "MANDUKA PRO MAT",
  "HARBINGER GLOVES",
];

const KEYNOTE_STATS = [
  { target: 100, suffix: "%", label: "Batch Lab-Tested", sub: "Equinox / NABL Certified", bg: "#C7F94B", tilt: -2, badge: "NO CAP!" },
  { target: 15, suffix: "+", label: "Pro Catalog Picks", sub: "Supplements & Gym Gear", bg: "#FFD13B", tilt: 1.8, badge: "CURATED!" },
  { target: 10, suffix: " Days", label: "Easy Returns", sub: "Doorstep Pickup Refunds", bg: "#38BDF8", tilt: -1.5, badge: "STRESS FREE" },
  { target: 2, suffix: " Min", label: "Fit Guide Quiz", sub: "Instant Beginner Stack", bg: "#FF6EA1", tilt: 2.2, badge: "SUPER FAST" },
];

interface FighterMode {
  id: Goal;
  label: string;
  tag: string;
  title: string;
  copy: string;
  color: string;
  darkText?: boolean;
  slug: string;
  stat1: string;
  stat2: string;
  icon: typeof Flame;
}

const FIGHTER_MODES: FighterMode[] = [
  {
    id: "bulking",
    label: "Bulk Up",
    tag: "MAXIMUM MASS",
    title: "Pack On Clean Size. Zero Junk.",
    copy: "High-protein whey + pure micronized creatine stacked for explosive strength sessions and fast muscle recovery.",
    color: "#FF5E1E",
    slug: "muscleblaze-super-gainer-xxl",
    stat1: "+HIGH CALORIE",
    stat2: "NABL VERIFIED",
    icon: Flame,
  },
  {
    id: "workout",
    label: "Gym Power",
    tag: "DAILY GRIND",
    title: "Lift Heavier. Recover Twice As Fast.",
    copy: "Beginner-proof essentials with real batch purity reports so every scoop actually backs up your reps.",
    color: "#FFD13B",
    darkText: true,
    slug: "creapure-micronized-creatine",
    stat1: "99.9% PURE",
    stat2: "PRO RATED",
    icon: Zap,
  },
  {
    id: "general",
    label: "Home Gym",
    tag: "SPACE SAVER",
    title: "One Dial. Fifteen Weights. Zero Clutter.",
    copy: "Swap from warm-up curls to heavy presses in seconds with precision-built equipment made for bedrooms and garages.",
    color: "#38BDF8",
    darkText: true,
    slug: "bowflex-selecttech-552-adjustable",
    stat1: "2.5–24 KG",
    stat2: "15-IN-1 DIAL",
    icon: Dumbbell,
  },
  {
    id: "yoga",
    label: "Yoga & Zen",
    tag: "FLOW STATE",
    title: "Zero Slip. Maximum Cushion. Pure Calm.",
    copy: "Closed-cell mats and smooth resistance bands designed for deeper stretches, core stability, and joint love.",
    color: "#C7F94B",
    darkText: true,
    slug: "manduka-pro-yoga-mat-6mm",
    stat1: "6MM DENSITY",
    stat2: "LIFETIME GRIP",
    icon: Wind,
  },
];

const ROUTINE_STEPS = [
  {
    num: "01",
    title: "Take the 2-Min Fit Quiz",
    badge: "STEP ONE · FUN",
    color: "#FF5E1E",
    text: "Tell us your goal, diet preference, and experience level. No boring forms — just punchy choices that instantly build your starter stack.",
    cta: "Launch Fit Quiz",
    to: "/quiz" as const,
  },
  {
    num: "02",
    title: "Peek at the Real Lab Report",
    badge: "STEP TWO · PROOF",
    color: "#C7F94B",
    text: "Every supplement comes with its real Equinox / NABL Certificate of Analysis. Check exact protein purity, heavy metals, and zero amino spiking before you click buy.",
    cta: "Open Lab Vault",
    to: "/certificates" as const,
  },
  {
    num: "03",
    title: "Unbox, Train & Love It",
    badge: "STEP THREE · GO!",
    color: "#38BDF8",
    text: "Free express shipping over ₹999. Not vibing with your gear? Trigger an Amazon-style 10-day doorstep return in two taps. Easy.",
    cta: "Hit the Store",
    to: "/shop" as const,
  },
];

const BESTSELLER_TABS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All Drops" },
  { id: "supplements", label: "Supplements" },
  { id: "equipment", label: "Equipment" },
  { id: "apparel", label: "Apparel" },
  { id: "accessories", label: "Accessories" },
];

const FAQS = [
  {
    q: "Are your supplements actually lab tested?",
    a: "100% yes. Every protein, mass gainer, creatine, and multivitamin has an independent batch Certificate of Analysis (CoA) from accredited labs like Equinox / NABL right on the product page.",
    color: "#C7F94B",
  },
  {
    q: "I'm a total beginner. Where do I even start?",
    a: "Hit our 2-minute Fit Guide quiz. It skips the bro-science jargon and recommends only what matches your goal, budget, and diet (veg, vegan, or non-veg).",
    color: "#FFD13B",
  },
  {
    q: "How do 10-day doorstep returns work?",
    a: "Just like Amazon — submit a return request, our courier picks it up from your doorstep within 10 days, and your refund processes smoothly without phone-tree drama.",
    color: "#38BDF8",
  },
  {
    q: "Is shipping free across India?",
    a: "Orders above ₹999 ship completely free with fast doorstep tracking across India.",
    color: "#FF6EA1",
  },
];

function RevealStat({
  target,
  suffix,
  reduced,
}: {
  target: number;
  suffix: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced || !inView) return;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target, reduced]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function ComicRibbonStack({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative z-10 -my-2 overflow-x-clip py-5">
      <div className="-rotate-1 border-y-[3px] border-stone-950 bg-[#C7F94B] py-3 text-stone-950 shadow-[0_6px_0_0_#111]">
        <motion.div
          animate={reduced ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-10 font-display text-sm font-black uppercase tracking-[0.14em] sm:text-base"
        >
          {[...MARQUEE_TOP, ...MARQUEE_TOP, ...MARQUEE_TOP].map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              {t}
              <span className="inline-block size-2.5 rotate-45 border-2 border-stone-950 bg-[#FF5E1E]" />
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mt-2 rotate-1 border-y-[3px] border-stone-950 bg-[#FF5E1E] py-2.5 text-white shadow-[0_6px_0_0_#111]">
        <motion.div
          animate={reduced ? undefined : { x: ["-50%", "0%"] }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-10 font-display text-xs font-black uppercase tracking-[0.18em] sm:text-sm"
        >
          {[...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM].map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              {t}
              <span className="text-[#FFD13B]">★</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function RoutineTimeline({ reduced }: { reduced: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={wrapRef} className="relative mx-auto max-w-5xl">
      {/* Vertical comic rail */}
      <div className="absolute bottom-6 left-6 top-6 w-2 rounded-full border-2 border-stone-950 bg-stone-200 md:left-1/2 md:-translate-x-1/2">
        <motion.div
          style={reduced ? undefined : { scaleY: lineScale, transformOrigin: "top" }}
          className="size-full rounded-full bg-gradient-to-b from-[#FF5E1E] via-[#C7F94B] to-[#38BDF8]"
        />
      </div>

      <div className="space-y-10 sm:space-y-14">
        {ROUTINE_STEPS.map((step, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <motion.div
              key={step.num}
              initial={reduced ? false : { opacity: 0, y: 36, rotate: isLeft ? -1.5 : 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className={`relative flex flex-col pl-16 md:w-1/2 md:pl-0 ${
                isLeft ? "md:pr-12" : "md:ml-auto md:pl-12"
              }`}
            >
              {/* Node Bubble */}
              <div
                style={{ backgroundColor: step.color }}
                className={`absolute left-1 top-6 grid size-12 place-items-center rounded-2xl border-[3px] border-stone-950 font-display text-xl font-black text-stone-950 shadow-[4px_4px_0_0_#111] md:top-1/2 md:-translate-y-1/2 ${
                  isLeft ? "md:left-auto md:-right-6" : "md:-left-6"
                }`}
              >
                {step.num}
              </div>

              <div className="rounded-[2rem] border-[3px] border-stone-950 bg-white p-6 shadow-[8px_8px_0_0_#111] transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <span
                  style={{ backgroundColor: step.color }}
                  className="inline-block -rotate-2 rounded-full border-2 border-stone-950 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-stone-950 shadow-[2px_2px_0_0_#111]"
                >
                  {step.badge}
                </span>
                <h3 className="mt-4 font-display text-3xl font-black uppercase leading-none text-stone-950 sm:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base">
                  {step.text}
                </p>
                <Link
                  to={step.to}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-stone-950 bg-stone-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[3px_3px_0_0_#FF5E1E] transition-all hover:-translate-y-0.5 hover:bg-[#FF5E1E]"
                >
                  {step.cta}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function Index() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeTab, setActiveTab] = useState<"all" | Category>("all");
  const [fighterIdx, setFighterIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const fighter = FIGHTER_MODES[fighterIdx];
  const fighterProduct = useMemo(
    () => PRODUCTS.find((p) => p.slug === fighter.slug) ?? PRODUCTS[0],
    [fighter.slug],
  );
  const FighterIcon = fighter.icon;

  const featured = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.stock > 0 && (activeTab === "all" || p.category === activeTab),
      ),
    [activeTab],
  );

  return (
    <div className="overflow-x-clip bg-[#FAF7F2] pb-20">
      {/* CHAPTER 1 — Full-Animation Apple Keynote Hero */}
      <AppleHero />

      {/* CHAPTER 2 — Double-Track Cartoony Velocity Marquee */}
      <ComicRibbonStack reduced={prefersReducedMotion} />

      {/* CHAPTER 3 — Apple Giant Statement + Cartoony Sticker Stats */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border-[3px] border-stone-950 bg-[#FFD13B] px-4 py-1.5 text-xs font-black uppercase tracking-widest text-stone-950 shadow-[4px_4px_0_0_#111]">
            <Sparkles className="size-3.5" />
            Pro Fitness · Zero Boring Stuff
          </span>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,8vw,6.2rem)] font-black uppercase leading-[0.9] tracking-tight text-stone-950">
            Fake Supplements?{" "}
            <span className="inline-block -rotate-1 rounded-2xl border-[3px] border-stone-950 bg-[#FF5E1E] px-3 py-1 text-white shadow-[6px_6px_0_0_#111]">
              NOT HERE.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-700 sm:text-lg">
            We built D&amp;S Sports Club like an Apple launch stage crashed straight
            into a Saturday morning cartoon — dead-serious lab science wrapped in
            a store that&apos;s actually fun to use.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEYNOTE_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 30, rotate: stat.tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: stat.tilt }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 280, damping: 18 }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, rotate: 0, y: -6 }}
              style={{ backgroundColor: stat.bg }}
              className="relative rounded-[1.8rem] border-[3px] border-stone-950 p-5 text-stone-950 shadow-[5px_5px_0_0_#111] sm:rounded-[2rem] sm:p-6 sm:shadow-[8px_8px_0_0_#111]"
            >
              <span className="absolute right-3 -top-3 rotate-6 rounded-full border-2 border-stone-950 bg-white px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-[2px_2px_0_0_#111] sm:-right-2">
                {stat.badge}
              </span>
              <p className="font-display text-5xl font-black leading-none tracking-tight sm:text-6xl">
                <RevealStat
                  target={stat.target}
                  suffix={stat.suffix}
                  reduced={prefersReducedMotion}
                />
              </p>
              <p className="mt-2 font-display text-xl font-black uppercase leading-tight">
                {stat.label}
              </p>
              <p className="mt-1 text-xs font-semibold text-stone-900/80">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CHAPTER 4 — Interactive "Choose Your Fighter" Goal Showcase */}
      <section className="relative overflow-hidden border-y-[3px] border-stone-950 bg-[#12100E] py-20 text-white sm:py-28">
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ backgroundColor: fighter.color, scale: [1, 1.15, 1] }}
            transition={{
              backgroundColor: { duration: 0.5 },
              scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="pointer-events-none absolute -right-20 top-10 size-96 rounded-full opacity-25 blur-[130px]"
          />
        )}

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex rotate-1 items-center gap-1.5 rounded-full border-2 border-stone-950 bg-[#C7F94B] px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#FF5E1E]">
                Interactive Mode
              </span>
              <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.9] sm:text-6xl">
                Choose Your Fighter.
              </h2>
            </div>

            {/* Watermelon Bouncy Tab Switcher */}
            <div
              role="tablist"
              aria-label="Choose fitness goal mode"
              className="flex max-w-full flex-wrap gap-2"
            >
              {FIGHTER_MODES.map((m, idx) => {
                const active = idx === fighterIdx;
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFighterIdx(idx)}
                    style={active ? { backgroundColor: m.color } : undefined}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-[3px] px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-all sm:px-5 ${
                      active
                        ? `border-stone-950 shadow-[4px_4px_0_0_#fff] -translate-y-0.5 ${
                            m.darkText ? "text-stone-950" : "text-white"
                          }`
                        : "border-white/20 bg-white/5 text-stone-300 hover:border-white/50 hover:text-white"
                    }`}
                  >
                    <Icon className="size-4" />
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={fighter.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="grid w-full min-w-0 max-w-full items-center gap-6 overflow-hidden rounded-[1.8rem] border-[3px] border-stone-950 bg-[#1B1816] p-4 shadow-[6px_6px_0_0_#000] sm:gap-8 sm:rounded-[2.4rem] sm:p-8 sm:shadow-[10px_10px_0_0_#000] lg:grid-cols-12 lg:p-10"
            >
              <div className="min-w-0 lg:col-span-6">
                <span
                  style={{ backgroundColor: fighter.color }}
                  className={`inline-block -rotate-2 rounded-full border-2 border-stone-950 px-3 py-1 text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#000] ${
                    fighter.darkText ? "text-stone-950" : "text-white"
                  }`}
                >
                  {fighter.tag}
                </span>
                <h3 className="mt-5 break-words font-display text-[clamp(2rem,8vw,3.2rem)] font-black uppercase leading-[0.95] text-white sm:text-5xl">
                  {fighter.title}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone-300 sm:text-base">
                  {fighter.copy}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-white sm:px-3.5 sm:text-xs">
                    <FighterIcon className="size-3.5 shrink-0" style={{ color: fighter.color }} />
                    {fighter.stat1}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-white sm:px-3.5 sm:text-xs">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-400" />
                    {fighter.stat2}
                  </span>
                </div>

                <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap">
                  <Button
                    asChild
                    size="xl"
                    style={{ backgroundColor: fighter.color }}
                    className={`w-full rounded-full border-[3px] border-stone-950 font-black uppercase tracking-wider shadow-[5px_5px_0_0_#000] transition-all hover:-translate-y-1 hover:brightness-110 sm:w-auto ${
                      fighter.darkText ? "text-stone-950" : "text-white"
                    }`}
                  >
                    <Link to="/shop" search={{ goal: fighter.id }}>
                      Shop {fighter.label} Stack
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                  {fighterProduct && (
                    <Button
                      asChild
                      variant="outline"
                      size="xl"
                      className="w-full rounded-full border-[3px] border-white/25 bg-white/5 font-bold text-white hover:bg-white/15 hover:text-white sm:w-auto"
                    >
                      <Link to="/product/$slug" params={{ slug: fighterProduct.slug }}>
                        Inspect Pick <ArrowUpRight className="ml-1 size-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>

              <div className="relative min-w-0 lg:col-span-6">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { rotate: 1.5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  style={{ backgroundColor: fighter.color }}
                  className="relative overflow-hidden rounded-[1.8rem] border-[3px] border-stone-950 p-2.5 shadow-[6px_6px_0_0_#000] sm:rounded-[2rem] sm:p-3 sm:shadow-[10px_10px_0_0_#000]"
                >
                  {fighterProduct && (
                    <div className="overflow-hidden rounded-[1.2rem] border-[3px] border-stone-950 bg-white sm:rounded-[1.4rem]">
                      <img
                        src={fighterProduct.image}
                        alt={fighterProduct.name}
                        className="aspect-[4/3] w-full object-contain p-2 sm:p-3"
                      />
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-1 text-stone-950 sm:px-2">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-lg font-black uppercase leading-tight sm:text-xl">
                        {fighterProduct?.name}
                      </p>
                      <p className="text-xs font-bold opacity-80">
                        {fighterProduct?.brand}
                      </p>
                    </div>
                    {fighterProduct && (
                      <span className="shrink-0 rounded-full border-2 border-stone-950 bg-white px-3 py-1 font-display text-base font-black shadow-[3px_3px_0_0_#111] sm:text-lg">
                        ₹{fighterProduct.price.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CHAPTER 5 — Mega Cartoony Category Sticker Deck */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block -rotate-2 rounded-full border-2 border-stone-950 bg-[#38BDF8] px-3 py-1 text-[11px] font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
              Departments
            </span>
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-none text-stone-950 sm:text-6xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border-[3px] border-stone-950 bg-white px-5 py-2.5 text-xs font-black uppercase tracking-wider text-stone-950 shadow-[4px_4px_0_0_#111] transition-all hover:-translate-y-0.5 hover:bg-[#FFD13B]"
          >
            All Products <ArrowRight className="size-4" />
          </Link>
        </div>

        <ScrollRow scrollAmount={320} className="gap-5 pb-4 pt-3">
          {SHOWCASE_COLLECTIONS.map((c, idx) => (
            <motion.div
              key={c.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24, rotate: c.rotate }}
              whileInView={{ opacity: 1, y: 0, rotate: c.rotate }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.06, type: "spring", stiffness: 260, damping: 18 }}
              whileHover={prefersReducedMotion ? undefined : { rotate: 0, y: -8, scale: 1.03 }}
              className="w-[235px] shrink-0 sm:w-[270px] md:w-[300px]"
            >
              <Link
                to="/shop"
                search={c.search}
                className="group relative block overflow-hidden rounded-[2rem] border-[3px] border-stone-950 bg-white shadow-[8px_8px_0_0_#111]"
              >
                <span
                  style={{ backgroundColor: c.accent }}
                  className="absolute left-3 top-3 z-10 -rotate-3 rounded-full border-2 border-stone-950 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-stone-950 shadow-[2px_2px_0_0_#111]"
                >
                  {c.sticker}
                </span>
                <div className="relative aspect-[4/4.3] overflow-hidden border-b-[3px] border-stone-950 bg-stone-900">
                  <img
                    src={c.image}
                    alt={c.label}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border-2 border-stone-950 bg-white text-stone-950 shadow-[2px_2px_0_0_#111] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-display text-2xl font-black uppercase leading-none text-stone-950">
                    {c.label}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs font-medium text-stone-600">
                    {c.blurb}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </ScrollRow>
      </section>

      {/* CHAPTER 6 — Apple iPhone-Style Scroll Timeline */}
      <section className="border-y-[3px] border-stone-950 bg-[#FFF4E0] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-block rotate-2 rounded-full border-2 border-stone-950 bg-[#FF6EA1] px-4 py-1 text-xs font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
              How It Works
            </span>
            <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.9] text-stone-950 sm:text-6xl">
              From Couch To Beast Mode In 3 Steps.
            </h2>
          </div>
          <RoutineTimeline reduced={prefersReducedMotion} />
        </div>
      </section>

      {/* CHAPTER 7 — Best Sellers Arcade Shelf */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="inline-flex -rotate-1 items-center gap-1.5 rounded-full border-2 border-stone-950 bg-[#FFD13B] px-3 py-1 text-[11px] font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
              <Star className="size-3.5 fill-stone-950" /> Top Rated
            </span>
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-none text-stone-950 sm:text-6xl">
              Best Sellers
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter best sellers by category"
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border-[3px] border-stone-950 bg-white p-1.5 shadow-[5px_5px_0_0_#111]"
          >
            {BESTSELLER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-colors ${
                    active ? "text-white" : "text-stone-700 hover:text-stone-950"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="bestseller-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 28 }}
                      className="absolute inset-0 -z-0 rounded-full bg-stone-950"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          >
            <ScrollRow scrollAmount={300} className="gap-4 pb-3">
              {featured.map((p, i) => (
                <div key={p.slug} className="w-[205px] shrink-0 sm:w-[240px] md:w-[268px]">
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </ScrollRow>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* CHAPTER 8 — Lab Reports Comic Vault */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="grid min-w-0 overflow-hidden rounded-[2rem] border-[3px] border-stone-950 bg-white shadow-[6px_6px_0_0_#111] sm:rounded-[2.4rem] sm:shadow-[12px_12px_0_0_#111] md:grid-cols-2"
        >
          <div className="relative flex min-w-0 flex-col justify-between space-y-6 bg-[#13110F] p-6 text-white sm:p-12">
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.34, 0.2] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-[#34D399] blur-[95px]"
              />
            )}

            <div className="relative">
              <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-stone-950 bg-[#34D399] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-stone-950 shadow-[3px_3px_0_0_#000]">
                <BadgeCheck className="size-4" />
                Lab Reports Authenticated
              </span>
              <h2 className="mt-5 font-display text-4xl font-black uppercase leading-[0.94] sm:text-5xl">
                Know Exactly What Goes In Your Shaker.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-300">
                Every edible product includes a real third-party Certificate of Analysis
                (Equinox / NABL). Inspect protein purity, heavy metals, and zero amino
                spiking before you ever order.
              </p>
            </div>

            <div className="relative flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full border-[3px] border-stone-950 bg-[#C7F94B] font-black uppercase tracking-wider text-stone-950 shadow-[4px_4px_0_0_#000] hover:-translate-y-0.5 hover:bg-[#d6ff66]"
              >
                <Link to="/certificates">
                  <FlaskConical className="mr-2 size-4" /> View Lab Certificates
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-2 border-white/30 bg-white/5 font-bold text-white hover:bg-white/15 hover:text-white"
              >
                <Link to="/shop" search={{ category: "supplements" }}>
                  Browse Supplements
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 bg-[#FAF7F2] p-6 sm:grid-cols-2 sm:p-8">
            {[
              [FlaskConical, "NABL Accredited", "Third-party analysis for every batch", "#C7F94B"],
              [ShieldCheck, "Zero Amino Spiking", "Real intact protein & BCAAs verified", "#38BDF8"],
              [Truck, "Free Express Delivery", "On orders above ₹999 across India", "#FFD13B"],
              [RotateCcw, "10-Day Doorstep Returns", "Amazon-style pickups & refunds", "#FF6EA1"],
            ].map(([Icon, t, d, color], idx) => {
              const I = Icon as typeof FlaskConical;
              return (
                <motion.div
                  key={t as string}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.08, type: "spring", stiffness: 260, damping: 18 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                  style={{ backgroundColor: color as string }}
                  className="flex flex-col justify-center rounded-3xl border-[3px] border-stone-950 p-5 text-stone-950 shadow-[5px_5px_0_0_#111]"
                >
                  <div className="grid size-11 place-items-center rounded-2xl border-2 border-stone-950 bg-white shadow-[2px_2px_0_0_#111]">
                    <I className="size-5" />
                  </div>
                  <p className="mt-3 font-display text-xl font-black uppercase leading-tight">
                    {t as string}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-stone-900/80">
                    {d as string}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* CHAPTER 9 — Bouncy Cartoony FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mb-10 text-center">
          <span className="inline-block -rotate-2 rounded-full border-2 border-stone-950 bg-[#38BDF8] px-4 py-1 text-xs font-black uppercase tracking-widest text-stone-950 shadow-[3px_3px_0_0_#111]">
            Got Questions?
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-none text-stone-950 sm:text-6xl">
            Quick Answers.
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-[1.8rem] border-[3px] border-stone-950 bg-white shadow-[6px_6px_0_0_#111]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <span className="font-display text-xl font-black uppercase leading-tight text-stone-950 sm:text-2xl">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    style={{ backgroundColor: item.color }}
                    className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-stone-950 text-stone-950 shadow-[2px_2px_0_0_#111]"
                  >
                    <Plus className="size-5 stroke-[2.8]" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t-2 border-stone-950/10 px-5 pb-6 pt-4 text-sm leading-relaxed text-stone-700 sm:px-6 sm:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* CHAPTERS 10–15 — Deep Apple Launch Spec Sections */}
      <div className="pb-20 sm:pb-28">
        <ExtendedLaunchSections />
      </div>

      {/* FINAL CHAPTER — Colossal Final Launch Poster */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative overflow-hidden rounded-[2rem] border-[4px] border-stone-950 bg-[#FF5E1E] px-5 py-14 text-center text-white shadow-[6px_6px_0_0_#111] sm:rounded-[2.6rem] sm:px-12 sm:py-24 sm:shadow-[12px_12px_0_0_#111]"
        >
          {/* Floating playful comic badges */}
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [-8, -3, -8] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-6 top-6 hidden rounded-full border-[3px] border-stone-950 bg-[#C7F94B] px-4 py-1.5 font-display text-sm font-black uppercase text-stone-950 shadow-[4px_4px_0_0_#111] md:inline-block"
          >
            LET&apos;S GO!
          </motion.span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 8, 0], rotate: [7, 2, 7] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-8 right-8 hidden rounded-full border-[3px] border-stone-950 bg-[#FFD13B] px-4 py-1.5 font-display text-sm font-black uppercase text-stone-950 shadow-[4px_4px_0_0_#111] md:inline-block"
          >
            100% REAL LABS
          </motion.span>

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-block rotate-1 rounded-full border-2 border-stone-950 bg-stone-950 px-4 py-1 text-xs font-black uppercase tracking-[0.2em] text-[#C7F94B]">
              Final Boss Level
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,8vw,6.4rem)] font-black uppercase leading-[0.88] tracking-tight text-white [text-shadow:4px_4px_0_#111] sm:[text-shadow:5px_5px_0_#111]">
              Ready To Level Up?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-white/95 sm:text-lg">
              Build your personalized supplement &amp; gear stack in 2 minutes. Zero
              guesswork, real lab proof, easy doorstep returns.
            </p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <Button
                asChild
                size="xl"
                className="rounded-full border-[3px] border-stone-950 bg-[#C7F94B] px-9 text-sm font-black uppercase tracking-wider text-stone-950 shadow-[6px_6px_0_0_#111] transition-all hover:-translate-y-1 hover:bg-[#d8ff72]"
              >
                <Link to="/quiz">
                  <Sparkles className="mr-2 size-4" />
                  Start 2-Min Fit Guide
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="xl"
                className="rounded-full border-[3px] border-stone-950 bg-white px-9 text-sm font-black uppercase tracking-wider text-stone-950 shadow-[6px_6px_0_0_#111] transition-all hover:-translate-y-1 hover:bg-[#FFD13B]"
              >
                <Link to="/shop">Enter Full Store</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
