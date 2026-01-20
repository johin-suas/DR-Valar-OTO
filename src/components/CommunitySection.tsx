import { Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const CommunitySection = () => {
  return (
    <section className="py-10 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Main block */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            {/* Icon */}
            <div className="flex-shrink-0">
              <div className="p-4 md:p-5 rounded-2xl bg-gradient-primary shadow-sm">
                <Users className="w-12 h-12 md:w-14 md:h-14 text-primary-foreground" />
              </div>
            </div>

            {/* Text */}
            <div className="flex-grow space-y-3 text-center md:text-left">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  You Don&apos;t Walk This Path Alone
                </h2>
                <Badge className="bg-value-tag text-value-tag-foreground hover:bg-value-tag">
                  Community Support Group – Value: ₹7,000
                </Badge>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Get access to a private, like-minded community of seekers who keep you
                accountable, inspired and supported as you progress through the 21 days.
              </p>
            </div>
          </div>

          {/* Value box */}
          <div className="mt-6 md:mt-8 text-center px-4 py-4 md:px-6 md:py-6 rounded-xl bg-primary/5 border border-primary/20">
            <p className="text-base md:text-xl font-bold text-foreground">
              Total value so far: <span className="text-primary">₹58,000</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
