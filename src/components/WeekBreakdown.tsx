import { useState, MouseEvent } from "react";
import { Leaf, Activity, Brain } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence, type Variants } from "framer-motion";

const weeks = [
  {
    icon: Leaf,
    week: "Week 1",
    title: "Thiru Amudham (Self-Healing Reset)",
    subtitle: "Reset your nervous system and start healing from within.",
    benefits: [
      "Ancient breath techniques to flip anxiety into clarity in under 3 minutes.",
      "A 21-minute night ritual that helps your body repair while you sleep.",
      "Simple practices to start activating your body's built-in healing system.",
    ],
    value: "₹7,000",
  },
  {
    icon: Activity,
    week: "Week 2",
    title: "Nithya Ollukkam (Lifestyle That Heals)",
    subtitle: "Rebuild your daily rhythm so your body works with you, not against you.",
    benefits: [
      "A forgotten daily rhythm that supports fat burn, gut health and hormonal balance.",
      "Step-by-step gut and liver detox flow you can actually follow.",
      "Understand the hidden energy system nobody told you about.",
    ],
    value: "₹7,000",
  },
  {
    icon: Brain,
    week: "Week 3",
    title: "Manas Suddhi (Emotional & Mindset Reprogramming)",
    subtitle: "Rewire your emotional patterns and subconscious narrative.",
    benefits: [
      "Silence inner noise and emotional chaos with simple, repeatable tools.",
      "Spot and flip subconscious codes that secretly run your life.",
      "Learn to respond like a master, not react like a victim.",
    ],
    value: "₹7,000",
  },
];

const bookVariants: Variants = {
  initial: { opacity: 0, y: 16, rotateX: -8, scale: 0.96 },
  inView: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  tap: { scale: 0.97, rotateX: 4 },
};

const modalVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, y: 24, scale: 0.97, transition: { duration: 0.25 } },
};

export const WeekBreakdown = () => {
  const [activeWeekIndex, setActiveWeekIndex] = useState<number | null>(null);

  const handleOpen = (index: number) => setActiveWeekIndex(index);
  const handleClose = (e?: MouseEvent<HTMLElement>) => {
  e?.stopPropagation?.();
  setActiveWeekIndex(null);
};

  const activeWeek = activeWeekIndex !== null ? weeks[activeWeekIndex] : null;

  return (
    <section className="relative py-16 md:py-24">
      {/* subtle separator from previous section */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-background via-background/80 to-transparent" />
      <div className="h-px w-full max-w-4xl mx-auto mb-10 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4">
        {/* Program overview heading (merged from ProgramOverview) */}
        <div className="max-w-4xl mx-auto text-center space-y-4 md:space-y-6 mb-10 md:mb-14">
          <h2
            id="program-overview"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground"
          >
            What Is 21-Days Chaitanya Jyothi Kriya?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            A 3-week guided self-healing path that blends breathwork, emotional mastery,
            energy alignment and lifestyle reset to help you move from chaotic overthinking
            to peaceful inner power.
          </p>
        </div>

        {/* MOBILE: 3 “book” tiles that open full-screen pop-in */}
        <div className="md:hidden max-w-md mx-auto">
          <div className="flex flex-col gap-4">
            {weeks.map((week, index) => {
              const Icon = week.icon;
              return (
                <motion.button
                  key={week.week}
                  type="button"
                  variants={bookVariants}
                  initial="initial"
                  whileInView="inView"
                  viewport={{ once: true, amount: 0.5 }}
                  whileTap="tap"
                  onClick={() => handleOpen(index)}
                  className="relative w-full rounded-2xl bg-[linear-gradient(135deg,#f7f3ea,#fdfaf5)] border border-primary/15 shadow-card hover:shadow-elevated px-4 py-4 flex items-center gap-4 active:translate-y-0.5 transition-all"
                >
                  {/* “Book spine” effect */}
                  <div className="h-full w-2 rounded-full bg-gradient-to-b from-primary/70 to-primary/30" />
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold tracking-wider uppercase text-primary/80">
                        {week.week}
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {week.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground line-clamp-2">
                        {week.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="ml-auto text-[11px] font-semibold text-primary">
                    Tap to open
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP / TABLET: original detailed cards */}
        <div className="hidden md:block">
          <div className="max-w-6xl mx-auto space-y-8 md:space-y-10">
            {weeks.map((week, index) => (
              <Card
                key={index}
                className="shadow-elevated border-2 hover:border-primary/30 transition-all duration-300"
              >
                <CardContent className="p-6 md:p-8 lg:p-10">
                  <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="p-4 rounded-xl bg-gradient-primary">
                        <week.icon className="w-10 h-10 md:w-12 md:h-12 text-primary-foreground" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-grow space-y-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                            {week.week}
                          </span>
                          <Badge className="bg-value-tag text-value-tag-foreground hover:bg-value-tag">
                            Value: {week.value}
                          </Badge>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                          {week.title}
                        </h3>
                        <p className="text-lg text-muted-foreground font-medium">
                          {week.subtitle}
                        </p>
                      </div>

                      <ul className="space-y-3">
                        {week.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            <span className="text-foreground/90 leading-relaxed">
                              {benefit}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Value Summary */}
            <div className="text-center p-6 md:p-8 rounded-xl bg-secondary">
              <p className="text-xl md:text-2xl font-bold text-foreground">
                Total value of core 21-day training:{" "}
                <span className="text-primary">₹21,000</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE MODAL: full-screen pop with blur */}
      <AnimatePresence>
        {activeWeek && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-background/40 backdrop-blur-md md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative mx-4 w-full max-w-md rounded-2xl bg-card shadow-elevated border border-border/60 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
                {/* header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <activeWeek.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary/80">
                        {activeWeek.week}
                      </p>
                      <h3 className="text-lg font-bold text-foreground">
                        {activeWeek.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground hover:bg-muted/80"
                  >
                    Close
                  </button>
                </div>

                <p className="text-sm text-muted-foreground font-medium">
                  {activeWeek.subtitle}
                </p>

                <ul className="space-y-3">
                  {activeWeek.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-sm text-foreground/90 leading-relaxed">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Badge className="bg-value-tag text-value-tag-foreground hover:bg-value-tag">
                    Value: {activeWeek.value}
                  </Badge>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
