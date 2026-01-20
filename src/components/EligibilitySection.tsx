import { Clock, Brain, HeartPulse } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, type Variants } from "framer-motion";

const eligibilityCriteria = [
  {
    icon: Clock,
    title: "15 Minutes a Day",
    description:
      "You're willing to invest at least 15 minutes daily in your healing—no excuses, no shortcuts.",
  },
  {
    icon: Brain,
    title: "Deep Inner Work",
    description:
      "You can commit 2 focused hours once a week to learn, practice and integrate.",
  },
  {
    icon: HeartPulse,
    title: "Ready to Heal & Align",
    description:
      "You feel a strong inner nudge to rise above stress, anxiety and emotional chaos.",
  },
];

const cardVariants: Variants = {
  initial: { opacity: 0, y: 24, rotateX: -6, scale: 0.92 },
  inView: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const EligibilitySection = () => {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2 md:mb-4">
            Is This Journey for You?
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            A quick self-check to see if you&apos;re truly ready for a 21-day inner reset.
          </p>
        </div>

       {/* MOBILE: swipeable row (single line, bigger equal-height cards) */}
<div className="md:hidden -mx-4 px-4">
  <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3">
    {eligibilityCriteria.map((criteria, index) => {
      const Icon = criteria.icon;
      return (
        <motion.div
          key={index}
          variants={cardVariants}
          initial="initial"
          whileInView="inView"
          viewport={{ once: true, amount: 0.6 }}
          whileTap={{ scale: 0.96, rotateX: 5 }}
          className="snap-center shrink-0 w-[92%]"
        >
          <Card className="border border-border/70 hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated bg-card/95 backdrop-blur-sm rounded-2xl h-[300px] flex flex-col">
            <CardContent className="px-5 py-6 text-center flex flex-col flex-grow justify-between">
              
              {/* ICON */}
              <div className="inline-flex p-4 rounded-full bg-primary/10 mx-auto">
                <Icon className="w-7 h-7 text-primary" />
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold text-foreground">
                {criteria.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {criteria.description}
              </p>

            </CardContent>
          </Card>
        </motion.div>
      );
    })}
  </div>
</div>



        {/* DESKTOP / TABLET: 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-7 max-w-6xl mx-auto">
          {eligibilityCriteria.map((criteria, index) => {
            const Icon = criteria.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="initial"
                whileInView="inView"
                viewport={{ once: true, amount: 0.4 }}
                whileHover={{ y: -4, rotateX: 3, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              >
                <Card className="border border-border/70 hover:border-primary/60 transition-all duration-300 shadow-card hover:shadow-elevated bg-card/95 backdrop-blur-sm">
                  <CardContent className="px-5 py-6 lg:px-6 lg:py-7 text-center space-y-4">
                    <div className="inline-flex p-3 rounded-full bg-primary/10">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-foreground">
                      {criteria.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {criteria.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
