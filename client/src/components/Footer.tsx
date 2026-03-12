import { Facebook, Instagram, Linkedin } from "lucide-react";

/**
 * Footer Component
 * Design: Luxury Gradient Theme
 * - Social links
 * - Quick links
 * - Copyright info
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#FEFAF5] to-[#F3E8FF] border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FEE2D5] to-[#F3E8FF] flex items-center justify-center">
                <span className="text-lg font-sora font-bold text-primary">✨</span>
              </div>
              <span className="text-lg font-sora font-bold text-foreground">LaserGlow</span>
            </div>
            <p className="text-foreground/70 font-poppins text-sm">
              Сучасна лазерна епіляція для вашої красоти
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sora font-bold text-foreground mb-4">Навігація</h4>
            <ul className="space-y-2">
              {["Про нас", "Послуги", "Процес", "Контакти"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-foreground/70 hover:text-primary transition-colors font-poppins text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sora font-bold text-foreground mb-4">Послуги</h4>
            <ul className="space-y-2">
              {["Лазерна епіляція", "Консультація", "Догляд", "Процедури"].map(
                (service) => (
                  <li key={service}>
                    <a
                      href="#"
                      className="text-foreground/70 hover:text-primary transition-colors font-poppins text-sm"
                    >
                      {service}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-sora font-bold text-foreground mb-4">Слідкуйте</h4>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FEE2D5] to-[#F3E8FF] flex items-center justify-center text-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  title={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-foreground/60 font-poppins text-sm">
              © {currentYear} LaserGlow. Усі права захищені.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-foreground/60 hover:text-primary transition-colors font-poppins text-sm"
              >
                Політика конфіденційності
              </a>
              <a
                href="#"
                className="text-foreground/60 hover:text-primary transition-colors font-poppins text-sm"
              >
                Умови використання
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
