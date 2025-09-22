import { Card, CardContent } from "@/components/ui/card";

export interface StatsData {
  totalRevenue: string;
  occupancyRate: string;
  roi: string;
}

const defaultStatsData: StatsData = {
  totalRevenue: "$89,206,751",
  occupancyRate: "63.37%",
  roi: "15.2%"
};

const statsConfig = [
  {
    key: "totalRevenue" as keyof StatsData,
    label: "Projected Revenue (Year 5)",
    color: "text-green-400"
  },
  {
    key: "occupancyRate" as keyof StatsData,
    label: "Average Occupancy",
    color: "text-blue-400"
  },
  {
    key: "roi" as keyof StatsData,
    label: "Annual ROI",
    color: "text-orange-400"
  }
];

interface StatsCardsProps {
  statsData?: StatsData;
  className?: string;
}

export default function StatsCards({ statsData = defaultStatsData, className }: StatsCardsProps) {
  return (
    <div className={`space-y-3 ${className || ""}`}>
      <h4 className="text-white font-semibold mb-4">Quick Stats</h4>
      {statsConfig.map((stat) => (
        <Card key={stat.key} className="bg-white/5 border-white/10">
          <CardContent className="p-3">
            <div className={`text-2xl font-bold ${stat.color}`}>
              {statsData[stat.key]}
            </div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export { defaultStatsData };