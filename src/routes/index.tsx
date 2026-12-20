import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  FlaskConical,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AppleHero } from "@/components/site/AppleHero";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { ScrollRow } from "@/components/site/ScrollRow";
import { CATEGORIES, PRODUCTS, type Category } from "@/data/products";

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
  ...CATEGORIES.map((c) => ({
    id: c.id,
    label: c.label,
    blurb: c.blurb,
    image: CAT_IMG[c.id],
    search: { category: c.id },
  })),
  {
    id: "bulking-stack",
    label: "Bulking & Mass Stacks",
    blurb: "Caloric dense gainers and pure Creapure creatine for muscle building",
    image: PRODUCTS.find((p) => p.slug === "muscleblaze-super-gainer-xxl")?.image ?? "",
    search: { goal: "bulking" as const },
  },
  {
    id: "mobility-yoga",
    label: "Yoga & Flexibility",
    blurb: "Manduka non-slip mats and loop resistance bands",
    image: PRODUCTS.find((p) => p.slug === "manduka-pro-yoga-mat-6mm")?.image ?? "",
    search: { goal: "yoga" as const },
  },
];

const MARQUEE_ITEMS = [
  "Optimum Nutrition Gold Standard Whey",
  "MuscleBlaze Biozyme Lab-Tested Whey",
  "Creapure Micronized Creatine",
  "Cast Iron Hex Dumbbells",
  "Non-Slip Eco Yoga Mats",
  "Cellucor C4 Pre-Workout",
  "Scivation XTEND BCAAs",
  "Harbinger Wrist-Wrap Gloves",
];

const KEYNOTE_STATS = [
  { target: 100, suffix: "%", label: "Batch Lab-Tested", sub: "Equinox / NABL Certified", accent: "#D9622B" },
  { target: 15, suffix: "+", label: "Pro Catalog Picks", sub: "Supplements & Gym Gear", accent: "#E5A93C" },
  { target: 10, suffix: " Days", label: "Easy Returns", sub: "Amazon-Style Doorstep Pickup", accent: "#60A5FA" },
  { target: 2, suffix: " Min", label: "Fit Guide Quiz", sub: "Beginner-Friendly Matching", accent: "#34D399" },
];

const BESTSELLER_TABS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "supplements", label: "Supplements" },
  { id: "equipment", label: "Equipment" },
  { id: "apparel", label: "Apparel" },
  { id: "accessories", label: "Accessories" },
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
  const inView = useInView(ref, { once: true, amount: 0.5 });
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

function BrandMarquee({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative overflow-hidden border-y border-stone-200/80 bg-[#F2ECE4] py-3.5 text-stone-800">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F2ECE4] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F2ECE4] to-transparent sm:w-24" />
      <motion.div
        animate={reduced ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex w-max gap-10 font-display text-xs font-bold uppercase tracking-[0.16em] sm:text-sm"
      >
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            {t}
            <span className="text-[10px] text-[#D9622B]">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Index() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeTab, setActiveTab] = useState<"all" | Category>("all");

  const featured = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.stock > 0 && (activeTab === "all" || p.category === activeTab),
      ),
    [activeTab],
  );

  return (
    <div className="space-y-16 overflow-x-clip bg-[#FAF7F2] pb-16 sm:space-y-24">
      <div>
        <AppleHero />
        <BrandMarquee reduced={prefersReducedMotion} />
      </div>

      {/* Apple Keynote Animated Stats Band */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#13110F] p-6 text-white shadow-[0_28px_80px_-24px_rgba(20,14,10,0.45)] sm:p-10"
        >
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-10%", "15%", "-10%"], opacity: [0.14, 0.24, 0.14] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-24 left-1/3 size-80 rounded-full bg-[#D9622B] blur-[110px]"
            />
          )}

          <div className="relative grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {KEYNOTE_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md transition-colors hover:border-white/25 hover:bg-white/[0.07] sm:p-5"
              >
                <p
                  className="font-display text-3xl font-black leading-none tracking-tight sm:text-5xl"
                  style={{ color: stat.accent }}
                >
                  <RevealStat
                    target={stat.target}
                    suffix={stat.suffix}
                    reduced={prefersReducedMotion}
                  />
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[11px] text-stone-400">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Categories Animated Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 flex items-end justify-between gap-4"
        >
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#D9622B]">
              <span className="size-1.5 rounded-full bg-[#D9622B]" />
              Departments
            </p>
            <h2 className="mt-1 font-display text-3xl font-black uppercase tracking-tight text-stone-900 sm:text-5xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="group inline-flex shrink-0 items-center gap-1 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-stone-800 shadow-sm transition-all hover:border-[#D9622B] hover:bg-[#D9622B] hover:text-white sm:text-sm"
          >
            All Products
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <ScrollRow scrollAmount={320} className="gap-4 pb-3">
          {SHOWCASE_COLLECTIONS.map((c, idx) => (
            <motion.div
              key={c.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: idx * 0.06,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="w-[220px] shrink-0 sm:w-[260px] md:w-[290px]"
            >
              <Link
                to="/shop"
                search={c.search}
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-stone-200/90 bg-stone-900 shadow-md transition-shadow duration-500 hover:shadow-[0_24px_50px_-18px_rgba(20,14,10,0.4)]"
              >
                <img
                  src={c.image}
                  alt={c.label}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent transition-opacity duration-300 group-hover:from-stone-950/95" />
                <div className="absolute right-3.5 top-3.5 grid size-9 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#D9622B] group-hover:bg-[#D9622B]">
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="font-display text-xl font-black uppercase tracking-tight sm:text-2xl">
                    {c.label}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-200/90">
                    {c.blurb}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </ScrollRow>
      </section>

      {/* Best Sellers with Watermelon-Style Animated Pill Filter */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#D9622B]">
              <Sparkles className="size-3.5" />
              Top Rated
            </p>
            <h2 className="mt-1 font-display text-3xl font-black uppercase tracking-tight text-stone-900 sm:text-5xl">
              Best Sellers
            </h2>
          </div>

          {/* Animated Category Pill Switcher */}
          <div
            role="tablist"
            aria-label="Filter best sellers by category"
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-stone-200 bg-white p-1 shadow-sm"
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
                  className={`relative shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-xs font-bold transition-colors sm:px-4 ${
                    active ? "text-white" : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="bestseller-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-[#1C1917] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ScrollRow scrollAmount={300} className="gap-4 pb-2">
              {featured.map((p, i) => (
                <div key={p.slug} className="w-[200px] shrink-0 sm:w-[235px] md:w-[265px]">
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </ScrollRow>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Authenticated Lab Report & Transparency Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="grid overflow-hidden rounded-[2rem] border border-stone-200/90 bg-white text-stone-900 shadow-[0_24px_70px_-24px_rgba(20,14,10,0.16)] md:grid-cols-2"
        >
          <div className="relative flex flex-col justify-between space-y-6 bg-[#141210] p-7 text-white sm:p-11">
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.15, 1], opacity: [0.16, 0.28, 0.16] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-emerald-500 blur-[90px]"
              />
            )}

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-300">
                <span className="relative flex size-2">
                  {!prefersReducedMotion && (
                    <motion.span
                      animate={{ scale: [1, 2.2], opacity: [0.8, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-emerald-400"
                    />
                  )}
                  <span className="relative size-2 rounded-full bg-emerald-400" />
                </span>
                <BadgeCheck className="size-4" />
                Lab Reports Authenticated
              </span>
              <h2 className="mt-5 font-display text-3xl font-black uppercase leading-[0.98] text-white sm:text-5xl">
                Know Exactly What You Put In Your Body.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-300">
                Every protein, mass gainer, creatine, and vitamin tub sold on D&amp;S
                Sports Club includes an independent Certificate of Analysis (CoA) from
                accredited laboratories (Equinox Labs / NABL). Inspect protein purity,
                zero amino spiking, and absence of heavy metals before ordering.
              </p>
            </div>

            <div className="relative flex flex-wrap gap-3 pt-2">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#D9622B] font-bold text-white shadow-lg shadow-[#D9622B]/30 transition-all hover:scale-[1.03] hover:bg-[#C4531E]"
              >
                <Link to="/certificates">
                  <FlaskConical className="mr-2 size-4" /> View Lab Certificates
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-white/20 bg-white/[0.06] text-white hover:bg-white/15 hover:text-white"
              >
                <Link to="/shop" search={{ category: "supplements" }}>
                  Browse Supplements
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px bg-stone-200/80 sm:grid-cols-2">
            {[
              [
                FlaskConical,
                "NABL Accredited Testing",
                "Third-party laboratory analysis for every edible batch",
              ],
              [
                ShieldCheck,
                "Zero Amino Spiking",
                "Purity verified for intact protein and real BCAAs",
              ],
              [
                Truck,
                "Free Express Shipping",
                "On all orders over ₹999 with doorstep delivery",
              ],
              [
                RotateCcw,
                "10-Day Doorstep Returns",
                "Amazon-style doorstep pickups for easy refunds",
              ],
            ].map(([Icon, t, d], idx) => {
              const I = Icon as typeof FlaskConical;
              return (
                <motion.div
                  key={t as string}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.08, duration: 0.55 }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { backgroundColor: "#FFFFFF" }
                  }
                  className="group flex flex-col justify-center bg-[#FAF7F2] p-7 transition-colors"
                >
                  <div className="grid size-11 place-items-center rounded-2xl bg-[#D9622B]/12 text-[#D9622B] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D9622B] group-hover:text-white">
                    <I className="size-5" />
                  </div>
                  <p className="mt-4 text-sm font-bold text-stone-900 sm:text-base">
                    {t as string}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">
                    {d as string}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Final Animated Keynote CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2.2rem] bg-[#110F0E] px-6 py-14 text-center text-white shadow-[0_32px_90px_-24px_rgba(20,14,10,0.55)] sm:px-12 sm:py-20"
        >
          {!prefersReducedMotion && (
            <>
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.2, 1], opacity: [0.22, 0.36, 0.22] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-1/2 top-1/2 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9622B] blur-[130px]"
              />
            </>
          )}

          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF9F68]">
              Personalized In 2 Minutes
            </p>
            <h2 className="mt-3 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-6xl">
              Not Sure Where To Start?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base">
              Tell us your goal, diet, and training schedule. Our fit guide
              matches you with verified supplements and gear built for beginners
              and pros alike.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                size="xl"
                className="group relative overflow-hidden rounded-full bg-[#D9622B] px-8 text-sm font-bold text-white shadow-xl shadow-[#D9622B]/35 transition-all hover:scale-[1.04] hover:bg-[#C4531E]"
              >
                <Link to="/quiz">
                  <Sparkles className="mr-2 size-4" />
                  Start 2-Min Fit Guide
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="xl"
                className="rounded-full border-white/25 bg-white/[0.06] px-8 text-sm font-semibold text-white backdrop-blur-xl hover:bg-white/15 hover:text-white"
              >
                <Link to="/shop">Explore Full Store</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
