import { CheckCircle2 } from "lucide-react";

/**
 * About Section Component
 * Design: Luxury Gradient Theme
 * - Asymmetric layout with image on right
 * - Trust indicators and key benefits
 * - Organic design elements
 */

export default function AboutSection() {
  const benefits = [
    "Безпечна технологія, затверджена дерматологами",
    "Результати видні після першої процедури",
    "Підходить для всіх типів шкіри",
    "Мінімальний дискомфорт під час процедури",
    "Довготривалі результати (до 2 років)",
    "Професійний персонал з багаторічним досвідом",
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#FEE2D5]/20 to-[#F3E8FF]/20 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-secondary rounded-full">
              <span className="text-primary font-poppins font-semibold text-sm">Про нас</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-sora font-bold text-foreground mb-6 leading-tight">
              Найсучасніша лазерна епіляція в місті
            </h2>

            <p className="text-lg text-foreground/70 font-poppins mb-8 leading-relaxed">
              Ми спеціалізуємось на лазерній епіляції вже понад 10 років. Наш клінік обладнаний найновішими технологіями, а персонал постійно підвищує свою кваліфікацію. Ваша безпека та задоволення - наш пріоритет.
            </p>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-poppins">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663067193903/izLunCVDGxq6QoiTfoPMg7/treatment-process-ktRuNfzcj52eb2AJJondEc.webp"
                alt="Лазерна епіляція процес"
                className="w-full h-full object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#6B21A8]/30 to-transparent"></div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl max-w-xs">
              <div className="text-3xl font-sora font-bold text-primary mb-2">10+</div>
              <p className="text-foreground/70 font-poppins text-sm">
                років успішної роботи з тисячами задоволених клієнтів
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
