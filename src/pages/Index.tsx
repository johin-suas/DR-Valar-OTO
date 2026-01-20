import { HeroSection } from "@/components/HeroSection";
import { EligibilitySection } from "@/components/EligibilitySection";
import { ProgramOverview } from "@/components/ProgramOverview";
import { WeekBreakdown } from "@/components/WeekBreakdown";
import { LiveSessions } from "@/components/LiveSessions";
import { CommunitySection } from "@/components/CommunitySection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { BonusesSection } from "@/components/BonusesSection";
import { FastActionBonuses } from "@/components/FastActionBonuses";
import { PricingSection } from "@/components/PricingSection";
import { InstructorSection } from "@/components/InstructorSection";
import { FAQSection } from "@/components/FAQSection";
import { FinalCTA } from "@/components/FinalCTA";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <EligibilitySection />
      <WeekBreakdown />
      <LiveSessions />
      <CommunitySection />
      <BonusesSection />
      <FastActionBonuses />
      <PricingSection />
      {/* <FAQSection /> */}
      <FinalCTA />
    </main>
  );
};

export default Index;
