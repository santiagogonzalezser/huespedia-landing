"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Concepto", href: "#concept" },
  { name: "Servicios", href: "#services" },
  { name: "Espacios", href: "#venues" },
  { name: "Lofts", href: "#lofts" },
  { name: "Rentabilidad", href: "#profitability" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-orange-500 rounded"></div>
          <span className="text-xl font-bold text-gray-800">HUESPEDIA</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-600 hover:text-orange-500 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <Button asChild className="bg-orange-500 hover:bg-orange-600">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-gray-600 hover:text-orange-500"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
          <span className="sr-only">Toggle menu</span>
        </Button>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-2 text-gray-600 hover:text-orange-500 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <Button
              asChild
              className="block py-2 bg-orange-500 hover:bg-orange-600 w-full justify-start"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}