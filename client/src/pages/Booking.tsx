import BookingCalendar from "@/components/BookingCalendar";

/**
 * Booking Page
 * Design: Luxury spa aesthetic with warm gradient colors
 * Purpose: Dedicated page for online appointment booking
 */

export default function Booking() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-white to-[#F3E8FF]/30">
      {/* Header Section */}
      <div className="pt-20 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-sora font-bold text-foreground mb-4">
          Запишіться на процедуру
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto px-4">
          Виберіть зручну для вас дату та час, заповніть форму, і ми надішлемо вам підтвердження
        </p>
      </div>

      {/* Booking Calendar Component */}
      <BookingCalendar />

      {/* Benefits Section */}
      <div className="mt-20 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-sora font-bold text-foreground text-center mb-12">
            Чому записуватися онлайн?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "⏱️",
                title: "Швидко",
                description: "Запишіться за 2 хвилини без телефонних дзвінків",
              },
              {
                icon: "✓",
                title: "Надійно",
                description: "Отримайте підтвердження на email та SMS",
              },
              {
                icon: "🎯",
                title: "Зручно",
                description: "Виберіть час, який підходить саме вам",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white shadow-lg border-0 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-sora font-bold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
