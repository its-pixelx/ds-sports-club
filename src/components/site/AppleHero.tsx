import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronDown,
  Dumbbell,
  Flame,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import heroAthlete from "@/assets/hero-athlete.jpg";
import logoClean from "@/assets/logo-clean.png";
import { Button } from "@/components/ui/button";
import { PRODUCTS, type Product } from "@/data/products";

const HEADLINE_LINES = [
  { words: ["TRAIN", "SMARTER."], accentIndex: 1 },
  { words: ["FUEL", "HONEST."], accentIndex: 1 },
];

interface HeroStage {
  id: string;
  code: string;
  label: string;
  slug: string;
  accent: string;
  glow: string;
  eyebrow: string;
  metricValue: string;
  metricLabel: string;
  subStat: string;
  icon: typeof Flame;
}

const HERO_STAGES: HeroStage[] = [
  {
    id: "fuel",
    code: "01",
    label: "Fuel",
    slug: "optimum-nutrition-gold-standard-whey",
    accent: "#D9622B",
    glow: "rgba(217, 98, 43, 0.34)",
    eyebrow: "Flagship Protein · Batch Verified",
    metricValue: "24g",
    metricLabel: "Pure Whey Protein",
    subStat: "5.5g BCAAs · Zero Amino Spiking",
    icon: Flame,
  },
  {
    id: "power",
    code: "02",
    label: "Power",
    slug: "creapure-micronized-creatine",
    accent: "#E5A93C",
    glow: "rgba(229, 169, 60, 0.30)",
    eyebrow: "German-Engineered Strength",
    metricValue: "99.9%",
    metricLabel: "Micronized Purity",
    subStat: "Unflavored · Rapid Cellular Uptake",
    icon: Zap,
  },
  {
    id: "train",
    code: "03",
    label: "Train",
    slug: "bowflex-selecttech-552-adjustable",
    accent: "#60A5FA",
    glow: "rgba(96, 165, 250, 0.28)",
    eyebrow: "Precision Home Gym System",
    metricValue: "15-in-1",
    metricLabel: "Quick-Dial Weights",
    subStat: "2.5 kg to 24 kg · Space-Saving",
    icon: Dumbbell,
  },
  {
    id: "recover",
    code: "04",
    label: "Recover",
    slug: "manduka-pro-yoga-mat-6mm",
    accent: "#34D399",
    glow: "rgba(52, 211, 153, 0.26)",
    eyebrow: "Mobility & Core Foundation",
    metricValue: "6mm",
    metricLabel: "High-Density Cushion",
    subStat: "Closed-Cell Grip · Built for Life",
    icon: BadgeCheck,
  },
];

const CYCLE_MS = 5200;

export function AppleHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const stage = HERO_STAGES[activeIndex];
  const product: Product | undefined = useMemo(
    () => PRODUCTS.find((p) => p.slug === stage.slug) ?? PRODUCTS[0],
    [stage.slug],
  );

  // Scroll-driven keynote depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const cardScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.94]);

  // Interactive spotlight & 3D tilt (desktop pointer)
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.42);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  const tiltX = useTransform(smoothY, [0, 1], [7, -7]);
  const tiltY = useTransform(smoothX, [0, 1], [-8, 8]);
  const spotlightX = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotlightY = useTransform(smoothY, (v) => `${v * 100}%`);
  const spotlightBg = useMotionTemplate`radial-gradient(640px circle at ${spotlightX} ${spotlightY}, ${stage.glow}, transparent 70%)`;

  const glareX = useTransform(smoothX, (v) => `${v * 100}%`);
  const glareY = useTransform(smoothY, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX} ${glareY}, rgba(255,255,255,0.16), transparent 65%)`;

  // Auto-cycle stages unless paused or user prefers reduced motion
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_STAGES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.42);
  };

  const selectStage = (index: number) => {
    setActiveIndex(index);
  };

  const StageIcon = stage.icon;

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="D&S Sports Club Hero Showcase"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#110F0E] text-white"
    >
      {/* Parallax Athlete Background */}
      <motion.img
        src={heroAthlete}
        alt="D&S Sports Club athlete training"
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 -z-30 size-full object-cover object-[58%_center] opacity-25 mix-blend-luminosity will-change-transform"
      />

      {/* Dynamic Ambient Spotlight (Apple Keynote Lighting) */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { background: spotlightBg }}
        className="pointer-events-none absolute inset-0 -z-20 transition-[background] duration-700"
      />

      {/* Architectural Subtle Grid & Warm Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#110F0E]/80 via-[#110F0E]/55 to-[#110F0E]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#110F0E]/95 via-[#110F0E]/50 to-transparent"
      />

      {/* Floating ambient accent orb */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{
            backgroundColor: stage.accent,
            scale: [1, 1.12, 1],
            opacity: [0.16, 0.26, 0.16],
          }}
          transition={{
            backgroundColor: { duration: 0.7 },
            scale: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 7, repeat: Infinity, ease: "easeInOut" },
          }}
          className="pointer-events-none absolute -right-24 top-16 -z-10 size-[22rem] rounded-full blur-[110px] sm:size-[30rem] md:right-12"
        />
      )}

      {/* Main Content Grid */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-6 lg:pt-12"
      >
        {/* Left Column — Editorial Apple Keynote Typography & CTAs */}
        <div className="flex flex-col items-start lg:col-span-7">
          {/* Welcome Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 shadow-lg backdrop-blur-xl"
          >
            <span className="grid size-5 place-items-center rounded-full bg-white p-0.5">
              <img
                src={logoClean}
                alt="D&S Logo"
                className="h-3.5 w-auto object-contain"
              />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-200 sm:text-xs">
              D&amp;S Sports Club{" "}
              <span className="mx-1 text-white/30">|</span>{" "}
              <span className="text-white">Pro Series</span>
            </span>
            <motion.span
              animate={{ backgroundColor: stage.accent }}
              transition={{ duration: 0.45 }}
              className="size-1.5 rounded-full shadow-[0_0_8px_currentColor]"
            />
          </motion.div>

          {/* Monumental Kinetic Headline */}
          <h1 className="font-display text-[clamp(3rem,9.5vw,7.4rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-white">
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="block">
                {line.words.map((word, wordIdx) => {
                  const isAccent =
                    lineIdx === 1 && wordIdx === line.accentIndex;
                  const isMuted =
                    lineIdx === 0 && wordIdx === line.accentIndex;
                  const delay = 0.08 + (lineIdx * 2 + wordIdx) * 0.09;

                  return (
                    <span
                      key={word}
                      className="mr-[0.14em] inline-block overflow-hidden align-bottom"
                    >
                      <motion.span
                        initial={
                          prefersReducedMotion
                            ? false
                            : { y: "115%", opacity: 0 }
                        }
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          delay,
                          duration: 0.85,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={
                          isAccent
                            ? {
                                backgroundImage: `linear-gradient(120deg, #FFFFFF 0%, ${stage.accent} 60%, ${stage.accent} 100%)`,
                                WebkitBackgroundClip: "text",
                                color: "transparent",
                              }
                            : undefined
                        }
                        className={`inline-block transition-[background-image] duration-700 ${
                          isMuted ? "text-stone-300/90" : ""
                        }`}
                      >
                        {word}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          {/* Description */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base md:text-[17px]"
          >
            Built like a pro sports lab. Verified batch certificates, beginner
            fit guidance in two minutes, and 10-day doorstep returns — tailored
            to how you actually train.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.54, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="xl"
              style={{
                backgroundColor: stage.accent,
                boxShadow: `0 12px 32px -10px ${stage.glow}`,
              }}
              className="group relative overflow-hidden rounded-full px-7 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
            >
              <Link to="/quiz">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <Sparkles className="mr-2 size-4" />
                Visit the Sports Club
                <ArrowRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="xl"
              className="group rounded-full border-white/20 bg-white/[0.06] px-7 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:border-white/35 hover:bg-white/[0.12] hover:text-white active:scale-[0.98]"
            >
              <Link to="/shop">
                Go to Store
                <ArrowRight className="ml-1.5 size-4 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            </Button>
          </motion.div>

          {/* Compact Trust Strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-stone-300 sm:text-xs"
          >
            <span className="inline-flex items-center gap-1.5">
              <FlaskConical
                className="size-3.5"
                style={{ color: stage.accent }}
              />
              NABL Lab Reports
            </span>
            <span aria-hidden="true" className="text-white/20">
              •
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RotateCcw
                className="size-3.5"
                style={{ color: stage.accent }}
              />
              10-Day Doorstep Returns
            </span>
            <span aria-hidden="true" className="text-white/20">
              •
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="size-3.5" style={{ color: stage.accent }} />
              Free Shipping &gt; ₹999
            </span>
          </motion.div>
        </div>

        {/* Right Column — Apple-Style Interactive 3D Product Monolith */}
        <div
          className="relative flex w-full flex-col items-center lg:col-span-5"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    scale: cardScale,
                    transformStyle: "preserve-3d",
                  }
            }
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="group relative w-full max-w-[420px] rounded-[2rem] border border-white/15 bg-gradient-to-b from-white/[0.11] via-white/[0.04] to-black/50 p-3 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl will-change-transform sm:p-4"
          >
            {/* Dynamic glass glare */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{ background: glareBg }}
                className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-70"
              />
            )}

            {/* Top Titanium Status Bar */}
            <div className="relative mb-3 flex items-center justify-between px-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-stone-300">
                <StageIcon className="size-3.5" style={{ color: stage.accent }} />
                {stage.eyebrow}
              </span>
              <span className="rounded-full border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-200">
                {stage.code} / 0{HERO_STAGES.length}
              </span>
            </div>

            {/* Product Image Viewport */}
            <div
              id={`hero-stage-panel-${stage.id}`}
              role="tabpanel"
              aria-labelledby={`hero-stage-tab-${stage.id}`}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#1B1816] sm:aspect-[5/4]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 1.08, filter: "blur(6px)" }
                  }
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative size-full"
                >
                  {product && (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  {/* Floating Keynote Metric Overlay */}
                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-4 sm:bottom-4">
                    <div>
                      <p
                        className="font-display text-3xl font-black leading-none tracking-tight text-white sm:text-4xl"
                        style={{
                          textShadow: `0 4px 24px ${stage.glow}`,
                        }}
                      >
                        {stage.metricValue}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-stone-200">
                        {stage.metricLabel}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                      <BadgeCheck
                        className="size-3"
                        style={{ color: stage.accent }}
                      />
                      Verified
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Product Meta & Action Footer */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`meta-${stage.id}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative mt-3 flex items-center justify-between gap-3 px-2 pb-1"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                    {product?.name ?? stage.label}
                  </p>
                  <p className="truncate text-[11px] text-stone-400 sm:text-xs">
                    {stage.subStat}
                  </p>
                </div>

                {product && (
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    aria-label={`Inspect ${product.name}`}
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-[#110F0E]"
                  >
                    <ArrowUpRight className="size-4" />
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Subtle Desktop Floating Spec Pill */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -left-8 -top-4 hidden rounded-2xl border border-white/15 bg-[#181513]/90 px-3.5 py-2 shadow-2xl backdrop-blur-xl xl:flex xl:items-center xl:gap-2.5"
            >
              <span
                className="grid size-7 place-items-center rounded-lg"
                style={{ backgroundColor: `${stage.accent}26`, color: stage.accent }}
              >
                <FlaskConical className="size-3.5" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-white">100% Tested</p>
                <p className="text-[10px] text-stone-400">Batch CoA Ready</p>
              </div>
            </motion.div>

            {/* Price Badge Floating Pill */}
            {product && (
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="pointer-events-none absolute -bottom-3 -right-4 hidden rounded-2xl border border-white/15 bg-[#181513]/90 px-3.5 py-2 shadow-2xl backdrop-blur-xl xl:block"
              >
                <p className="text-[10px] uppercase tracking-wider text-stone-400">
                  From
                </p>
                <p className="font-display text-lg font-black leading-none text-white">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Watermelon-Style Dynamic Scroll Island Switcher (Bottom Bar) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 pb-6 pt-2 sm:flex-row sm:px-6 sm:pb-8">
        <div
          role="tablist"
          aria-label="Hero showcase chapters"
          className="relative inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-[#191614]/85 p-1.5 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
        >
          {HERO_STAGES.map((item, idx) => {
            const isActive = idx === activeIndex;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                id={`hero-stage-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`hero-stage-panel-${item.id}`}
                onClick={() => selectStage(idx)}
                className={`relative flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 ${
                  isActive
                    ? "text-white"
                    : "text-stone-400 hover:text-stone-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="apple-hero-island-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    style={{ backgroundColor: item.accent }}
                    className="absolute inset-0 -z-10 rounded-full shadow-lg"
                  />
                )}
                <Icon className="size-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume showcase auto-play" : "Pause showcase auto-play"}
            title={isPaused ? "Play" : "Pause"}
            className="ml-0.5 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[0.06] text-stone-200 transition-colors hover:bg-white/15 hover:text-white"
          >
            {isPaused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>

          {/* Animated auto-cycle progress bar */}
          {!prefersReducedMotion && !isPaused && (
            <motion.span
              key={activeIndex}
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
              style={{
                backgroundColor: stage.accent,
                transformOrigin: "left",
              }}
              className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full opacity-75"
            />
          )}
        </div>

        {/* Scroll Cue (Desktop) */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400 sm:flex"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="size-4" />
        </motion.div>
      </div>
    </section>
  );
}
