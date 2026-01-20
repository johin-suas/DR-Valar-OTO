import { Music, BookHeart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fastActionBonuses = [
  {
    icon: Music,
    title: "Peaceful Meditation Pack",
    value: "₹5,000",
    description:
      "Soothing guided meditations to calm your body, clear your mind and reset your energy anytime.",
  },
  {
    icon: BookHeart,
    title: "Emotional Mastery Journal",
    value: "₹15,000",
    description:
      "Guided journaling templates to track emotional shifts, process triggers and deepen your healing journey.",
  },
];

export const FastActionBonuses = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-10">
          {/* Heading */}
          <div className="text-center space-y-2 md:space-y-3">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">
              Fast Action Bonuses Worth ₹20,000
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              Claim these premium bonuses when you enroll today.
            </p>
          </div>

          {/* MOBILE: horizontal 2-column style (scrollable, no visible scrollbar) */}
          <div className="md:hidden -mx-4 px-4">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
              {fastActionBonuses.map((bonus, index) => {
                const Icon = bonus.icon;
                return (
                  <div
                    key={index}
                    className="snap-center shrink-0 w-[85%] max-w-xs"
                  >
                    <Card className="border border-accent/30 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
                      <CardContent className="p-5 space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="p-3 rounded-xl bg-gradient-accent">
                            <Icon className="w-7 h-7 text-accent-foreground" />
                          </div>
                          <Badge className="bg-accent text-accent-foreground hover:bg-accent text-[11px] px-2 py-1">
                            Value: {bonus.value}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-base font-semibold text-foreground">
                            {bonus.title}
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {bonus.description}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DESKTOP/TABLET: true 2-column grid in one row */}
          <div className="hidden md:grid md:grid-cols-2 gap-6 md:gap-8">
            {fastActionBonuses.map((bonus, index) => {
              const Icon = bonus.icon;
              return (
                <Card
                  key={index}
                  className="border border-accent/30 shadow-sm hover:shadow-md hover:border-accent/60 transition-all duration-300 rounded-xl h-full"
                >
                  <CardContent className="p-6 lg:p-7 space-y-4 flex flex-col h-full">
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 rounded-xl bg-gradient-accent">
                        <Icon className="w-8 h-8 text-accent-foreground" />
                      </div>
                      <Badge className="bg-accent text-accent-foreground hover:bg-accent text-xs md:text-sm px-3 py-1">
                        Value: {bonus.value}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {bonus.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {bonus.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Total value */}
          <div className="text-center px-4 py-4 md:px-6 md:py-6 rounded-xl bg-accent/5 border border-accent/30">
            <p className="text-lg md:text-2xl font-bold text-foreground">
              Total value of everything you get:{" "}
              <span className="text-accent">₹85,500</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
