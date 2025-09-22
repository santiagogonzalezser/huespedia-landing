"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  content: React.ReactNode;
}

interface AnalyticsData {
  overview: {
    totalRevenue: string;
    occupancyRate: string;
    roi: string;
  };
}

interface SidebarProps {
  slides: SlideData[];
  currentSlide: number;
  onSlideChange: (index: number) => void;
  analyticsData: AnalyticsData;
}

export default function Sidebar({ slides, currentSlide, onSlideChange, analyticsData }: SidebarProps) {
  return (
    <div className="w-80 bg-white/5 backdrop-blur-md border-r border-white/10 min-h-screen">
      <div className="p-6">
        <h3 className="text-white font-semibold mb-4">Presentation Slides</h3>
        <div className="space-y-2">
          {slides.map((slide, index) => (
            <Button
              key={slide.id}
              onClick={() => onSlideChange(index)}
              variant="ghost"
              className={`w-full justify-start p-4 h-auto transition-all duration-300 ${
                currentSlide === index
                  ? "bg-orange-500/20 border border-orange-500/30 text-white hover:bg-orange-500/30"
                  : "bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-transparent"
              }`}
            >
              <div className="flex items-center space-x-3 w-full">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                  currentSlide === index ? "bg-orange-500 text-white" : "bg-white/10 text-gray-400"
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium text-sm">{slide.title}</div>
                  <div className="text-xs opacity-70">{slide.subtitle}</div>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="p-6 border-t border-white/10">
        <h4 className="text-white font-semibold mb-4">Quick Stats</h4>
        <div className="space-y-3">
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-3">
              <div className="text-2xl font-bold text-green-400">{analyticsData.overview.totalRevenue}</div>
              <div className="text-xs text-gray-400">Projected Revenue (Year 5)</div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-3">
              <div className="text-2xl font-bold text-blue-400">{analyticsData.overview.occupancyRate}</div>
              <div className="text-xs text-gray-400">Average Occupancy</div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-3">
              <div className="text-2xl font-bold text-orange-400">{analyticsData.overview.roi}</div>
              <div className="text-xs text-gray-400">Annual ROI</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}