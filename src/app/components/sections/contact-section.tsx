import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: "📞",
    label: "Teléfono",
    value: "+57 300-912-1453",
    href: "tel:+573009121453",
    gradient: "from-orange-500 to-amber-500"
  },
  {
    icon: "🌐",
    label: "Sitio Web",
    value: "www.huespedia.com",
    href: "https://www.huespedia.com",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: "📍",
    label: "Ubicación",
    value: "Cartagena de Indias, Colombia",
    href: null,
    gradient: "from-green-500 to-emerald-500"
  }
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/20 rounded-full -translate-y-48 translate-x-48 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>

        {/* Animated dots */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-4 mb-6">
            <div className="w-16 h-px bg-orange-400"></div>
            <span className="text-orange-400 font-medium tracking-widest text-sm uppercase">Contacto</span>
            <div className="w-16 h-px bg-orange-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-light mb-6 tracking-wide">Contáctanos</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Descubre tu oportunidad de inversión en el paraíso caribeño de Cartagena de Indias
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-orange-100">Información de Contacto</h3>

                <div className="space-y-6">
                  {contactInfo.map((contact, index) => {
                    const content = (
                      <div className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300">
                        <div className={`w-12 h-12 bg-gradient-to-br ${contact.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <span className="text-white text-xl">{contact.icon}</span>
                        </div>
                        <div>
                          <p className="text-gray-300 text-sm">{contact.label}</p>
                          <p className={`font-semibold group-hover:text-orange-300 transition-colors ${contact.href ? 'text-orange-400' : 'text-white'}`}>
                            {contact.value}
                          </p>
                        </div>
                      </div>
                    );

                    return contact.href ? (
                      <a key={index} href={contact.href}>
                        {content}
                      </a>
                    ) : (
                      <div key={index}>
                        {content}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="text-center lg:text-left">
              <Button className="group relative px-8 py-4 text-lg font-medium tracking-wide transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-orange-500/25 hover:shadow-2xl">
                Solicitar Información
              </Button>
            </div>
          </div>

          {/* Aima Branding */}
          <div className="text-center lg:text-right">
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 relative overflow-hidden">
              <CardContent className="p-12">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-amber-500/10"></div>

                <div className="relative">
                  {/* Decorative Line */}
                  <div className="w-24 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent mx-auto mb-8"></div>

                  <h1 className="text-6xl md:text-7xl font-extralight mb-6 tracking-[0.2em] text-orange-100">
                    Aima
                  </h1>

                  <div className="flex items-center justify-center space-x-4 mb-6">
                    <div className="w-12 h-px bg-orange-400/60"></div>
                    <p className="text-xl md:text-2xl font-light tracking-[0.3em] text-orange-200">
                      LUXURY LOFTS
                    </p>
                    <div className="w-12 h-px bg-orange-400/60"></div>
                  </div>

                  <p className="text-lg mb-8 font-light text-gray-300 tracking-wider">
                    Cartagena de Indias
                  </p>

                  {/* Huespedia Branding */}
                  <div className="inline-flex items-center space-x-3 px-6 py-3 border border-white/20 rounded-full backdrop-blur-sm bg-white/5">
                    <span className="text-sm font-light text-gray-400">by</span>
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span className="text-lg font-semibold tracking-widest text-orange-200">HUESPEDIA</span>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-orange-400/60 rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-amber-400/40 rounded-full"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}