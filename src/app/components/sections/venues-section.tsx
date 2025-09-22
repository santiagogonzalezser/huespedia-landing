import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const mainAmenities = [
  {
    id: "lobby",
    title: "Lobby Tipo Hotel",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0015.jpg",
    alt: "Lobby Tipo Hotel 24/7",
    badge: "24/7",
    features: [
      "Front Desk Bilingüe 24/7",
      "Servicio Transfer Personalizado",
      "Welcome Drink y Oshiboris",
      "Espacio para almacenar equipaje"
    ]
  },
  {
    id: "services",
    title: "Servicios Premium",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0016.jpg",
    alt: "Servicios del Hotel",
    badge: "Premium",
    features: [
      "Servicio de botones y bienvenida",
      "Transfer al aeropuerto",
      "Welcome Drink y Oshiboris",
      "Equipaje personalizado"
    ]
  },
  {
    id: "breakfast",
    title: "Desayuno Opcional",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0017.jpg",
    alt: "Desayuno Opcional",
    badge: "7:00 - 10:30",
    features: [
      "Buffet semi-americano",
      "Servicio a la mesa con café",
      "Opciones vegetarianas",
      "Ambiente al aire libre"
    ]
  }
];

const additionalAmenities = [
  {
    id: "coworking",
    title: "Coworking Spot",
    description: "Estación de bebidas calientes, servicio de impresiones y WiFi de alta velocidad"
  },
  {
    id: "gym",
    title: "Gimnasio Personalizado",
    description: "Clases de Rumba, Yoga, Pilates y entrenamientos personalizados"
  },
  {
    id: "events",
    title: "Salón de Eventos",
    description: "Capacidad para 250 personas, ideal para conferencias y celebraciones"
  }
];

export default function VenuesSection() {
  return (
    <section id="venues" className="py-24 bg-gradient-to-br from-white via-gray-50 to-orange-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-orange-400 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-4 mb-6">
            <div className="w-16 h-px bg-orange-400"></div>
            <span className="text-orange-500 font-medium tracking-widest text-sm uppercase">Amenidades</span>
            <div className="w-16 h-px bg-orange-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-gray-800 mb-6 tracking-wide">Los Espacios</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Amenidades de lujo diseñadas para maximizar el confort y la experiencia de huéspedes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Main Amenities with Images */}
          {mainAmenities.map((amenity) => (
            <div key={amenity.id} className="group">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl mb-6">
                <Image
                  src={amenity.image}
                  alt={amenity.alt}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  quality={85}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                  <span className="text-gray-800 font-semibold text-sm">{amenity.badge}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">
                  {amenity.title}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  {amenity.features.map((feature, index) => (
                    <p key={index} className="flex items-center justify-center space-x-2">
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                      <span>{feature}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Additional Amenities with Placeholder */}
          {additionalAmenities.map((amenity) => (
            <div key={amenity.id} className="text-center">
              <Card className="mb-4 h-48 flex items-center justify-center bg-gray-200 border-gray-300">
                <CardContent className="p-6">
                  <span className="text-gray-400 font-medium">{amenity.title}</span>
                </CardContent>
              </Card>
              <h3 className="font-bold text-gray-800 mb-2">{amenity.title}</h3>
              <p className="text-sm text-gray-600">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}