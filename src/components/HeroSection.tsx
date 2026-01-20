// src/components/HeroSection.tsx
import type { MouseEvent } from "react";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-meditation.jpg";

/* ---------- Framer Motion variants ---------- */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const staggerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE },
  },
};

export const HeroSection = () => {
  const prefersReducedMotion = useReducedMotion();

  // Parallax tilt for image card (desktop)
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(my, [-60, 60], [10, -10]),
    { stiffness: 150, damping: 20 }
  );
  const rotateY = useSpring(
    useTransform(mx, [-60, 60], [-10, 10]),
    { stiffness: 150, damping: 20 }
  );

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set(e.clientX - (rect.left + rect.width / 2));
    my.set(e.clientY - (rect.top + rect.height / 2));
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden">
      {/* Top navbar-style banner - first, with no extra margin from hero */}
      <div className="w-full bg-slate-900/95 backdrop-blur border-b border-white/10">
        <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center md:items-center gap-3 md:gap-4 justify-between">
          {/* TEXT */}
          <p className="text-xs sm:text-sm md:text-sm text-slate-100 text-center md:text-left leading-snug md:leading-normal max-w-2xl">
            <span className="font-semibold">
              Thank You for Saving Your FREE Seat!
            </span>{" "}
            Please click on the button to join the WhatsApp group — all updates
            will be shared over there.
          </p>

          {/* RIGHT SIDE: button + one-time offer note */}
          <div className="w-full md:w-auto flex flex-col md:items-end gap-1">
            {/* BUTTON */}
            <a
              href="https://wa.me/0000000000" // 🔁 replace with real WhatsApp link
              target="_blank"
              rel="noreferrer"
              className="w-full md:w-auto"
            >
              <Button
                size="sm"
                className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-4 py-2"
              >
                <MessageCircle className="h-4 w-4" />
                Join WhatsApp Group
              </Button>
            </a>

            {/* OFFER TEXT (now on mobile + desktop) */}
            <p className="text-xs sm:text-sm text-amber-300 text-center md:text-right font-medium leading-tight">
              Please look through our{" "}
              <span className="font-semibold">One-Time Offer</span> below 👇
            </p>
          </div>
        </div>
      </div>

      {/* Live background: animated gradient + blobs + subtle noise + sunrise */}
      <div className="absolute inset-0 -z-10">
        {/* base animated gradient */}
        <div className="absolute inset-0 animate-gradient-hero bg-[radial-gradient(40%_60%_at_10%_10%,rgba(164,213,165,0.35),transparent_60%),radial-gradient(35%_55%_at_90%_20%,rgba(244,195,125,0.35),transparent_60%),linear-gradient(120deg,#f7f6f2,rgba(247,246,242,0.95))]" />
        {/* soft sunrise from top */}
        <div className="pointer-events-none absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#FAD9A1]/70 via-transparent to-transparent mix-blend-screen" />
        {/* floating blobs */}
        <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-primary/20 blur-3xl animate-float-slow" />
        <div className="absolute right-[-60px] top-32 h-64 w-64 rounded-full bg-secondary/25 blur-3xl animate-float-slower" />
        {/* noise */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light noise-texture" />
      </div>

      <motion.div
        className="container mx-auto px-4 py-8 md:py-12 lg:py-16" // hero spacing; navbar unaffected
        variants={staggerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Layout: 1 column on mobile, 2 on lg */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* LEFT: copy + (mobile image + CTAs) */}
          <motion.div
            className="space-y-4 md:space-y-6 lg:space-y-7"
            variants={containerVariants}
          >
            {/* small label (edit / remove if not needed) */}
            <motion.div variants={itemVariants} className="inline-block">
              <span className="text-[11px] sm:text-xs md:text-sm font-medium text-primary uppercase tracking-[0.18em]">
                21-DAY GUIDED SELF-HEALING JOURNEY
              </span>
            </motion.div>

            {/* headline */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground"
            >
              <span className="bg-gradient-to-r from-primary/90 via-[#6D9DC5] to-[#F4C37D] bg-clip-text text-transparent animate-shine">
                Now, Do You Also Want My ENTIRE Webinar Template, Script &amp; Our
                Secret 15 Minute VIP Interviews?
              </span>{" "}
              in Just 21 Days
            </motion.h1>

            {/* MOBILE IMAGE: directly after headline */}
            <motion.div
              variants={itemVariants}
              className="relative rounded-2xl overflow-hidden shadow-elevated ring-1 ring-black/5 lg:hidden"
            >
              <img
                src={heroImage}
                alt="Person in peaceful meditation with healing energy"
                className="w-full h-auto object-cover select-none"
                draggable={false}
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,.22),transparent)] animate-shimmer" />
            </motion.div>

            {/* concise value strip */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] md:text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                <span>21 days • 15 min/day</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-secondary" />
                <span>Live guidance + daily practices</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Bonuses &amp; private community included</span>
              </div>
            </motion.div>

            {/* ONE-TIME OFFER STRIP (strong) */}
            <motion.div
              variants={itemVariants}
              className="rounded-xl bg-white/80 md:bg-white/90 backdrop-blur-sm px-4 py-3 sm:px-5 sm:py-4 inline-flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 shadow-soft border border-primary/20 max-w-xl"
            >
              <p className="text-xs sm:text-sm font-medium text-[#374151]">
                Founding member launch price (only for this first batch):
              </p>
              <p className="text-lg sm:text-xl md:text-2xl font-extrabold text-[#BB7A2F]">
                ₹6,999{" "}
                <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-[#7c5b30]">
                  + GST • will increase next batch
                </span>
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1"
            >
              {/* Primary CTA */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative w-full sm:w-auto sm:flex-1"
              >
                <div className="pointer-events-none absolute -inset-[2px] rounded-xl bg-gradient-to-r from-[#F4C37D] via-[#A3D9A5] to-[#6D9DC5] opacity-0 group-hover:opacity-40 blur-sm transition-opacity" />
                <Button
                  size="lg"
                  className="relative w-full rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground shadow-elevated text-sm sm:text-base md:text-lg px-4 py-3.5 md:px-8 md:py-5 transition-all focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent/60"
                  onClick={() => scrollTo("pricing")}
                >
                  Claim Founding Member Spot Now
                </Button>
              </motion.div>

              {/* Secondary CTA */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto sm:flex-1"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full rounded-xl border-primary text-primary hover:bg-primary/5 text-sm sm:text-base md:text-lg px-4 py-3.5 md:px-8 md:py-5"
                  onClick={() => scrollTo("program-overview")}
                >
                  <span className="block md:hidden">See what you get</span>
                  <span className="hidden md:block">See everything included</span>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT: desktop hero image with parallax tilt */}
          <motion.div
            ref={cardRef}
            onMouseMove={prefersReducedMotion ? undefined : onMove}
            onMouseLeave={prefersReducedMotion ? undefined : onLeave}
            style={
              prefersReducedMotion
                ? {}
                : {
                    rotateX,
                    rotateY,
                    transformPerspective: 900,
                  }
            }
            className="relative will-change-transform hidden lg:block"
            variants={containerVariants}
          >
            {/* soft halo behind image */}
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-primary/25 via-accent/20 to-secondary/25 blur-3xl opacity-70" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="relative rounded-2xl overflow-hidden shadow-elevated ring-1 ring-black/5"
            >
              <img
                src={heroImage}
                alt="Person in peaceful meditation with healing energy"
                className="w-full h-auto object-cover select-none"
                draggable={false}
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,.28),transparent)] animate-shimmer" />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          className="mt-8 md:mt-10 flex items-center gap-2 text-[11px] md:text-xs text-muted-foreground"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span>Scroll to explore the full 21-day journey</span>
        </motion.div>
      </motion.div>
    </section>
  );
};
