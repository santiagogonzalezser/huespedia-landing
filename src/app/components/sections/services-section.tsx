import { Card, CardContent } from "@/components/ui/card";

const offSiteServices = [
  {
    title: "Estrategias de Marketing Online y Offline",
    description: "Presencia en más de 40 Canales Digitales y más alianzas con tour operadores en LATAM, EEUU y Europa"
  },
  {
    title: "Revenue Management y Optimización de Precios",
    description: "Robusto equipo que se encarga de obtener la mayor cantidad de ingresos posible a través de la optimización de precios."
  },
  {
    title: "Central de Reservas y Calendario de Bloqueos en Línea",
    description: "Nuestras centrales de Reservas en Colombia y México se encargan de procesar los pagos de huéspedes."
  }
];

const onSiteServices = [
  {
    title: "Equipo de bienvenida, lavandería y limpieza",
    description: "Tendremos un equipo profesional de nivel hotelero para atender las necesidades de huéspedes y propietarios."
  },
  {
    title: "Experiencias Gastronómicas",
    description: "Crearemos experiencias gastronómicas dentro de Aima para ofrecer un servicio único en el mercado."
  },
  {
    title: "Elite Concierge",
    description: "Alquiler de botes y yates, reservas en restaurantes, tours históricos, traslados privados y muchos más servicios."
  }
];

const jetsettersTiers = [
  { name: "Zaphire", active: false, color: "border-gray-600" },
  { name: "Emerald", active: true, color: "border-green-500 bg-green-500" },
  { name: "Diamond", active: false, color: "border-gray-600" }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">Los Servicios</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Off-Site Services */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Off-Site</h3>
            <div className="space-y-6">
              {offSiteServices.map((service, index) => (
                <Card key={index} className="shadow-sm">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-gray-800 mb-2">{service.title}</h4>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* On-Site Services */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">On-Site</h3>
            <div className="space-y-6">
              {onSiteServices.map((service, index) => (
                <Card key={index} className="shadow-sm">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-gray-800 mb-2">{service.title}</h4>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Jetsetters Club */}
        <Card className="mt-16 bg-black border-black">
          <CardContent className="p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Jetsetters Club</h3>
            <p className="mb-6">A través de nuestro programa de fidelización contamos con una red de huéspedes leales que se hospedan con nosotros una y otra vez.</p>
            <div className="flex justify-center space-x-8">
              {jetsettersTiers.map((tier, index) => (
                <span
                  key={index}
                  className={`px-4 py-2 border rounded-full ${tier.color}`}
                >
                  {tier.name}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}