import { Eye, HandHeart, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, type Variants } from "framer-motion";

const sessions = [
  {
    icon: Eye,
    title: "Truth Consciousness",
    description: "See clearly where you are stuck and what your soul truly wants.",
  },
  {
    icon: HandHeart,
    title: "Surrender",
    description: "Release emotional resistance and step into flow instead of fight.",
  },
  {
    icon: Sparkles,
    title: "Serotonin Activation",
    description: "Experience practices that support joy, lightness and emotional healing.",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.9, rotateX: -6 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { duration: 0.45, ease: EASE },
  },
};

export const LiveSessions = () => {
  return (
    <section className="relative overflow-hidden py-10 md:py-16 lg:py-20">
      {/* Highlighted background for this section */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_160%_at_10%_0%,#faf1df,transparent_55%),radial-gradient(110%_150%_at_90%_100%,#e3f4ea,transparent_60%),linear-gradient(135deg,#f8f5ff,#f7f7f2)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/5 via-transparent to-transparent mix-blend-soft-light" />
      <div className="pointer-events-none absolute -left-24 top-16 h-56 w-56 rounded-full bg-primary/25 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute right-[-60px] bottom-0 h-64 w-64 rounded-full bg-accent/30 blur-3xl opacity-60" />

      <motion.div
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        <div className="min-h-[80vh] flex flex-col justify-center max-w-6xl mx-auto space-y-8 md:space-y-10">
          {/* Heading */}
          <motion.div
            className="text-center space-y-3 md:space-y-4"
            variants={cardVariants}
          >
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-xs md:text-sm font-medium uppercase tracking-wider text-primary">
              Live with Dr. Valarmathi
            </span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground">
              3 Live Transformation Sessions
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground max-w-2xl mx-auto">
              Deep-dive, interactive sessions where you don&apos;t just learn — you experience
              the shift in real time.
            </p>
          </motion.div>

          {/* MOBILE: swipeable cards, all visible in one viewport */}
          <div className="md:hidden -mx-4 px-4">
            <motion.div
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
              variants={containerVariants}
            >
              {sessions.map((session, index) => {
                const Icon = session.icon;
                return (
                  <motion.div
                    key={index}
                    variants={cardVariants}
                    whileTap={{ scale: 0.96, rotateX: 4 }}
                    className="snap-center shrink-0 w-[80%]"
                  >
                    <Card className="border border-primary/20 bg-white/95 backdrop-blur-md shadow-card hover:shadow-elevated transition-all duration-300 rounded-2xl h-[220px] flex flex-col">
                      <CardContent className="px-5 py-6 flex flex-col items-center text-center justify-between h-full">
                        <div className="inline-flex p-3 rounded-full bg-gradient-to-tr from-primary to-accent shadow-sm mb-2">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {session.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {session.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* DESKTOP/TABLET: 3-column grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-8">
            {sessions.map((session, index) => {
              const Icon = session.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ y: -6, scale: 1.03, rotateX: 3 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <Card className="border border-primary/20 bg-white/95 backdrop-blur-md shadow-card hover:shadow-elevated transition-all duration-300 rounded-2xl h-full">
                    <CardContent className="p-6 lg:p-7 text-center space-y-4 flex flex-col h-full justify-between">
                      <div className="inline-flex p-4 rounded-full bg-gradient-to-tr from-primary to-accent shadow-sm mx-auto">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground">
                        {session.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {session.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Value summary (compact, still within viewport) */}
          <motion.div
            className="space-y-3 md:space-y-4"
            variants={cardVariants}
          >
            <div className="text-center px-4 py-4 md:px-6 md:py-6 rounded-xl bg-secondary/90 shadow-sm">
              <p className="text-base md:text-xl font-bold text-foreground">
                Value of live sessions:{" "}
                <span className="text-accent">₹30,000</span>
              </p>
            </div>

            <div className="text-center px-4 py-4 md:px-6 md:py-6 rounded-xl bg-primary/5 border border-primary/25">
              <p className="text-base md:text-xl font-bold text-foreground">
                Total value so far:{" "}
                <span className="text-primary">₹51,000</span>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
