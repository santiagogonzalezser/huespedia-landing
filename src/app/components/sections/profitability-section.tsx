import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const investments = [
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
    view: "Vista Melia",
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
];

const chartImages = [
  "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0033.jpg",
  "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0034.jpg",
  "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0035.jpg",
  "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0033.jpg" // Reusing first image for 4th card
];

export default function ProfitabilitySection() {
  return (
    <section id="profitability" className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-400 rounded-full -translate-y-48 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-400 rounded-full translate-y-48 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-4 mb-6">
            <div className="w-16 h-px bg-green-400"></div>
            <span className="text-green-600 font-medium tracking-widest text-sm uppercase">Rentabilidad</span>
            <div className="w-16 h-px bg-green-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-gray-800 mb-6 tracking-wide">La Rentabilidad</h2>
          <div className="max-w-2xl mx-auto">
            <p className="text-gray-600 text-lg mb-2">Proyección de Rentabilidad a 5 años según modelo</p>
            <p className="text-sm text-gray-500">* Valores estimados basado en estadísticas del mercado</p>
          </div>
        </div>

        {/* Investment Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {investments.map((investment, index) => (
            <div key={index} className="group">
              <Card className="bg-white/95 backdrop-blur-sm border-gray-100 group-hover:shadow-3xl group-hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                {/* Chart Image Header */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={chartImages[index]}
                    alt={`Rentabilidad ${investment.view}`}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    quality={90}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                  {/* Floating Icon */}
                  <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${investment.gradient} rounded-xl flex items-center justify-center text-white text-xl shadow-lg`}>
                    {investment.icon}
                  </div>

                  {/* Year Badge */}
                  <div className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm rounded-xl px-3 py-2 text-white shadow-lg">
                    <div className="text-sm font-bold">Año 5</div>
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-8">
                  <h3 className="font-bold text-gray-800 text-xl mb-6 group-hover:text-orange-600 transition-colors">
                    {investment.view}
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-bold text-green-600 mb-1">{investment.nightly}</div>
                      <p className="text-sm text-gray-600 font-medium">Precio promedio por noche COP</p>
                    </div>

                    <div className="border-t border-gray-100 pt-4">
                      <div className="text-2xl font-bold text-gray-800 mb-1">{investment.annual}</div>
                      <p className="text-sm text-gray-600 font-medium">Ingreso anual estimado COP</p>
                    </div>
                  </div>

                  <div className="w-full h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent my-4 group-hover:via-orange-500 transition-colors duration-300"></div>

                  <div className="text-center">
                    <span className="text-sm text-gray-600 font-medium">ROI ~15.2% | Ocupación ~63%</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Occupancy Highlight */}
        <div className="text-center">
          <div className="inline-block relative">
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-12 py-8 rounded-3xl shadow-2xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12"></div>
              </div>

              <div className="relative">
                <div className="text-5xl font-light mb-3">63.37%</div>
                <div className="text-lg font-medium tracking-wide">Ocupación Estimada Promedio</div>
                <div className="text-sm opacity-90 mt-2">*En comparación del promedio de la industria del 64%</div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-400 rounded-full animate-pulse delay-500"></div>
          </div>
        </div>

        {/* ROI Highlight */}
        <div className="mt-16 text-center">
          <Card className="bg-white/70 backdrop-blur-sm border-gray-200/50 shadow-xl max-w-3xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Proyección de Inversión</h3>
              <p className="text-gray-600 leading-relaxed">
                Con un <span className="font-semibold text-green-600">retorno anual estimado entre $82M - $89M COP</span>, Aima representa una oportunidad
                de inversión excepcional en el mercado de lujo de Cartagena. Nuestro modelo probado con <span className="font-semibold text-orange-600">74% de ocupación promedio</span>
                garantiza rendimientos superiores al mercado tradicional.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}