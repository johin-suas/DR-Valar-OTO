import { Award, GraduationCap, Users, TrendingUp } from "lucide-react";
import instructorImage from "@/assets/instructor-portrait.jpg";

const credentials = [
  {
    icon: Award,
    text: "Multiple awards and recognitions",
  },
  {
    icon: GraduationCap,
    text: "PhD in Emotional Mastery & MBA in Business Excellence",
  },
  {
    icon: Users,
    text: "Helped thousands break free from stress and burnout",
  },
  {
    icon: TrendingUp,
    text: "Known for practical, science-backed spiritual tools",
  },
];

export const InstructorSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Meet Your Guide
            </h2>
            <p className="text-xl md:text-2xl text-primary font-semibold">
              Dr. Valarmathi Srinivasan
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={instructorImage}
                  alt="Dr. Valarmathi Srinivasan - Energy Transformation Coach"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2 space-y-6">
              <p className="text-lg text-foreground/90 leading-relaxed">
                Dr. Valarmathi Srinivasan is an Energy Transformation Coach, Certified Breath Coach and Acupuncture Therapist with a PhD in Emotional Mastery and an MBA in Business Excellence. She has helped thousands break free from stress, anxiety and burnout by combining ancient wisdom with modern science.
              </p>

              <div className="space-y-4">
                {credentials.map((credential, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-300">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <credential.icon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-foreground/90 pt-1">{credential.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
