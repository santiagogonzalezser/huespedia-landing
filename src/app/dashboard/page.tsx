"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Sidebar from "../components/layout/sidebar";
import SlidesCarousel, { slides } from "../components/dashboard/slides-carousel";
import AnalyticsDashboard, { defaultAnalyticsData } from "../components/dashboard/analytics-dashboard";

export default function Dashboard() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  const analyticsData = defaultAnalyticsData;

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
              <Button
                variant={activeTab === "overview" ? "default" : "ghost"}
                onClick={() => setActiveTab("overview")}
                className={activeTab === "overview" ? "bg-orange-500 hover:bg-orange-600" : "text-white hover:bg-white/10"}
              >
                Overview
              </Button>
              <Button
                variant={activeTab === "analytics" ? "default" : "ghost"}
                onClick={() => setActiveTab("analytics")}
                className={activeTab === "analytics" ? "bg-orange-500 hover:bg-orange-600" : "text-white hover:bg-white/10"}
              >
                Analytics
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <Sidebar
          slides={slides}
          currentSlide={currentSlide}
          onSlideChange={setCurrentSlide}
          analyticsData={analyticsData}
        />

        {/* Main Content */}
        <div className="flex-1">
          {activeTab === "overview" ? (
            /* Slides View */
            <div className="h-screen overflow-auto">
              <SlidesCarousel
                currentSlide={currentSlide}
                onSlideChange={setCurrentSlide}
              />
            </div>
          ) : (
            /* Analytics Dashboard */
            <div className="h-screen overflow-auto">
              <AnalyticsDashboard analyticsData={analyticsData} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}