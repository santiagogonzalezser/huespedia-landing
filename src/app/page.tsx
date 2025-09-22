import Header from "./components/layout/header";
import HeroSection from "./components/sections/hero-section";
import ServicesSection from "./components/sections/services-section";
import VenuesSection from "./components/sections/venues-section";
import LoftsSection from "./components/sections/lofts-section";
import ProfitabilitySection from "./components/sections/profitability-section";
import ContactSection from "./components/sections/contact-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <VenuesSection />
        <LoftsSection />
        <ProfitabilitySection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-orange-500 rounded"></div>
            <span className="text-xl font-bold">HUESPEDIA</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 Huespedia. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}