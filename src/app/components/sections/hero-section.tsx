import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { number: "+75,000", label: "Huéspedes atendidos", icon: "👥" },
  { number: "74%", label: "Ocupación promedio", icon: "📈" },
  { number: "+1,500", label: "Unidades en pipeline", icon: "🏢" },
  { number: "4.8/5.0", label: "Calificaciones promedio", icon: "⭐" }
];

const teamMembers = [
  {
    name: "Rafael Sompolas",
    position: "VP Business Development",
    description: "Socio y cofundador de Huespedia. Ex presidente de Level Developers. Experiencia liderando proyectos de hostelería y alquileres vacacionales.",
    initials: "RS"
  },
  {
    name: "David Espinosa",
    position: "VP Marketing & Strategy",
    description: "Socio y cofundador de Huespedia. Exdirector de consultoría estratégica de Booz & Co en NYC. Experiencia asesorando empresas Fortune 100.",
    initials: "DE"
  },
  {
    name: "Louis Daniel",
    position: "VP Operations",
    description: "Experiencia como Director, VP y Presidente de cadenas de hotelería en EEUU, Canadá, Asia, Brasil, México y Colombia.",
    initials: "LD"
  },
  {
    name: "Romulo Ramos",
    position: "CFO",
    description: "Experiencia internacional asesorando y actuando como jefe de finanzas para principales marcas hoteleras incluidas Decameron, Hilton y Accor.",
    initials: "RR"
  }
];

export default function HeroSection() {
  return (
    <section id="concept" className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-orange-400 rounded-full translate-x-36 blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-blue-400 rounded-full -translate-x-36 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-4 mb-6">
            <div className="w-16 h-px bg-orange-400"></div>
            <span className="text-orange-500 font-medium tracking-widest text-sm uppercase">Equipo</span>
            <div className="w-16 h-px bg-orange-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-gray-800 mb-4 tracking-wide">El Equipo</h2>
        </div>

        {/* Huespedia Stats */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-8">
            {/* Huespedia Branding */}
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-3xl font-bold text-gray-800 tracking-widest">HUESPEDIA</span>
            </div>

            <Card className="bg-white/70 backdrop-blur-sm border-gray-200/50 shadow-xl">
              <CardContent className="p-8">
                <p className="text-gray-600 leading-relaxed text-lg mb-8">
                  Huespedia es un <span className="font-semibold text-gray-800">operador hotelero y de alquileres vacacionales líder</span> en Colombia y México fundado en el
                  2018. Dedicado a brindar experiencias excepcionales a huéspedes y mayores retornos a propietarios
                  gracias a un equipo altamente experimentado, tecnología de punta y soluciones de servicio superior.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                      <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-4 rounded-xl mb-3 group-hover:shadow-lg transition-shadow duration-300">
                        <div className="text-2xl mb-2">{stat.icon}</div>
                        <div className="text-3xl font-bold text-orange-600 mb-1">{stat.number}</div>
                        <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Partners Section with Background Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative group">
              {/* Background Image */}
              <Image
                src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0006.jpg"
                alt="Huespedia Team and Statistics"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                quality={85}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex items-end justify-center p-8">
                <div className="text-center space-y-4 text-white">
                  <Card className="bg-white/90 backdrop-blur-sm border-0">
                    <CardContent className="p-4 text-gray-800">
                      <div className="text-2xl font-bold text-orange-600 mb-1">+450</div>
                      <div className="text-sm font-medium">Llaves en Operación</div>
                    </CardContent>
                  </Card>
                  <p className="text-white/90 font-medium text-sm">Colombia y México</p>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Achievement Badge */}
            <Card className="absolute -bottom-6 -left-6 shadow-xl border-gray-100">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">2018</div>
                <div className="text-xs text-gray-500 font-medium tracking-wide">FUNDADO</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Executive Team */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-light text-gray-800 mb-4">Equipo Ejecutivo</h3>
          <div className="w-24 h-px bg-orange-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="group text-center">
              <Card className="shadow-lg border-gray-100 group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
                <CardContent className="p-6">
                  {/* Avatar */}
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-xl">{member.initials}</span>
                  </div>

                  {/* Info */}
                  <h4 className="font-bold text-gray-800 text-lg mb-2 group-hover:text-orange-600 transition-colors">{member.name}</h4>
                  <p className="text-orange-500 font-medium text-sm mb-4 tracking-wide">{member.position}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>

                  {/* Decorative element */}
                  <div className="w-8 h-px bg-orange-400 mx-auto mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}