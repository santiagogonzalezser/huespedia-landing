"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  content: React.ReactNode;
}

const slides: SlideData[] = [
  {
    id: "team",
    title: "El Equipo",
    subtitle: "Huespedia Partnership",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0006.jpg",
    content: (
      <div className="space-y-6">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-widest">HUESPEDIA</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Huespedia es un <span className="font-semibold text-white">operador hotelero y de alquileres vacacionales líder</span> en Colombia y México fundado en el
              2018. Dedicado a brindar experiencias excepcionales a huéspedes y mayores retornos a propietarios.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "+75,000", label: "Huéspedes atendidos", icon: "👥" },
                { number: "74%", label: "Ocupación promedio", icon: "📈" },
                { number: "+1,500", label: "Unidades en pipeline", icon: "🏢" },
                { number: "4.8/5.0", label: "Calificaciones promedio", icon: "⭐" }
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-white/5 p-3 rounded-xl mb-2">
                    <div className="text-lg mb-1">{stat.icon}</div>
                    <div className="text-2xl font-bold text-orange-400 mb-1">{stat.number}</div>
                    <div className="text-xs text-gray-400 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  },
  {
    id: "venues",
    title: "Los Espacios",
    subtitle: "Hotel-Grade Amenities",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0015.jpg",
    content: (
      <div className="space-y-6">
        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          Amenidades de lujo diseñadas para maximizar el confort y la experiencia de huéspedes.
        </p>
        <div className="grid gap-4">
          {[
            {
              title: "Lobby Tipo Hotel",
              features: ["Front Desk Bilingüe 24/7", "Servicio Transfer Personalizado", "Welcome Drink y Oshiboris", "Espacio para almacenar equipaje"]
            },
            {
              title: "Servicios Premium",
              features: ["Servicio de botones y bienvenida", "Transfer al aeropuerto", "Welcome Drink y Oshiboris", "Equipaje personalizado"]
            },
            {
              title: "Desayuno Opcional",
              features: ["Buffet semi-americano", "Servicio a la mesa con café", "Opciones vegetarianas", "Ambiente al aire libre"]
            }
          ].map((amenity, index) => (
            <Card key={index} className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardContent className="p-4">
                <h4 className="text-white font-semibold mb-3">{amenity.title}</h4>
                <div className="space-y-2">
                  {amenity.features.map((feature, idx) => (
                    <p key={idx} className="flex items-center space-x-2 text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                      <span>{feature}</span>
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  },
  {
    id: "lofts",
    title: "Los Lofts",
    subtitle: "Pastelle Collection",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0029.jpg",
    content: (
      <div className="space-y-6">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-white mb-4">Amueblamiento</h3>
          <p className="text-gray-300 leading-relaxed">
            Somos especialistas en crear espacios para vivir y rentar. Nos enfocamos en un amueblamiento
            tipo hotel, pensados para la experiencia del huésped y la tranquilidad del propietario.
          </p>
        </div>

        <div className="space-y-3">
          {[
            "Mobiliario de alta resistencia",
            "Lencería de calidad hotelera",
            "Decoración profesional y acogedora",
            "Cocina equipada completa",
            "Electrodomésticos modernos"
          ].map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              <span className="text-gray-300">{feature}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <div className="text-3xl font-bold text-white mb-2">PASTELLE</div>
          <p className="text-orange-400 text-sm mb-4">HUESPEDIA CERTIFIED</p>

          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-4">
                <h4 className="text-white font-bold mb-2">Pastelle Moderno</h4>
                <p className="text-gray-400 text-sm mb-3">Diseño joven, fresco y funcional</p>
                <div className="text-xl font-bold text-orange-400">$37,000,000</div>
                <div className="text-gray-500 text-xs">COP</div>
              </CardContent>
            </Card>
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-4">
                <h4 className="text-white font-bold mb-2">Pastelle Elegante</h4>
                <p className="text-gray-400 text-sm mb-3">Estilo señorial y sofisticado</p>
                <div className="text-xl font-bold text-orange-400">$44,000,000</div>
                <div className="text-gray-500 text-xs">COP</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "profitability",
    title: "La Rentabilidad",
    subtitle: "5-Year Projections",
    image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0033.jpg",
    content: (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <p className="text-gray-300 text-lg mb-2">Proyección de Rentabilidad a 5 años según modelo</p>
          <p className="text-sm text-gray-500">* Valores estimados basado en estadísticas del mercado</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            {
              view: "Vista al Mar",
              nightly: "$720,000",
              annual: "$89,206,751",
              icon: "🌊",
              gradient: "from-blue-500 to-cyan-500"
            },
            {
              view: "Vista al Jardín",
              nightly: "$640,000",
              annual: "$82,391,222",
              icon: "🌿",
              gradient: "from-green-500 to-emerald-500"
            },
            {
              view: "Vista Ciudad",
              nightly: "$680,000",
              annual: "$83,808,487",
              icon: "🏨",
              gradient: "from-orange-500 to-amber-500"
            },
            {
              view: "Vista Estelar",
              nightly: "$720,000",
              annual: "$89,206,751",
              icon: "⭐",
              gradient: "from-purple-500 to-pink-500"
            }
          ].map((investment, index) => (
            <Card key={index} className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardContent className="p-4">
                <div className={`w-8 h-8 bg-gradient-to-br ${investment.gradient} rounded-lg flex items-center justify-center text-white text-sm mb-3`}>
                  {investment.icon}
                </div>
                <h4 className="font-bold text-white text-sm mb-3">{investment.view}</h4>
                <div className="space-y-2">
                  <div>
                    <div className="text-lg font-bold text-green-400">{investment.nightly}</div>
                    <p className="text-xs text-gray-500">Precio promedio por noche COP</p>
                  </div>
                  <div className="border-t border-white/10 pt-2">
                    <div className="text-sm font-bold text-white">{investment.annual}</div>
                    <p className="text-xs text-gray-500">Ingreso anual estimado COP</p>
                  </div>
                  <div className="text-center">
                    <span className="text-xs text-gray-400">ROI ~15.2% | Ocupación ~63%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-6">
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-4 rounded-2xl">
            <div className="text-3xl font-light mb-2">63.37%</div>
            <div className="text-sm font-medium">Ocupación Estimada Promedio</div>
          </div>
        </div>
      </div>
    )
  }
];

interface SlidesCarouselProps {
  currentSlide: number;
  onSlideChange: (index: number) => void;
}

export default function SlidesCarousel({ currentSlide, onSlideChange }: SlidesCarouselProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Slide Display */}
      <div className="flex-1 grid lg:grid-cols-2 gap-8 h-full">
        {/* Image */}
        <div className="relative aspect-[4/3] lg:aspect-auto">
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            fill
            className="object-cover"
            quality={95}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="flex flex-col space-y-6 p-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-3">
              {slides[currentSlide].title}
            </h2>
            <p className="text-lg text-orange-400 font-medium mb-6">
              {slides[currentSlide].subtitle}
            </p>
          </div>

          <div className="flex-1">
            {slides[currentSlide].content}
          </div>

          {/* Progress Indicators */}
          <div className="flex space-x-2 pt-6">
            {slides.map((_, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                onClick={() => onSlideChange(index)}
                className={`w-3 h-3 rounded-full p-0 ${
                  currentSlide === index
                    ? "bg-orange-500"
                    : "bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export { slides };