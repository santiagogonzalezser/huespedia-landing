"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded"></div>
            <span className="text-xl font-bold text-gray-800">HUESPEDIA</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#concept" className="text-gray-600 hover:text-orange-500 transition-colors">Concepto</a>
            <a href="#services" className="text-gray-600 hover:text-orange-500 transition-colors">Servicios</a>
            <a href="#venues" className="text-gray-600 hover:text-orange-500 transition-colors">Espacios</a>
            <a href="#lofts" className="text-gray-600 hover:text-orange-500 transition-colors">Lofts</a>
            <a href="#profitability" className="text-gray-600 hover:text-orange-500 transition-colors">Rentabilidad</a>
            <a href="#contact" className="text-gray-600 hover:text-orange-500 transition-colors">Contacto</a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600 hover:text-orange-500"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <nav className="container mx-auto px-4 py-4 space-y-2">
              <a href="#concept" className="block py-2 text-gray-600 hover:text-orange-500 transition-colors"
                 onClick={() => setMobileMenuOpen(false)}>Concepto</a>
              <a href="#services" className="block py-2 text-gray-600 hover:text-orange-500 transition-colors"
                 onClick={() => setMobileMenuOpen(false)}>Servicios</a>
              <a href="#venues" className="block py-2 text-gray-600 hover:text-orange-500 transition-colors"
                 onClick={() => setMobileMenuOpen(false)}>Espacios</a>
              <a href="#lofts" className="block py-2 text-gray-600 hover:text-orange-500 transition-colors"
                 onClick={() => setMobileMenuOpen(false)}>Lofts</a>
              <a href="#profitability" className="block py-2 text-gray-600 hover:text-orange-500 transition-colors"
                 onClick={() => setMobileMenuOpen(false)}>Rentabilidad</a>
              <a href="#contact" className="block py-2 text-gray-600 hover:text-orange-500 transition-colors"
                 onClick={() => setMobileMenuOpen(false)}>Contacto</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0001.jpg"
            alt="Cartagena de Indias - Historic Fortress"
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-slate-800/70 to-blue-900/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-orange-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/5 w-24 h-24 bg-cyan-400/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/6 w-16 h-16 bg-amber-400/10 rounded-full blur-xl animate-pulse delay-500"></div>

        {/* Content */}
        <div className="relative z-20 text-center text-white max-w-5xl mx-auto px-4">
          {/* Decorative Line */}
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent mx-auto mb-8 opacity-80"></div>

          <h1 className="text-7xl md:text-9xl font-extralight mb-6 tracking-[0.2em] text-shadow-lg">
            Aima
          </h1>

          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="w-12 h-px bg-orange-400/60"></div>
            <p className="text-xl md:text-3xl font-light tracking-[0.3em] text-orange-100">
              LUXURY LOFTS
            </p>
            <div className="w-12 h-px bg-orange-400/60"></div>
          </div>

          <p className="text-lg md:text-xl mb-12 font-light text-gray-200 tracking-wider">
            Cartagena de Indias
          </p>

          {/* Huespedia Branding */}
          <div className="inline-flex items-center space-x-3 mb-16 px-6 py-3 border border-white/20 rounded-full backdrop-blur-sm bg-white/5">
            <span className="text-sm font-light text-gray-300">by</span>
            <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
            <span className="text-lg font-semibold tracking-widest text-orange-100">HUESPEDIA</span>
          </div>

          {/* CTA Button */}
          <div className="space-y-4">
            <button className="group relative inline-flex items-center justify-center px-12 py-4 text-lg font-medium tracking-wide text-white transition-all duration-300 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full shadow-lg group-hover:shadow-orange-500/25 group-hover:shadow-2xl transition-shadow duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative">Descubre Aima</span>
            </button>

            <p className="text-sm text-gray-400 font-light">
              Tu oportunidad de inversión en el Caribe
            </p>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center space-y-2 animate-bounce">
              <span className="text-xs text-gray-400 font-light tracking-widest">SCROLL</span>
              <div className="w-px h-8 bg-gradient-to-b from-orange-400 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Section */}
      <section id="concept" className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400 rounded-full -translate-y-48 translate-x-48 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl relative">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-4 mb-6">
              <div className="w-16 h-px bg-orange-400"></div>
              <span className="text-orange-500 font-medium tracking-widest text-sm uppercase">Concepto</span>
              <div className="w-16 h-px bg-orange-400"></div>
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-gray-800 mb-4 tracking-wide">El Concepto</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              {/* Aima Definition */}
              <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 shadow-xl">
                <div className="text-center mb-8">
                  <h3 className="text-4xl font-light text-gray-800 mb-2 tracking-wide">Aima</h3>
                  <p className="text-sm text-gray-500 italic mb-6 tracking-wider">Sustantivo Femenino</p>
                  <div className="w-12 h-px bg-orange-400 mx-auto mb-6"></div>
                </div>

                <div className="space-y-4 text-center">
                  <div className="flex items-center justify-center space-x-3">
                    <span className="w-8 h-8 bg-gradient-to-r from-orange-400 to-amber-400 text-white rounded-full flex items-center justify-center text-sm font-medium">1</span>
                    <p className="text-gray-700 font-medium">Homenaje a nuestras raíces caribeñas</p>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <span className="w-8 h-8 bg-gradient-to-r from-orange-400 to-amber-400 text-white rounded-full flex items-center justify-center text-sm font-medium">2</span>
                    <p className="text-gray-700 font-medium">Prosperidad</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed text-lg">
                  Nace de un equipo de promotores con más de <span className="font-semibold text-orange-600">30 años de experiencia</span> en el desarrollo de proyectos
                  inmobiliarios exitosos que en alianza con Huespedia se transforma para convertirse en un <span className="font-semibold text-gray-800">proyecto
                  único y exclusivo</span> en el mercado inmobiliario de rentas cortas.
                </p>

                {/* Feature Cards */}
                <div className="grid gap-4">
                  {[
                    {
                      icon: "🏨",
                      title: "Servicios Hoteleros",
                      description: "Servicios tipo hoteleros para posicionar Aima como una nueva forma de alojamiento."
                    },
                    {
                      icon: "✨",
                      title: "Experiencia Única",
                      description: "Zonas comunes con carácter que permiten una experiencia inigualable para huéspedes y propietarios."
                    },
                    {
                      icon: "🛏️",
                      title: "Amoblamiento de Lujo",
                      description: "Equipamiento de lujo hotelero para maximizar la rentabilidad de los propietarios."
                    },
                    {
                      icon: "👥",
                      title: "Equipo Profesional",
                      description: "Equipo hotelero profesional para atender todas las necesidades nacionales e internacionales."
                    }
                  ].map((feature, index) => (
                    <div key={index} className="group flex items-start space-x-4 p-4 rounded-xl bg-white/50 border border-gray-100 hover:bg-white hover:shadow-lg transition-all duration-300">
                      <div className="text-2xl">{feature.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 mb-1 group-hover:text-orange-600 transition-colors">{feature.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Image Section */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group">
                <Image
                  src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0003.jpg"
                  alt="Aima Luxury Lofts Building Render"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  quality={90}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Building Label */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
                  <p className="text-gray-800 font-semibold text-sm">Edificio Aima</p>
                  <p className="text-gray-600 text-xs">Luxury Lofts</p>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">30+</div>
                  <div className="text-xs text-gray-500 font-medium tracking-wide">AÑOS DE EXPERIENCIA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Huespedia Team Section */}
      <section className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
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

              <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 shadow-xl">
                <p className="text-gray-600 leading-relaxed text-lg mb-8">
                  Huespedia es un <span className="font-semibold text-gray-800">operador hotelero y de alquileres vacacionales líder</span> en Colombia y México fundado en el
                  2018. Dedicado a brindar experiencias excepcionales a huéspedes y mayores retornos a propietarios
                  gracias a un equipo altamente experimentado, tecnología de punta y soluciones de servicio superior.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { number: "+75,000", label: "Huéspedes atendidos", icon: "👥" },
                    { number: "74%", label: "Ocupación promedio", icon: "📈" },
                    { number: "+1,500", label: "Unidades en pipeline", icon: "🏢" },
                    { number: "4.8/5.0", label: "Calificaciones promedio", icon: "⭐" }
                  ].map((stat, index) => (
                    <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                      <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-4 rounded-xl mb-3 group-hover:shadow-lg transition-shadow duration-300">
                        <div className="text-2xl mb-2">{stat.icon}</div>
                        <div className="text-3xl font-bold text-orange-600 mb-1">{stat.number}</div>
                        <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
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
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 text-gray-800">
                      <div className="text-2xl font-bold text-orange-600 mb-1">+450</div>
                      <div className="text-sm font-medium">Llaves en Operación</div>
                    </div>
                    <p className="text-white/90 font-medium text-sm">Colombia y México</p>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Achievement Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">2018</div>
                  <div className="text-xs text-gray-500 font-medium tracking-wide">FUNDADO</div>
                </div>
              </div>
            </div>
          </div>

          {/* Executive Team */}
          <div className="text-center mb-16">
            <h3 className="text-3xl font-light text-gray-800 mb-4">Equipo Ejecutivo</h3>
            <div className="w-24 h-px bg-orange-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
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
            ].map((member, index) => (
              <div key={index} className="group text-center">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">Los Servicios</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Off-Site Services */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Off-Site</h3>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-2">Estrategias de Marketing Online y Offline</h4>
                  <p className="text-gray-600 text-sm">Presencia en más de 40 Canales Digitales y más alianzas con tour operadores en LATAM, EEUU y Europa</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-2">Revenue Management y Optimización de Precios</h4>
                  <p className="text-gray-600 text-sm">Robusto equipo que se encarga de obtener la mayor cantidad de ingresos posible a través de la optimización de precios.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-2">Central de Reservas y Calendario de Bloqueos en Línea</h4>
                  <p className="text-gray-600 text-sm">Nuestras centrales de Reservas en Colombia y México se encargan de procesar los pagos de huéspedes.</p>
                </div>
              </div>
            </div>

            {/* On-Site Services */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">On-Site</h3>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-2">Equipo de bienvenida, lavandería y limpieza</h4>
                  <p className="text-gray-600 text-sm">Tendremos un equipo profesional de nivel hotelero para atender las necesidades de huéspedes y propietarios.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-2">Experiencias Gastronómicas</h4>
                  <p className="text-gray-600 text-sm">Crearemos experiencias gastronómicas dentro de Aima para ofrecer un servicio único en el mercado.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-2">Elite Concierge</h4>
                  <p className="text-gray-600 text-sm">Alquiler de botes y yates, reservas en restaurantes, tours históricos, traslados privados y muchos más servicios.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Jetsetters Club */}
          <div className="mt-16 bg-black text-white p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-4">Jetsetters Club</h3>
            <p className="mb-6">A través de nuestro programa de fidelización contamos con una red de huéspedes leales que se hospedan con nosotros una y otra vez.</p>
            <div className="flex justify-center space-x-8">
              <span className="px-4 py-2 border border-gray-600 rounded-full">Zaphire</span>
              <span className="px-4 py-2 border border-green-500 rounded-full bg-green-500">Emerald</span>
              <span className="px-4 py-2 border border-gray-600 rounded-full">Diamond</span>
            </div>
          </div>
        </div>
      </section>

      {/* Venues Section */}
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
            {/* Lobby Hotel */}
            <div className="group">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl mb-6">
                <Image
                  src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0015.jpg"
                  alt="Lobby Tipo Hotel 24/7"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  quality={85}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                  <span className="text-gray-800 font-semibold text-sm">24/7</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">Lobby Tipo Hotel</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Front Desk Bilingüe 24/7</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Servicio Transfer Personalizado</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Welcome Drink y Oshiboris</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Espacio para almacenar equipaje</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Services Collage */}
            <div className="group">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl mb-6">
                <Image
                  src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0016.jpg"
                  alt="Servicios del Hotel"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  quality={85}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                  <span className="text-gray-800 font-semibold text-sm">Premium</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">Servicios Premium</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Servicio de botones y bienvenida</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Transfer al aeropuerto</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Welcome Drink y Oshiboris</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Equipaje personalizado</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Breakfast Area */}
            <div className="group">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl mb-6">
                <Image
                  src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0017.jpg"
                  alt="Desayuno Opcional"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  quality={85}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                  <span className="text-gray-800 font-semibold text-sm">7:00 - 10:30</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">Desayuno Opcional</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Buffet semi-americano</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Servicio a la mesa con café</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Opciones vegetarianas</span>
                  </p>
                  <p className="flex items-center justify-center space-x-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span>Ambiente al aire libre</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400">Coworking Spot</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Coworking Spot</h3>
              <p className="text-sm text-gray-600">Estación de bebidas calientes, servicio de impresiones y WiFi de alta velocidad</p>
            </div>

            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400">Gimnasio</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Gimnasio Personalizado</h3>
              <p className="text-sm text-gray-600">Clases de Rumba, Yoga, Pilates y entrenamientos personalizados</p>
            </div>

            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400">Salón de Eventos</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Salón de Eventos</h3>
              <p className="text-sm text-gray-600">Capacidad para 250 personas, ideal para conferencias y celebraciones</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lofts Section */}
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
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-600">Mobiliario de alta resistencia</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-600">Lencería de calidad hotelera</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-600">Decoración profesional y acogedora</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-600">Cocina equipada completa</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-600">Electrodomésticos modernos</span>
                </div>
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
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-lg">
                  <div className="text-gray-800 font-bold text-lg tracking-wide">PASTELLE</div>
                  <div className="text-gray-600 text-xs font-medium">HUESPEDIA CERTIFIED</div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">100%</div>
                  <div className="text-xs text-gray-500 font-medium tracking-wide">EQUIPADO</div>
                </div>
              </div>
            </div>
          </div>

          {/* Pastelle Options */}
          <div className="text-center mb-8">
            <div className="text-4xl font-bold text-gray-800 mb-4">PASTELLE</div>
            <p className="text-gray-600 mb-8">HUESPEDIA CERTIFIED</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Option 1 */}
            <div className="group">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 group-hover:shadow-2xl transition-all duration-300">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                  <Image
                    src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0030.jpg"
                    alt="Pastelle Option 1 - Modern Design"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    quality={85}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-gray-800 font-semibold text-sm">Opción 1</span>
                  </div>
                </div>

                <h4 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">Pastelle Moderno</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Diseño joven, fresco y funcional, ideal para espacios modernos que buscan un ambiente
                  relajado y contemporáneo.
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-orange-600">$37,000,000</div>
                  <div className="text-gray-500 text-sm font-medium">COP</div>
                </div>
              </div>
            </div>

            {/* Option 2 */}
            <div className="group">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 group-hover:shadow-2xl transition-all duration-300">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                  <Image
                    src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0031.jpg"
                    alt="Pastelle Option 2 - Sophisticated Design"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    quality={85}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-gray-800 font-semibold text-sm">Opción 2</span>
                  </div>
                </div>

                <h4 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">Pastelle Elegante</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Una propuesta con un estilo más señorial, orientada a brindar una experiencia más
                  cómoda y sofisticada.
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-orange-600">$44,000,000</div>
                  <div className="text-gray-500 text-sm font-medium">COP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="inline-flex items-center space-x-4 bg-white/80 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-xl border border-gray-100">
              <div className="text-orange-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">Incluye mobiliario, lencería, electrodomésticos y decoración completa</span>
            </div>
          </div>
        </div>
      </section>

      {/* Profitability Section */}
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
            ].map((investment, index) => {
              const images = [
                "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0033.jpg",
                "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0034.jpg",
                "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0035.jpg"
              ];

              return (
              <div key={index} className="group">
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-gray-100 group-hover:shadow-3xl group-hover:-translate-y-2 transition-all duration-300">
                  {/* Chart Image Header */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={images[index]}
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
                  <div className="p-8">
                    <h3 className="font-bold text-gray-800 text-xl mb-6 group-hover:text-orange-600 transition-colors">{investment.view}</h3>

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
                  </div>
                </div>
              </div>
            );
            })}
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
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-xl max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Proyección de Inversión</h3>
              <p className="text-gray-600 leading-relaxed">
                Con un <span className="font-semibold text-green-600">retorno anual estimado entre $82M - $89M COP</span>, Aima representa una oportunidad
                de inversión excepcional en el mercado de lujo de Cartagena. Nuestro modelo probado con <span className="font-semibold text-orange-600">74% de ocupación promedio</span>
                garantiza rendimientos superiores al mercado tradicional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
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
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-6 text-orange-100">Información de Contacto</h3>

                <div className="space-y-6">
                  <a href="tel:+573009121453" className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-xl">📞</span>
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm">Teléfono</p>
                      <p className="text-orange-400 font-semibold group-hover:text-orange-300">+57 300-912-1453</p>
                    </div>
                  </a>

                  <a href="https://www.huespedia.com" className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-xl">🌐</span>
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm">Sitio Web</p>
                      <p className="text-orange-400 font-semibold group-hover:text-orange-300">www.huespedia.com</p>
                    </div>
                  </a>

                  <div className="flex items-center space-x-4 p-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <span className="text-white text-xl">📍</span>
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm">Ubicación</p>
                      <p className="text-white font-semibold">Cartagena de Indias, Colombia</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center lg:text-left">
                <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium tracking-wide text-white transition-all duration-300 transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl shadow-lg group-hover:shadow-orange-500/25 group-hover:shadow-2xl transition-shadow duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative">Solicitar Información</span>
                </button>
              </div>
            </div>

            {/* Aima Branding */}
            <div className="text-center lg:text-right">
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-12 border border-white/10 relative overflow-hidden">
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            Las imágenes contenidas en este documento constituyen una unidad jurídica que complementan y actualizan la información presentada.
            DEBEN SER USADAS SOLO PARA PROPÓSITOS DE CONTEXTUALIZACIÓN Y REFERENCIA.
          </p>
        </div>
      </footer>
    </div>
  );
}
