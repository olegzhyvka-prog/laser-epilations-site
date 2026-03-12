import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Clock, User, Phone, Mail } from "lucide-react";

/**
 * BookingCalendar Component
 * Design: Luxury spa aesthetic with warm gradient colors
 * Features: Calendar selection, time slots, client info form
 */

interface BookingData {
  date: Date | undefined;
  time: string;
  service: string;
  name: string;
  phone: string;
  email: string;
}

const AVAILABLE_TIMES = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
];

const SERVICES = [
  { id: "legs", name: "Ноги (повна обробка)", duration: "45 хв" },
  { id: "underarms", name: "Пахви", duration: "15 хв" },
  { id: "bikini", name: "Біквіні зона", duration: "20 хв" },
  { id: "face", name: "Обличчя", duration: "30 хв" },
  { id: "back", name: "Спина", duration: "30 хв" },
  { id: "full", name: "Повне тіло", duration: "90 хв" },
];

export default function BookingCalendar() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [bookingData, setBookingData] = useState<BookingData>({
    date: undefined,
    time: "",
    service: "",
    name: "",
    phone: "",
    email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    setBookingData({ ...bookingData, date: selectedDate });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setBookingData({ ...bookingData, [name]: value });
  };

  const handleSelectChange = (value: string, field: string) => {
    setBookingData({ ...bookingData, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!bookingData.date || !bookingData.time || !bookingData.service) {
      toast.error("Будь ласка, виберіть дату, час та послугу");
      return;
    }

    if (!bookingData.name || !bookingData.phone || !bookingData.email) {
      toast.error("Будь ласка, заповніть всі поля");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const selectedService = SERVICES.find((s) => s.id === bookingData.service);
      const formattedDate = bookingData.date.toLocaleDateString("uk-UA", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      toast.success(
        `Запис успішно створено! Ми зв'яжемося з вами на номер ${bookingData.phone}`
      );

      // Log booking data (in real app, would send to backend)
      console.log("Booking Data:", {
        ...bookingData,
        date: formattedDate,
        service: selectedService?.name,
      });

      // Reset form
      setBookingData({
        date: undefined,
        time: "",
        service: "",
        name: "",
        phone: "",
        email: "",
      });
      setDate(undefined);
    } catch (error) {
      toast.error("Помилка при створенні запису. Спробуйте ще раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    bookingData.date &&
    bookingData.time &&
    bookingData.service &&
    bookingData.name &&
    bookingData.phone &&
    bookingData.email;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calendar Section */}
        <div className="flex flex-col">
          <div className="mb-8">
            <h3 className="text-2xl font-sora font-bold text-foreground mb-2">
              Виберіть дату
            </h3>
            <p className="text-muted-foreground">
              Доступні дні: пн-пт з 10:00 до 20:00
            </p>
          </div>

          <Card className="p-6 rounded-2xl border-0 shadow-lg bg-white flex-1">
            <Calendar
              mode="single"
              selected={date}
              onSelect={handleDateSelect}
              disabled={(date) => {
                // Disable past dates and weekends
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return (
                  date < today ||
                  date.getDay() === 0 ||
                  date.getDay() === 6
                );
              }}
              className="w-full"
            />
          </Card>

          {/* Selected Date Info */}
          {date && (
            <Card className="mt-6 p-4 rounded-xl border-0 shadow-md bg-gradient-to-r from-[#FEE2D5] to-[#F3E8FF]">
              <p className="text-sm font-medium text-foreground">
                Обрана дата:{" "}
                <span className="font-bold">
                  {date.toLocaleDateString("uk-UA", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </p>
            </Card>
          )}
        </div>

        {/* Booking Form Section */}
        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="mb-8">
            <h3 className="text-2xl font-sora font-bold text-foreground mb-2">
              Ваші дані
            </h3>
            <p className="text-muted-foreground">
              Заповніть форму для підтвердження запису
            </p>
          </div>

          <Card className="p-6 rounded-2xl border-0 shadow-lg bg-white flex-1 flex flex-col">
            <div className="space-y-5 flex-1">
              {/* Service Selection */}
              <div>
                <Label htmlFor="service" className="text-sm font-medium mb-2 block">
                  Послуга
                </Label>
                <Select
                  value={bookingData.service}
                  onValueChange={(value) =>
                    handleSelectChange(value, "service")
                  }
                >
                  <SelectTrigger id="service" className="w-full rounded-lg">
                    <SelectValue placeholder="Виберіть послугу" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICES.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name} ({service.duration})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Time Selection */}
              <div>
                <Label htmlFor="time" className="text-sm font-medium mb-2 block">
                  Час процедури
                </Label>
                <Select
                  value={bookingData.time}
                  onValueChange={(value) => handleSelectChange(value, "time")}
                >
                  <SelectTrigger id="time" className="w-full rounded-lg">
                    <SelectValue placeholder="Виберіть час" />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABLE_TIMES.map((time) => (
                      <SelectItem key={time} value={time}>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {time}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Name Input */}
              <div>
                <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                  Ім'я та прізвище
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Ваше ім'я"
                    value={bookingData.name}
                    onChange={handleInputChange}
                    className="pl-10 rounded-lg"
                    required
                  />
                </div>
              </div>

              {/* Phone Input */}
              <div>
                <Label htmlFor="phone" className="text-sm font-medium mb-2 block">
                  Номер телефону
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+38 (0XX) XXX-XX-XX"
                    value={bookingData.phone}
                    onChange={handleInputChange}
                    className="pl-10 rounded-lg"
                    required
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={bookingData.email}
                    onChange={handleInputChange}
                    className="pl-10 rounded-lg"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className="w-full mt-6 bg-gradient-to-r from-primary to-purple-700 hover:from-purple-700 hover:to-primary text-white font-medium rounded-lg py-3 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Обробка..." : "Підтвердити запис"}
            </Button>
          </Card>

          {/* Info Note */}
          <p className="text-xs text-muted-foreground mt-4 text-center">
            Ми надішлемо вам підтвердження на вказаний email та телефон
          </p>
        </form>
      </div>
    </div>
  );
}
