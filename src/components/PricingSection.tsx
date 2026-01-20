import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const PricingSection = () => {
  return (
    <section
      id="pricing"
      className="relative py-12 md:py-20 lg:py-24 overflow-hidden text-white"
    >
      {/* Dark Background + Color Glow */}
      <div className="absolute inset-0 -z-20 bg-[#0a0a14]" />

      {/* Soft multicolor background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(244,195,125,0.25),transparent_65%),radial-gradient(circle_at_70%_80%,rgba(109,157,197,0.25),transparent_65%),linear-gradient(135deg,#0a0a14,#11121a)]" />

      {/* Top + bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8 md:space-y-10">
          {/* Heading */}
          <div className="text-center space-y-3 md:space-y-4">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
              All This Transformation at a{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Fraction of the Value
              </span>
            </h2>
            <p className="text-xs md:text-sm text-white/70 max-w-xl mx-auto">
              You're not paying for information — you're investing in a 
              structured inner reset normally worth much more.
            </p>
          </div>

          {/* Glowing pricing card */}
          <div className="relative">
            {/* Glow around card */}
            <div className="pointer-events-none absolute -inset-6 rounded-[30px] bg-[radial-gradient(circle_at_50%_0%,rgba(244,195,125,0.4),transparent_65%),radial-gradient(circle_at_50%_100%,rgba(109,157,197,0.4),transparent_65%)] blur-2xl opacity-80 animate-pricing-pulse" />

            <div className="relative backdrop-blur-xl bg-white/5 rounded-[24px] shadow-2xl p-6 md:p-10 space-y-8 border border-white/10">
              
              {/* Pricing rows */}
              <div className="space-y-4 md:space-y-6">
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-3 pb-4 border-b border-white/20">
                  <span className="text-sm md:text-lg text-white/80">
                    Total value of program + bonuses:
                  </span>
                  <span className="text-xl md:text-3xl font-bold line-through text-white/60">
                    ₹85,500
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-3 pb-4 border-b border-white/20">
                  <span className="text-sm md:text-lg text-white/80">
                    Regular / retail price:
                  </span>
                  <span className="text-xl md:text-3xl font-bold line-through text-white/60">
                    ₹25,000
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between gap-3 p-4 md:p-6 rounded-xl bg-accent/20 border border-accent/60">
                  <span className="text-base md:text-2xl font-bold text-white">
                    Today’s founding member price:
                  </span>
                  <div className="text-right">
                    <p className="text-2xl md:text-4xl font-extrabold text-accent">
                      ₹6,999
                      <span className="ml-1 text-sm md:text-xl text-accent/70">
                        + GST
                      </span>
                    </p>
                    <p className="mt-1 text-[11px] md:text-xs text-white/80">
                      You save{" "}
                      <span className="font-semibold text-accent">₹78,500</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Included list */}
              <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                {[
                  "21-day guided video training",
                  "3 live transformation sessions",
                  "Private community access",
                  "5 exclusive e-book bonuses",
                  "Meditation pack & journal",
                  "Lifetime access to materials",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-sm md:text-base text-white/90"
                  >
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-accent mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="text-center space-y-3 md:space-y-4">
                <Button
                  size="lg"
                  className="relative w-full sm:w-auto rounded-2xl bg-accent hover:bg-accent/90 text-accent-foreground shadow-[0_0_45px_rgba(244,195,125,0.85)] hover:shadow-[0_0_60px_rgba(244,195,125,1)] text-base md:text-xl px-6 md:px-12 py-4 md:py-6 group overflow-hidden transition-shadow duration-300"
                >
                  {/* Inner shimmer */}
                  <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)] translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-800 ease-out" />

                  <span className="relative block">
                    <span className="inline md:hidden">
                      Join now for ₹6,999 + GST
                    </span>
                    <span className="hidden md:inline">
                      Join the 21-Day Chaitanya Jyothi Kriya for ₹6,999 + GST
                    </span>
                  </span>
                </Button>

                <p className="text-[11px] md:text-sm text-white/70">
                  One-time payment. Limited founding-member seats.  
                  Next batch may have higher pricing.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Text */}
          <p className="text-center text-[11px] md:text-xs text-white/60">
            If you feel the inner nudge, trust it. Opportunities like this are rare.
          </p>
        </div>
      </div>
    </section>
  );
};
