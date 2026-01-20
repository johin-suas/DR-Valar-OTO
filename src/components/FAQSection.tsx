import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How much time do I need each day?",
    answer: "You need a minimum of 15 minutes daily for the core practices. Additionally, we recommend setting aside 2 focused hours once a week for deeper learning and integration sessions.",
  },
  {
    question: "Is this suitable for beginners?",
    answer: "Absolutely! This program is designed for anyone ready to commit to their healing journey, regardless of prior experience with breathwork, meditation, or energy practices. Dr. Valarmathi guides you step-by-step.",
  },
  {
    question: "Will I get recordings of live sessions?",
    answer: "Yes! All live transformation sessions are recorded and made available to you. You'll have lifetime access to all recordings and materials, so you can revisit them anytime.",
  },
  {
    question: "What if I miss a day?",
    answer: "Life happens! While consistency is important for transformation, missing a day won't derail your progress. Simply pick up where you left off. The community support group will help keep you accountable and motivated.",
  },
  {
    question: "Is this a replacement for medical treatment?",
    answer: "No. This program is designed to support your overall well-being through breathwork, lifestyle optimization, and emotional mastery. It is not a substitute for professional medical treatment. Always consult your healthcare provider for medical concerns.",
  },
  {
    question: "What format are the lessons in?",
    answer: "All lessons are delivered as high-quality video content that you can access through our private online platform. You'll also receive downloadable resources, worksheets, and bonus materials in PDF format.",
  },
  {
    question: "Is there a refund policy?",
    answer: "Due to the immediate access to digital content and live sessions, all sales are final. However, we're confident this program will deliver transformational value when you commit to the full 21 days.",
  },
];

export const FAQSection = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-2 border-border rounded-xl px-6 bg-card shadow-card hover:shadow-elevated transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-primary py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
