import { Card } from "@/components/ui/card";
import { CheckCircle2, MessageCircle, Calendar, Sparkles } from "lucide-react";

/**
 * Process Section Component
 * Design: Luxury Gradient Theme
 * - Step-by-step process visualization
 * - Organic layout with connecting lines
 * - Icons and descriptions
 */

const steps = [
  {
    icon: MessageCircle,
    title: "Консультація",
    description: "Безплатна консультація з фахівцем. Обговорюємо ваші цілі та очікування.",
    number: "01",
  },
  {
    icon: Calendar,
    title: "План лікування",
    description: "Розробляємо індивідуальний план на основі типу волосся та шкіри.",
    number: "02",
  },
  {
    icon: Sparkles,
    title: "Процедури",
    description: "Проводимо серію лазерних процедур з інтервалом 4-6 тижнів.",
    number: "03",
  },
  {
    icon: CheckCircle2,
    title: "Результати",
    description: "Насолоджуйтесь гладкою шкірою та довготривалими результатами.",
    number: "04",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#F3E8FF]/20 to-[#FEE2D5]/20 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-secondary rounded-full">
            <span className="text-primary font-poppins font-semibold text-sm">Процес</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-sora font-bold text-foreground mb-6">
            Як ми працюємо
          </h2>

          <p className="text-lg text-foreground/70 font-poppins max-w-2xl mx-auto">
            Простий та прозорий процес від першої консультації до отримання результатів
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Card */}
                <Card className="p-8 rounded-2xl border-0 shadow-lg bg-white h-full hover:shadow-xl transition-all duration-300">
                  {/* Number Badge */}
                  <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-gradient-to-br from-[#FEE2D5] to-[#F3E8FF] flex items-center justify-center shadow-lg">
                    <span className="text-primary font-sora font-bold text-lg">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-6 mt-2">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="text-xl font-sora font-bold text-foreground mb-3">
                    {step.title}
                  </h3>

                  <p className="text-foreground/70 font-poppins text-sm leading-relaxed">
                    {step.description}
                  </p>
                </Card>

                {/* Arrow (Desktop Only) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-24 w-8 h-8 text-primary/30">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
