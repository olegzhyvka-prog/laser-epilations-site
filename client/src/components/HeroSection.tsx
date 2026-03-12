import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

/**
 * Hero Section Component
 * Design: Luxury Gradient Theme
 * - Large hero image with gradient overlay
 * - Compelling headline and CTA
 * - Organic wave divider at bottom
 */

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663067193903/izLunCVDGxq6QoiTfoPMg7/hero-laser-epilations-hBqcUaPZGcNVNY7adVHz9f.webp')",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FEFAF5]/95 via-[#FEE2D5]/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-sora font-bold text-foreground mb-6 leading-tight">
            Гладка шкіра без зусиль
          </h1>

          <p className="text-lg md:text-xl text-foreground/80 mb-8 font-poppins leading-relaxed max-w-xl">
            Сучасна лазерна епіляція з найновішим обладнанням. Безпечно, ефективно, комфортно. Позбавтеся небажаного волосся назавжди.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#6B21A8] to-[#8B5CF6] text-white hover:shadow-xl transition-all duration-300 text-base"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Записатися на консультацію
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-base"
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            >
              Дізнатися більше
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row gap-8 mt-12 pt-8 border-t border-border/30">
            <div>
              <div className="text-3xl font-sora font-bold text-primary">500+</div>
              <p className="text-foreground/70 font-poppins">Задоволених клієнтів</p>
            </div>
            <div>
              <div className="text-3xl font-sora font-bold text-primary">10+</div>
              <p className="text-foreground/70 font-poppins">Років досвіду</p>
            </div>
            <div>
              <div className="text-3xl font-sora font-bold text-primary">99%</div>
              <p className="text-foreground/70 font-poppins">Успішних результатів</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-24 text-white"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
