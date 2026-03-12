import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * Contact Section Component
 * Design: Luxury Gradient Theme
 * - Contact form with validation
 * - Contact information
 * - Hours of operation
 */

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      toast.error("Будь ласка, заповніть всі обов'язкові поля");
      return;
    }
    toast.success("Дякуємо! Ми скоро з вами зв'яжемося");
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Телефон",
      value: "+38 (050) 123-45-67",
      href: "tel:+380501234567",
    },
    {
      icon: Mail,
      label: "Email",
      value: "info@laserglow.ua",
      href: "mailto:info@laserglow.ua",
    },
    {
      icon: MapPin,
      label: "Адреса",
      value: "вул. Шевченка, 45, Київ",
      href: "#",
    },
    {
      icon: Clock,
      label: "Час роботи",
      value: "Пн-Пт: 10:00-20:00",
      href: "#",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-white to-[#FEFAF5]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-secondary rounded-full">
            <span className="text-primary font-poppins font-semibold text-sm">Контакти</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-sora font-bold text-foreground mb-6">
            Запишіться на консультацію
          </h2>

          <p className="text-lg text-foreground/70 font-poppins max-w-2xl mx-auto">
            Заповніть форму або зв'яжіться з нами напряму. Ми відповімо в найкоротший час.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-foreground font-poppins font-semibold mb-2">
                  Ім'я *
                </label>
                <Input
                  type="text"
                  placeholder="Ваше ім'я"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="rounded-xl border-border bg-white"
                />
              </div>

              <div>
                <label className="block text-foreground font-poppins font-semibold mb-2">
                  Телефон *
                </label>
                <Input
                  type="tel"
                  placeholder="+38 (0XX) XXX-XX-XX"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="rounded-xl border-border bg-white"
                />
              </div>

              <div>
                <label className="block text-foreground font-poppins font-semibold mb-2">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="rounded-xl border-border bg-white"
                />
              </div>

              <div>
                <label className="block text-foreground font-poppins font-semibold mb-2">
                  Повідомлення
                </label>
                <textarea
                  placeholder="Ваше повідомлення..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-white p-3 font-poppins text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#6B21A8] to-[#8B5CF6] text-white hover:shadow-lg transition-all duration-300 rounded-xl py-6 text-base font-semibold"
              >
                Записатися
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FEE2D5] to-[#F3E8FF] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-sora font-bold text-foreground mb-1">
                      {info.label}
                    </h4>
                    <p className="text-foreground/70 font-poppins">{info.value}</p>
                  </div>
                </a>
              );
            })}

            {/* Additional Info */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#FEE2D5] to-[#F3E8FF] border border-border">
              <h4 className="font-sora font-bold text-foreground mb-3">
                Перший візит
              </h4>
              <p className="text-foreground/80 font-poppins text-sm leading-relaxed">
                Перша консультація абсолютно безплатна. Ми оцінимо стан вашої шкіри та волосся, розповімо про можливості лазерної епіляції та розробимо індивідуальний план лікування.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
