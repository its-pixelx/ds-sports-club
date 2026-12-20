import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  animate,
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
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Flame,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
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
  accentSoft: string;
  glow: string;
  eyebrow: string;
  numericTarget: number;
  numericDecimals?: number;
  numericPrefix?: string;
  numericSuffix: string;
  metricLabel: string;
  subStat: string;
  tag: string;
  icon: typeof Flame;
}

const HERO_STAGES: HeroStage[] = [
  {
    id: "fuel",
    code: "01",
    label: "Fuel",
    slug: "optimum-nutrition-gold-standard-whey",
    accent: "#D9622B",
    accentSoft: "#FF9F68",
    glow: "rgba(217, 98, 43, 0.42)",
    eyebrow: "Flagship Protein · Batch Verified",
    numericTarget: 24,
    numericSuffix: "g",
    metricLabel: "Pure Whey Protein",
    subStat: "5.5g BCAAs · Zero Amino Spiking",
    tag: "BESTSELLER",
    icon: Flame,
  },
  {
    id: "power",
    code: "02",
    label: "Power",
    slug: "creapure-micronized-creatine",
    accent: "#E5A93C",
    accentSoft: "#FFE08A",
    glow: "rgba(229, 169, 60, 0.36)",
    eyebrow: "German-Engineered Strength",
    numericTarget: 99.9,
    numericDecimals: 1,
    numericSuffix: "%",
    metricLabel: "Micronized Purity",
    subStat: "Unflavored · Rapid Cellular Uptake",
    tag: "LAB PURE",
    icon: Zap,
  },
  {
    id: "train",
    code: "03",
    label: "Train",
    slug: "bowflex-selecttech-552-adjustable",
    accent: "#60A5FA",
    accentSoft: "#BAE6FD",
    glow: "rgba(96, 165, 250, 0.34)",
    eyebrow: "Precision Home Gym System",
    numericTarget: 15,
    numericSuffix: "-in-1",
    metricLabel: "Quick-Dial Weights",
    subStat: "2.5 kg to 24 kg · Space-Saving",
    tag: "PRO GEAR",
    icon: Dumbbell,
  },
  {
    id: "recover",
    code: "04",
    label: "Recover",
    slug: "manduka-pro-yoga-mat-6mm",
    accent: "#34D399",
    accentSoft: "#A7F3D0",
    glow: "rgba(52, 211, 153, 0.34)",
    eyebrow: "Mobility & Core Foundation",
    numericTarget: 6,
    numericSuffix: "mm",
    metricLabel: "High-Density Cushion",
    subStat: "Closed-Cell Grip · Built for Life",
    tag: "LIFETIME",
    icon: BadgeCheck,
  },
];

const PARTICLES = [
  { left: "6%", size: 4, duration: 9, delay: 0 },
  { left: "14%", size: 3, duration: 12, delay: 1.5 },
  { left: "24%", size: 5, duration: 10, delay: 0.8 },
  { left: "37%", size: 3, duration: 13, delay: 2.2 },
  { left: "48%", size: 4, duration: 11, delay: 0.4 },
  { left: "61%", size: 3, duration: 9.5, delay: 3.1 },
  { left: "73%", size: 5, duration: 12.5, delay: 1.1 },
  { left: "84%", size: 3, duration: 10.5, delay: 2.7 },
  { left: "92%", size: 4, duration: 11.5, delay: 0.6 },
];

const HERO_TICKER = [
  "100% NABL LAB TESTED",
  "24G PURE PROTEIN PER SCOOP",
  "ZERO AMINO SPIKING",
  "10-DAY DOORSTEP RETURNS",
  "FREE SHIPPING OVER ₹999",
  "2-MIN PERSONALIZED FIT GUIDE",
  "BATCH CERTIFICATE READY",
];

const CYCLE_MS = 5000;

function AnimatedCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  reduced = false,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  reduced?: boolean;
}) {
  const [display, setDisplay] = useState(value.toFixed(decimals));

  useEffect(() => {
    if (reduced) {
      setDisplay(value.toFixed(decimals));
      return;
    }
    const controls = animate(0, value, {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [value, decimals, reduced]);

  return (
    <>
      {prefix}
      {display}
      {suffix}
    </>
  );
}

export function AppleHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const stage = HERO_STAGES[activeIndex];
  const product: Product | undefined = useMemo(
    () => PRODUCTS.find((p) => p.slug === stage.slug) ?? PRODUCTS[0],
    [stage.slug],
  );

  // Scroll-linked Apple keynote depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0]);
  const cardScrollScale = useTransform(scrollYProgress, [0, 0.82], [1, 0.92]);

  // Interactive cursor spotlight & 3D tilt (desktop pointer)
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.42);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  const tiltX = useTransform(smoothY, [0, 1], [9, -9]);
  const tiltY = useTransform(smoothX, [0, 1], [-10, 10]);
  const spotlightX = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotlightY = useTransform(smoothY, (v) => `${v * 100}%`);
  const spotlightBg = useMotionTemplate`radial-gradient(720px circle at ${spotlightX} ${spotlightY}, ${stage.glow}, transparent 68%)`;

  const glareX = useTransform(smoothX, (v) => `${v * 100}%`);
  const glareY = useTransform(smoothY, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${glareX} ${glareY}, rgba(255,255,255,0.20), transparent 64%)`;

  // Auto-cycle stages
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

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_STAGES.length) % HERO_STAGES.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_STAGES.length);

  const StageIcon = stage.icon;

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="D&S Sports Club Hero Showcase"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#0E0C0B] text-white"
    >
      {/* 1. Breathing Ken Burns Athlete Backdrop + Scroll Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 -z-30 will-change-transform"
      >
        <motion.img
          src={heroAthlete}
          alt="D&S Sports Club athlete training"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1, 1.07, 1],
                  x: ["0%", "-1.5%", "0%"],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="size-full object-cover object-[58%_center] opacity-28 mix-blend-luminosity"
        />
      </motion.div>

      {/* 2. Dynamic Cursor-Tracking Volumetric Spotlight */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { background: spotlightBg }}
        className="pointer-events-none absolute inset-0 -z-20 transition-[background] duration-700"
      />

      {/* 3. Drifting Dual Aurora Energy Orbs */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            aria-hidden="true"
            animate={{
              backgroundColor: stage.accent,
              x: [0, 48, -24, 0],
              y: [0, -32, 24, 0],
              scale: [1, 1.18, 0.96, 1],
              opacity: [0.18, 0.3, 0.16, 0.18],
            }}
            transition={{
              backgroundColor: { duration: 0.7 },
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-24 top-8 -z-10 size-[22rem] rounded-full blur-[110px] sm:size-[34rem] md:right-8"
          />
          <motion.div
            aria-hidden="true"
            animate={{
              backgroundColor: stage.accentSoft,
              x: [0, -36, 20, 0],
              y: [0, 28, -22, 0],
              scale: [0.95, 1.14, 1, 0.95],
              opacity: [0.08, 0.16, 0.09, 0.08],
            }}
            transition={{
              backgroundColor: { duration: 0.7 },
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -left-24 bottom-20 -z-10 size-[18rem] rounded-full blur-[110px] sm:size-[26rem]"
          />
        </>
      )}

      {/* 4. Precision Grid + Vertical Scanning Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ y: ["-10%", "110%"] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 opacity-25"
          style={{
            background: `linear-gradient(to bottom, transparent, ${stage.glow}, transparent)`,
          }}
        />
      )}

      {/* 5. Floating Kinetic Light Particles */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              initial={{ y: "105vh", opacity: 0 }}
              animate={{
                y: ["105vh", "-10vh"],
                opacity: [0, 0.75, 0.45, 0],
                x: [0, idx % 2 === 0 ? 18 : -18, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                backgroundColor: idx % 2 === 0 ? stage.accentSoft : stage.accent,
                boxShadow: `0 0 12px ${stage.accent}`,
              }}
              className="absolute bottom-0 rounded-full"
            />
          ))}
        </div>
      )}

      {/* Gradient Vignettes for Crisp Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#0E0C0B]/80 via-[#0E0C0B]/45 to-[#0E0C0B]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#0E0C0B]/95 via-[#0E0C0B]/45 to-transparent"
      />

      {/* Main Content Grid */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 pb-6 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-4 lg:pt-10"
      >
        {/* Left Column — Kinetic Apple Keynote Typography */}
        <div className="flex min-w-0 flex-col items-start lg:col-span-7">
          {/* Live Pulsing Brand Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 shadow-xl backdrop-blur-2xl"
          >
            <span className="grid size-5 place-items-center rounded-full bg-white p-0.5">
              <img
                src={logoClean}
                alt="D&S Logo"
                className="h-3.5 w-auto object-contain"
              />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-200 sm:text-xs">
              D&amp;S Sports Club <span className="mx-1 text-white/30">|</span>{" "}
              <span className="text-white">Pro Series</span>
            </span>
            <span className="relative flex size-2">
              {!prefersReducedMotion && (
                <motion.span
                  animate={{ scale: [1, 2.1], opacity: [0.75, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                  style={{ backgroundColor: stage.accent }}
                  className="absolute inset-0 rounded-full"
                />
              )}
              <span
                style={{ backgroundColor: stage.accent }}
                className="relative size-2 rounded-full"
              />
            </span>
          </motion.div>

          {/* Monumental Kinetic Headline with Live Metallic Shimmer */}
          <h1 className="font-display text-[clamp(2.6rem,9.8vw,7.8rem)] font-black uppercase leading-[0.88] tracking-[-0.025em] text-white">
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
                            : { y: "115%", opacity: 0, rotate: 2 }
                        }
                        animate={
                          isAccent && !prefersReducedMotion
                            ? {
                                y: 0,
                                opacity: 1,
                                rotate: 0,
                                backgroundPosition: ["0% 50%", "200% 50%"],
                              }
                            : { y: 0, opacity: 1, rotate: 0 }
                        }
                        transition={{
                          y: { delay, duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                          opacity: { delay, duration: 0.65 },
                          rotate: { delay, duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                          backgroundPosition: {
                            duration: 5.5,
                            repeat: Infinity,
                            ease: "linear",
                          },
                        }}
                        style={
                          isAccent
                            ? {
                                backgroundImage: `linear-gradient(110deg, #FFFFFF 0%, ${stage.accentSoft} 25%, ${stage.accent} 50%, ${stage.accentSoft} 75%, #FFFFFF 100%)`,
                                backgroundSize: "220% 100%",
                                WebkitBackgroundClip: "text",
                                color: "transparent",
                              }
                            : undefined
                        }
                        className={`inline-block ${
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

          {/* Subtitle */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base md:text-[17px]"
          >
            Engineered like a pro performance lab. Certified NABL batch reports,
            a 2-minute beginner fit guide, and 10-day doorstep returns — built
            for every athlete.
          </motion.p>

          {/* Animated Magnetic CTAs */}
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
                boxShadow: `0 16px 40px -10px ${stage.glow}`,
              }}
              className="group relative overflow-hidden rounded-full px-7 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:scale-[1.03] hover:brightness-110 active:scale-[0.97]"
            >
              <Link to="/quiz">
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: ["-120%", "220%"] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      repeatDelay: 1.4,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                )}
                <Sparkles className="mr-2 size-4" />
                Visit the Sports Club
                <ArrowRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="xl"
              className="group rounded-full border-white/25 bg-white/[0.06] px-7 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:scale-[1.03] hover:border-white/45 hover:bg-white/[0.14] hover:text-white active:scale-[0.97]"
            >
              <Link to="/shop">
                Go to Store
                <ArrowRight className="ml-1.5 size-4 opacity-75 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
              </Link>
            </Button>
          </motion.div>

          {/* Animated Trust Micro-Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-stone-300 sm:text-xs"
          >
            <span className="inline-flex items-center gap-1.5">
              <FlaskConical className="size-3.5" style={{ color: stage.accent }} />
              NABL Lab Reports
            </span>
            <span aria-hidden="true" className="text-white/20">•</span>
            <span className="inline-flex items-center gap-1.5">
              <RotateCcw className="size-3.5" style={{ color: stage.accent }} />
              10-Day Doorstep Returns
            </span>
            <span aria-hidden="true" className="text-white/20">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="size-3.5" style={{ color: stage.accent }} />
              Free Shipping &gt; ₹999
            </span>
          </motion.div>
        </div>

        {/* Right Column — Hyper-Animated 3D Titanium Product Monolith */}
        <div
          className="relative flex w-full min-w-0 flex-col items-center lg:col-span-5"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    scale: cardScrollScale,
                    transformStyle: "preserve-3d",
                  }
            }
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="group relative w-full max-w-[430px] rounded-[2.15rem] p-[1.5px] shadow-[0_36px_100px_-20px_rgba(0,0,0,0.92)] will-change-transform"
          >
            {/* Continuously Orbiting Conic Glow Border */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.15rem]">
              <motion.div
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{
                  background: `conic-gradient(from 0deg, transparent 0deg, ${stage.accent} 65deg, ${stage.accentSoft} 95deg, transparent 155deg, transparent 360deg)`,
                }}
                className="absolute -inset-[45%] opacity-90"
              />
              <div className="absolute inset-0 rounded-[2.15rem] border border-white/15" />
            </div>

            {/* Inner Frosted Titanium Card */}
            <div className="relative overflow-hidden rounded-[2.05rem] bg-gradient-to-b from-[#1E1A18]/95 via-[#161311]/95 to-[#0F0D0C]/98 p-3.5 backdrop-blur-2xl sm:p-4">
              {/* Dynamic Specular Glare */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBg }}
                  className="pointer-events-none absolute inset-0 opacity-70"
                />
              )}

              {/* Top Status Bar */}
              <div className="relative mb-3 flex items-center justify-between gap-2 px-1 pt-0.5">
                <span className="inline-flex min-w-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-stone-300">
                  <motion.span
                    key={`icon-${stage.id}`}
                    initial={prefersReducedMotion ? false : { rotate: -20, scale: 0.7 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  >
                    <StageIcon className="size-3.5" style={{ color: stage.accent }} />
                  </motion.span>
                  <span className="truncate">{stage.eyebrow}</span>
                </span>
                <span
                  style={{
                    borderColor: `${stage.accent}55`,
                    backgroundColor: `${stage.accent}1A`,
                    color: stage.accentSoft,
                  }}
                  className="shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider"
                >
                  {stage.tag}
                </span>
              </div>

              {/* Product Image Stage */}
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
                        : { opacity: 0, scale: 1.12, filter: "blur(8px)" }
                    }
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.94, filter: "blur(6px)" }
                    }
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative size-full"
                  >
                    {product && (
                      <motion.img
                        src={product.image}
                        alt={product.name}
                        animate={
                          prefersReducedMotion ? undefined : { scale: [1, 1.045, 1] }
                        }
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        className="size-full object-contain bg-white p-2 sm:object-cover sm:bg-transparent sm:p-0"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                    {/* Animated Metric Overlay */}
                    <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-4 sm:bottom-4">
                      <div>
                        <p
                          className="font-display text-4xl font-black leading-none tracking-tight text-white sm:text-5xl"
                          style={{ textShadow: `0 6px 28px ${stage.glow}` }}
                        >
                          <AnimatedCounter
                            value={stage.numericTarget}
                            decimals={stage.numericDecimals ?? 0}
                            prefix={stage.numericPrefix ?? ""}
                            suffix={stage.numericSuffix}
                            reduced={prefersReducedMotion}
                          />
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-stone-200">
                          {stage.metricLabel}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                        <BadgeCheck className="size-3" style={{ color: stage.accent }} />
                        Verified
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Product Title & Direct Link */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`meta-${stage.id}`}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative mt-3 flex items-center justify-between gap-3 px-1 pb-0.5"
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
                      style={{ backgroundColor: `${stage.accent}24`, borderColor: `${stage.accent}66` }}
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border text-white transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#0E0C0B]"
                    >
                      <ArrowUpRight className="size-4" />
                    </Link>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Orbiting Telemetry Micro-Cards (Desktop) */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -left-9 -top-4 hidden rounded-2xl border border-white/15 bg-[#181513]/92 px-3.5 py-2 shadow-2xl backdrop-blur-xl xl:flex xl:items-center xl:gap-2.5"
            >
              <span
                className="grid size-7 place-items-center rounded-lg"
                style={{ backgroundColor: `${stage.accent}28`, color: stage.accent }}
              >
                <FlaskConical className="size-3.5" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-white">100% Tested</p>
                <p className="text-[10px] text-stone-400">Batch CoA Ready</p>
              </div>
            </motion.div>

            {product && (
              <>
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
                  transition={{
                    duration: 4.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="pointer-events-none absolute -right-6 top-16 hidden items-center gap-1.5 rounded-full border border-white/15 bg-[#181513]/92 px-3 py-1.5 shadow-2xl backdrop-blur-xl xl:flex"
                >
                  <Star className="size-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-white">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-[10px] text-stone-400">
                    ({product.reviewsCount})
                  </span>
                </motion.div>

                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                  transition={{
                    duration: 5.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.0,
                  }}
                  className="pointer-events-none absolute -bottom-3 -right-5 hidden rounded-2xl border border-white/15 bg-[#181513]/92 px-3.5 py-2 shadow-2xl backdrop-blur-xl xl:block"
                >
                  <p className="text-[10px] uppercase tracking-wider text-stone-400">
                    From
                  </p>
                  <p className="font-display text-lg font-black leading-none text-white">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </motion.div>
              </>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Watermelon-Style Dynamic Scroll Island Dock */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-3 px-4 pb-5 pt-2 sm:px-6">
        <div className="relative inline-flex max-w-full items-center gap-1 rounded-full border border-white/15 bg-[#191614]/88 p-1.5 shadow-[0_18px_54px_-12px_rgba(0,0,0,0.88)] backdrop-blur-2xl">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous chapter"
            className="hidden size-9 shrink-0 cursor-pointer place-items-center rounded-full text-stone-400 transition-colors hover:bg-white/10 hover:text-white sm:grid"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div
            role="tablist"
            aria-label="Hero showcase chapters"
            className="flex max-w-full items-center gap-1 overflow-x-auto"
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
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:min-h-[40px] sm:px-4 sm:py-1.5 ${
                    isActive
                      ? "text-white"
                      : "text-stone-400 hover:text-stone-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="apple-hero-island-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      style={{
                        backgroundColor: item.accent,
                        boxShadow: `0 6px 22px -4px ${item.glow}`,
                      }}
                      className="absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  <Icon className="size-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next chapter"
            className="hidden size-9 shrink-0 cursor-pointer place-items-center rounded-full text-stone-400 transition-colors hover:bg-white/10 hover:text-white sm:grid"
          >
            <ChevronRight className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume showcase auto-play" : "Pause showcase auto-play"}
            title={isPaused ? "Play" : "Pause"}
            className="ml-0.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[0.06] text-stone-200 transition-colors hover:bg-white/15 hover:text-white sm:size-9"
          >
            {isPaused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>

          {/* Animated auto-cycle progress line */}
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
              className="pointer-events-none absolute inset-x-5 bottom-0 h-[2px] rounded-full opacity-85"
            />
          )}
        </div>
      </div>

      {/* Continuous Animated Velocity Ticker Ribbon (Bottom Edge) */}
      <div className="relative z-10 w-full overflow-hidden border-t border-white/10 bg-black/50 py-2.5 backdrop-blur-xl">
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-stone-300 sm:text-xs"
        >
          {[...HERO_TICKER, ...HERO_TICKER].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              {item}
              <span
                style={{ color: stage.accent }}
                className="text-[10px]"
              >
                ✦
              </span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
