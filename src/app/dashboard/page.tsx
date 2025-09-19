"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Dashboard() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  const slides = [
    {
      id: "intro",
      title: "Aima Luxury Lofts",
      subtitle: "Cartagena de Indias",
      image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0001.jpg",
      content: "Luxury lofts with hotel-style services in the heart of historic Cartagena"
    },
    {
      id: "concept",
      title: "El Concepto",
      subtitle: "Sustainable Femininity & Prosperity",
      image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0004.jpg",
      content: "Born from a team of developers with 30+ years of experience, now partnered with Huespedia for short-term rental excellence"
    },
    {
      id: "team",
      title: "El Equipo",
      subtitle: "Huespedia Partnership",
      image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0006.jpg",
      content: "Leading hospitality operator in Colombia and Mexico, managing 75,000+ guests with 74% average occupancy"
    },
    {
      id: "venues",
      title: "Los Espacios",
      subtitle: "Hotel-Grade Amenities",
      image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0015.jpg",
      content: "24/7 lobby, premium services, breakfast area, and luxury amenities designed for maximum guest satisfaction"
    },
    {
      id: "lofts",
      title: "Los Lofts",
      subtitle: "Pastelle Collection",
      image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0029.jpg",
      content: "Fully furnished luxury apartments with two design options, professionally managed for optimal returns"
    },
    {
      id: "profitability",
      title: "La Rentabilidad",
      subtitle: "5-Year Projections",
      image: "/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0033.jpg",
      content: "Up to 15.2% annual ROI with professional revenue management and market-leading occupancy rates"
    }
  ];

  const analyticsData = {
    overview: {
      totalRevenue: "$89,206,751",
      occupancyRate: "63.37%",
      avgNightlyRate: "$720,000",
      roi: "15.2%"
    },
    views: [
      { name: "Vista al Mar", revenue: "$89,206,751", rate: "$720,000", occupancy: "63.37%" },
      { name: "Vista al Jardín", revenue: "$82,391,222", rate: "$640,000", occupancy: "63.37%" },
      { name: "Vista Ciudad", revenue: "$83,808,487", rate: "$680,000", occupancy: "63.37%" }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-white hover:text-orange-400 transition-colors">
                ← Back to Landing
              </Link>
              <div className="text-white">
                <h1 className="text-2xl font-bold">Aima Dashboard</h1>
                <p className="text-sm text-gray-300">Investment Analytics & Presentation</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "overview"
                    ? "bg-orange-500 text-white"
                    : "bg-white/10 text-gray-300 hover:bg-white/20"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("analytics")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "analytics"
                    ? "bg-orange-500 text-white"
                    : "bg-white/10 text-gray-300 hover:bg-white/20"
                }`}
              >
                Analytics
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-80 bg-white/5 backdrop-blur-md border-r border-white/10 min-h-screen">
          <div className="p-6">
            <h3 className="text-white font-semibold mb-4">Presentation Slides</h3>
            <div className="space-y-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                    currentSlide === index
                      ? "bg-orange-500/20 border border-orange-500/30 text-white"
                      : "bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                      currentSlide === index ? "bg-orange-500 text-white" : "bg-white/10 text-gray-400"
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{slide.title}</div>
                      <div className="text-xs opacity-70">{slide.subtitle}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="p-6 border-t border-white/10">
            <h4 className="text-white font-semibold mb-4">Quick Stats</h4>
            <div className="space-y-3">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-2xl font-bold text-green-400">{analyticsData.overview.totalRevenue}</div>
                <div className="text-xs text-gray-400">Projected Revenue (Year 5)</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-2xl font-bold text-blue-400">{analyticsData.overview.occupancyRate}</div>
                <div className="text-xs text-gray-400">Average Occupancy</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-2xl font-bold text-orange-400">{analyticsData.overview.roi}</div>
                <div className="text-xs text-gray-400">Annual ROI</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {activeTab === "overview" ? (
            /* Slides View */
            <div className="p-8">
              <div className="max-w-6xl mx-auto">
                {/* Slide Counter */}
                <div className="flex items-center justify-between mb-8">
                  <div className="text-white">
                    <span className="text-sm text-gray-400">Slide </span>
                    <span className="text-lg font-bold">{currentSlide + 1}</span>
                    <span className="text-sm text-gray-400"> of {slides.length}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                      disabled={currentSlide === 0}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
                      disabled={currentSlide === slides.length - 1}
                      className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all"
                    >
                      Next
                    </button>
                  </div>
                </div>

                {/* Current Slide */}
                <div className="bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Image Side */}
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

                    {/* Content Side */}
                    <div className="p-12 flex flex-col justify-center">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-4xl font-bold text-white mb-4">
                            {slides[currentSlide].title}
                          </h2>
                          <p className="text-xl text-orange-400 font-medium">
                            {slides[currentSlide].subtitle}
                          </p>
                        </div>

                        <p className="text-gray-300 text-lg leading-relaxed">
                          {slides[currentSlide].content}
                        </p>

                        {/* Progress Indicators */}
                        <div className="flex space-x-2 pt-8">
                          {slides.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentSlide(index)}
                              className={`h-2 rounded-full transition-all duration-300 ${
                                index === currentSlide
                                  ? "w-8 bg-orange-500"
                                  : "w-2 bg-white/30 hover:bg-white/50"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Slide Navigation Thumbnails */}
                <div className="grid grid-cols-6 gap-4 mt-8">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlide(index)}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden transition-all duration-300 ${
                        currentSlide === index
                          ? "ring-2 ring-orange-500 scale-105"
                          : "hover:scale-105 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover"
                        quality={60}
                      />
                      <div className={`absolute inset-0 transition-all ${
                        currentSlide === index
                          ? "bg-orange-500/20"
                          : "bg-black/40 hover:bg-black/20"
                      }`}></div>
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="text-white text-xs font-medium truncate">
                          {slide.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Analytics Dashboard */
            <div className="p-8">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-white mb-8">Investment Analytics</h2>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <div className="text-green-400 text-3xl font-bold mb-2">
                      {analyticsData.overview.totalRevenue}
                    </div>
                    <div className="text-gray-300 text-sm">Total Revenue (Year 5)</div>
                    <div className="text-xs text-gray-500 mt-1">COP</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <div className="text-blue-400 text-3xl font-bold mb-2">
                      {analyticsData.overview.occupancyRate}
                    </div>
                    <div className="text-gray-300 text-sm">Average Occupancy</div>
                    <div className="text-xs text-gray-500 mt-1">Annual Rate</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <div className="text-orange-400 text-3xl font-bold mb-2">
                      {analyticsData.overview.avgNightlyRate}
                    </div>
                    <div className="text-gray-300 text-sm">Avg Nightly Rate</div>
                    <div className="text-xs text-gray-500 mt-1">COP per night</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <div className="text-purple-400 text-3xl font-bold mb-2">
                      {analyticsData.overview.roi}
                    </div>
                    <div className="text-gray-300 text-sm">Annual ROI</div>
                    <div className="text-xs text-gray-500 mt-1">Return on Investment</div>
                  </div>
                </div>

                {/* Revenue Charts */}
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                  {/* Revenue by View Type */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                    <h3 className="text-xl font-bold text-white mb-6">Revenue by View Type</h3>
                    <div className="space-y-4">
                      {analyticsData.views.map((view, index) => (
                        <div key={view.name} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300 font-medium">{view.name}</span>
                            <span className="text-white font-bold">{view.revenue}</span>
                          </div>
                          <div className="w-full bg-white/10 rounded-full h-3">
                            <div
                              className={`h-3 rounded-full ${
                                index === 0 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                                index === 1 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                                'bg-gradient-to-r from-orange-500 to-amber-500'
                              }`}
                              style={{ width: `${85 + index * 5}%` }}
                            ></div>
                          </div>
                          <div className="text-xs text-gray-500">
                            {view.rate} COP/night • {view.occupancy} occupancy
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Profitability Chart Image */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                    <h3 className="text-xl font-bold text-white mb-6">5-Year Projection</h3>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                      <Image
                        src="/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-0033.jpg"
                        alt="5 Year Profitability Projection"
                        fill
                        className="object-cover"
                        quality={90}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                          <div className="text-gray-800 text-sm font-semibold">Vista al Mar</div>
                          <div className="text-green-600 text-lg font-bold">ROI: 15.2%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed Analytics Tables */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">Detailed Projections</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {analyticsData.views.map((view, index) => (
                      <div key={view.name} className="bg-white/5 rounded-xl p-6">
                        <div className="relative aspect-[16/10] rounded-lg overflow-hidden mb-4">
                          <Image
                            src={`/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-003${3 + index}.jpg`}
                            alt={`${view.name} Analysis`}
                            fill
                            className="object-cover"
                            quality={85}
                          />
                        </div>
                        <h4 className="text-white font-bold mb-3">{view.name}</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Nightly Rate:</span>
                            <span className="text-white">{view.rate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Annual Revenue:</span>
                            <span className="text-green-400">{view.revenue}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Occupancy:</span>
                            <span className="text-blue-400">{view.occupancy}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}