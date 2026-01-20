import { Target, Wind, Pill, Smile } from "lucide-react";

const benefits = [
  {
    icon: Target,
    text: "Help you stop managing symptoms and start addressing the real root causes.",
  },
  {
    icon: Wind,
    text: "Turn your breath into your medicine and your mind into your ally.",
  },
  {
    icon: Pill,
    text: "Calm your gut, improve your sleep and restore your energy without constant boosters.",
  },
  {
    icon: Smile,
    text: "Stop emotions from hijacking your day so you can respond with clarity and power.",
  },
];

export const BenefitsSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-12 md:mb-16">
            If All This Program Did Was...
          </h2>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 p-6 rounded-xl bg-gradient-hero hover:shadow-card transition-all duration-300">
                <div className="flex-shrink-0 p-3 rounded-lg bg-primary/10">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-foreground/90 leading-relaxed pt-1">
                  {benefit.text}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-xl md:text-2xl font-medium text-foreground">
              Would it be worth 21 days of your attention?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
