import { BookOpen, Heart, Sparkles, Zap, Droplet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const bonuses = [
  {
    icon: BookOpen,
    title: "Euphoric Energy Recipes",
    description:
      "Recipes that clean your gut, support hormones and still taste amazing.",
  },
  {
    icon: Heart,
    title: "The Self Love Toolkit",
    description:
      "Daily rituals and tools to shut down the inner critic and rebuild self-worth.",
  },
  {
    icon: Sparkles,
    title: "Aura Awakening Toolkit",
    description:
      "Practices to clean your energetic field and shift your vibration.",
  },
  {
    icon: Zap,
    title: "Acupuncture for Energy Management",
    description:
      "Simple pressure points to plug energy leaks and calm your nervous system.",
  },
  {
    icon: Droplet,
    title: "Ultimate Skin Care Course",
    description:
      "Heal your skin from the inside out by supporting liver and gut.",
  },
];

export const BonusesSection = () => {
  return (
    <section className="py-10 md:py-16 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-10">
          
          {/* Heading */}
          <div className="text-center space-y-2 md:space-y-3">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">
              Exclusive Bonuses When You Join Today
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto">
              Practical tools that amplify your transformation.
            </p>
          </div>

          {/* Bonus cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {bonuses.map((bonus, index) => {
              const Icon = bonus.icon;
              return (
                <Card
                  key={index}
                  className="border border-accent/30 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-md rounded-xl"
                >
                  <CardContent className="p-4 md:p-5 space-y-3">
                    <div className="inline-flex p-3 rounded-lg bg-accent/10">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-base md:text-lg font-semibold text-foreground leading-snug">
                      {bonus.title}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                      {bonus.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Total bonuses */}
          <div className="text-center px-4 py-4 md:px-6 md:py-6 rounded-xl bg-secondary shadow-sm">
            <p className="text-lg md:text-xl font-bold text-foreground">
              Total bonus value: <span className="text-accent">₹7,500</span>
            </p>
          </div>

          {/* Grand total */}
          <div className="text-center px-4 py-4 md:px-6 md:py-6 rounded-xl bg-primary/5 border border-primary/20">
            <p className="text-lg md:text-xl font-bold text-foreground">
              Total value now: <span className="text-primary">₹65,500</span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
