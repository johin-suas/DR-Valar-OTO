import { Button } from "@/components/ui/button";

export const FinalCTA = () => {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden py-10 md:py-14 lg:py-16 bg-gradient-to-br from-accent/10 via-primary/10 to-accent/20">
      {/* Soft floating glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-4 left-4 w-32 h-32 bg-accent/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-4 right-4 w-44 h-44 bg-primary/30 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-5 md:space-y-6">
          {/* Heading */}
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold leading-snug text-foreground">
            In 21 Days, You Can Stay the Same{" "}
            <span className="block sm:inline">
              —{" "}
              <span className="text-primary">
                or Step Into a New You
              </span>
            </span>
          </h2>

          {/* Subcopy */}
          <p className="text-sm sm:text-base md:text-lg text-foreground/90 leading-relaxed max-w-2xl mx-auto">
            If you go back to your old patterns, life will keep pulling you into the
            same loops of overthinking, poor sleep and emotional chaos. Commit to 21
            days and you don&apos;t just add techniques — you reshape your identity.
          </p>

          {/* CTA */}
          <div className="pt-2 space-y-3">
            <Button
              size="lg"
              onClick={scrollToPricing}
              className="w-full sm:w-auto rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground shadow-soft text-sm sm:text-base md:text-lg px-6 sm:px-10 md:px-12 py-3.5 md:py-5 transition-transform hover:scale-[1.02]"
            >
              <span className="block sm:hidden">
                Start Your 21-Day Journey
              </span>
              <span className="hidden sm:block">
                Start Your 21-Day Chaitanya Jyothi Kriya Journey
              </span>
            </Button>

            <p className="text-[11px] sm:text-xs md:text-sm text-foreground/80">
              Only ₹6,999 + GST • Limited founding member spots
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
