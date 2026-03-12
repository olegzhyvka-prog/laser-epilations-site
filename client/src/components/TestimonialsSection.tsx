import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

/**
 * Testimonials Section Component
 * Design: Luxury Gradient Theme
 * - Client testimonials with ratings
 * - Gradient backgrounds
 * - Professional layout
 */

const testimonials = [
  {
    name: "Марія К.",
    role: "Клієнтка",
    text: "Дуже задоволена результатами! Після 5 сеансів шкіра стала абсолютно гладкою. Персонал дуже ввічливий та професійний.",
    rating: 5,
    initials: "МК",
  },
  {
    name: "Анна П.",
    role: "Клієнтка",
    text: "Найкраще рішення, яке я коли-небудь приймала. Процедура не больна, результати видні вже після першого сеансу!",
    rating: 5,
    initials: "АП",
  },
  {
    name: "Олена Л.",
    role: "Клієнтка",
    text: "Клініка дуже чистопліотна, атмосфера розслабляюча. Фахівці знають свою справу. Рекомендую всім!",
    rating: 5,
    initials: "ОЛ",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#FEE2D5]/20 to-[#F3E8FF]/20 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-secondary rounded-full">
            <span className="text-primary font-poppins font-semibold text-sm">Відгуки</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-sora font-bold text-foreground mb-6">
            Що говорять наші клієнти
          </h2>

          <p className="text-lg text-foreground/70 font-poppins max-w-2xl mx-auto">
            Тисячі задоволених клієнтів довіряють нам своєю красою
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8 rounded-2xl border-0 shadow-lg bg-gradient-to-br from-white to-[#FEFAF5] hover:shadow-xl transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#D97706] text-[#D97706]"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/80 font-poppins mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FEE2D5] to-[#F3E8FF] flex items-center justify-center">
                  <span className="font-sora font-bold text-primary text-sm">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <h4 className="font-sora font-bold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-foreground/60 font-poppins text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
