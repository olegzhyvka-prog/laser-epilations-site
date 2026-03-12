import { Card } from "@/components/ui/card";
import { Zap, Leaf, Shield, Clock } from "lucide-react";

/**
 * Services Section Component
 * Design: Luxury Gradient Theme
 * - Grid layout with service cards
 * - Icons and descriptions
 * - Hover effects with gradient backgrounds
 */

const services = [
  {
    icon: Zap,
    title: "Швидка процедура",
    description: "Обробка великих ділянок за 15-30 хвилин. Ви можете повернутися до звичайного життя одразу ж.",
    color: "from-[#FEE2D5] to-[#FBCFE8]",
  },
  {
    icon: Leaf,
    title: "Природні результати",
    description: "Гладка шкіра без подразнення. Результати видні після 3-6 сеансів, залежно від типу волосся.",
    color: "from-[#F3E8FF] to-[#E9D5FF]",
  },
  {
    icon: Shield,
    title: "Безпечна технологія",
    description: "Затверджено дерматологами. Лазер видаляє волосся без пошкодження навколишної шкіри.",
    color: "from-[#FBCFE8] to-[#F3E8FF]",
  },
  {
    icon: Clock,
    title: "Довготривалий ефект",
    description: "Результати зберігаються до 2 років. Мінімальна кількість підтримуючих процедур.",
    color: "from-[#FEE2D5] to-[#F3E8FF]",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-[#FEFAF5]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-secondary rounded-full">
            <span className="text-primary font-poppins font-semibold text-sm">Послуги</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-sora font-bold text-foreground mb-6">
            Чому вибирають нас
          </h2>

          <p className="text-lg text-foreground/70 font-poppins max-w-2xl mx-auto">
            Ми пропонуємо комплексний підхід до лазерної епіляції з найкращими результатами
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-8 rounded-2xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white group"
              >
                {/* Icon Background */}
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-xl font-sora font-bold text-foreground mb-3">
                  {service.title}
                </h3>

                <p className="text-foreground/70 font-poppins text-sm leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
