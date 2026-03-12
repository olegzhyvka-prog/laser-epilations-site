import { Card } from "@/components/ui/card";

/**
 * Gallery Section Component
 * Design: Luxury Gradient Theme
 * - Image gallery showcasing clinic and results
 * - Asymmetric grid layout
 * - Hover effects
 */

const galleryItems = [
  {
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663067193903/izLunCVDGxq6QoiTfoPMg7/treatment-process-ktRuNfzcj52eb2AJJondEc.webp",
    title: "Професійна процедура",
    category: "Лікування",
  },
  {
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663067193903/izLunCVDGxq6QoiTfoPMg7/clinic-interior-j2fkvCfnR3CRwYUmhQGNUM.webp",
    title: "Сучасна клініка",
    category: "Інтер'єр",
  },
  {
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663067193903/izLunCVDGxq6QoiTfoPMg7/hero-laser-epilations-hBqcUaPZGcNVNY7adVHz9f.webp",
    title: "Комфортна атмосфера",
    category: "Простір",
  },
];

export default function GallerySection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-[#FEFAF5] to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-secondary rounded-full">
            <span className="text-primary font-poppins font-semibold text-sm">Галерея</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-sora font-bold text-foreground mb-6">
            Наша клініка та результати
          </h2>

          <p className="text-lg text-foreground/70 font-poppins max-w-2xl mx-auto">
            Переконайтесь у якості нашого обслуговування та сучасному обладнанні
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer h-80"
            >
              <div className="relative w-full h-full overflow-hidden">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#6B21A8]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-xl font-sora font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/80 font-poppins text-sm">{item.category}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
