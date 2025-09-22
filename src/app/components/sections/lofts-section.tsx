import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const furnishingFeatures = [
  "Mobiliario de alta resistencia",
  "Lencería de calidad hotelera",
  "Decoración profesional y acogedora",
  "Cocina equipada completa",
  "Electrodomésticos modernos"
];

const pastelleOptions = [
  {
    id: "modern",
    title: "Pastelle Moderno",
    description: "Diseño joven, fresco y funcional, ideal para espacios modernos que buscan un ambiente relajado y contemporáneo.",
    price: "$37,000,000",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0030.jpg",
    alt: "Pastelle Option 1 - Modern Design",
    badge: "Opción 1"
  },
  {
    id: "elegant",
    title: "Pastelle Elegante",
    description: "Una propuesta con un estilo más señorial, orientada a brindar una experiencia más cómoda y sofisticada.",
    price: "$44,000,000",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0031.jpg",
    alt: "Pastelle Option 2 - Sophisticated Design",
    badge: "Opción 2"
  }
];

export default function LoftsSection() {
  return (
    <section id="lofts" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">Los Lofts</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Amueblamiento</h3>
            <p className="text-gray-600 mb-8">
              Somos especialistas en crear espacios para vivir y rentar. Nos enfocamos en un amueblamiento
              tipo hotel, pensados para la experiencia del huésped y la tranquilidad del propietario.
            </p>

            <div className="space-y-4">
              {furnishingFeatures.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative group">
              <Image
                src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0029.jpg"
                alt="Pastelle Loft Interior - Living Area"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                quality={90}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

              {/* Floating Brand Badge */}
              <Card className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="px-6 py-3">
                  <div className="text-gray-800 font-bold text-lg tracking-wide">PASTELLE</div>
                  <div className="text-gray-600 text-xs font-medium">HUESPEDIA CERTIFIED</div>
                </CardContent>
              </Card>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Floating Stats */}
            <Card className="absolute -bottom-6 -right-6 shadow-xl border-gray-100">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">100%</div>
                <div className="text-xs text-gray-500 font-medium tracking-wide">EQUIPADO</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Pastelle Options */}
        <div className="text-center mb-8">
          <div className="text-4xl font-bold text-gray-800 mb-4">PASTELLE</div>
          <p className="text-gray-600 mb-8">HUESPEDIA CERTIFIED</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {pastelleOptions.map((option) => (
            <div key={option.id} className="group">
              <Card className="bg-white/90 backdrop-blur-sm border-gray-100 group-hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                    <Image
                      src={option.image}
                      alt={option.alt}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      quality={85}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="text-gray-800 font-semibold text-sm">{option.badge}</span>
                    </div>
                  </div>

                  <h4 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">
                    {option.title}
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {option.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-orange-600">{option.price}</div>
                    <div className="text-gray-500 text-sm font-medium">COP</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="inline-flex items-center space-x-4 bg-white/80 backdrop-blur-sm border-gray-100 shadow-xl">
            <CardContent className="px-8 py-4 flex items-center space-x-4">
              <div className="text-orange-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">Incluye mobiliario, lencería, electrodomésticos y decoración completa</span>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}