import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface AnalyticsData {
  overview: {
    totalRevenue: string;
    occupancyRate: string;
    avgNightlyRate: string;
    roi: string;
  };
  views: Array<{
    name: string;
    revenue: string;
    rate: string;
    occupancy: string;
  }>;
}

const defaultAnalyticsData: AnalyticsData = {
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

const keyMetrics = [
  {
    key: "totalRevenue",
    label: "Ingresos Totales (Año 5)",
    unit: "COP",
    color: "text-green-400"
  },
  {
    key: "occupancyRate",
    label: "Ocupación Promedio",
    unit: "Tasa Anual",
    color: "text-blue-400"
  },
  {
    key: "avgNightlyRate",
    label: "Tarifa Promedio por Noche",
    unit: "COP por noche",
    color: "text-orange-400"
  },
  {
    key: "roi",
    label: "ROI Anual",
    unit: "Retorno de Inversión",
    color: "text-purple-400"
  }
];

const viewGradients = [
  "bg-gradient-to-r from-blue-500 to-cyan-500",
  "bg-gradient-to-r from-green-500 to-emerald-500",
  "bg-gradient-to-r from-orange-500 to-amber-500"
];

interface AnalyticsDashboardProps {
  analyticsData?: AnalyticsData;
}

export default function AnalyticsDashboard({ analyticsData = defaultAnalyticsData }: AnalyticsDashboardProps) {
  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">Análisis de Inversión</h2>

        {/* Detailed Analytics Tables - Moved to top */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-12">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white">Proyecciones Detalladas</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <div className="grid md:grid-cols-3 gap-6">
              {analyticsData.views.map((view, index) => (
                <Card key={view.name} className="bg-white/5 border-white/10">
                  <CardContent className="p-6">
                    <div className="relative aspect-[16/10] rounded-lg overflow-hidden mb-4">
                      <Image
                        src={`/images/PRESENTACION PRUEBA HUESPEDIA (AIMA)_page-003${3 + index}.jpg`}
                        alt={`Análisis ${view.name}`}
                        fill
                        className="object-cover"
                        quality={85}
                      />
                    </div>
                    <h4 className="text-white font-bold mb-3">{view.name}</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Tarifa por Noche:</span>
                        <span className="text-white">{view.rate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Ingresos Anuales:</span>
                        <span className="text-green-400">{view.revenue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Ocupación:</span>
                        <span className="text-blue-400">{view.occupancy}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {keyMetrics.map((metric) => (
            <Card key={metric.key} className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-4 text-center">
                <div className={`${metric.color} text-2xl lg:text-3xl font-bold mb-2`}>
                  {analyticsData.overview[metric.key as keyof typeof analyticsData.overview]}
                </div>
                <div className="text-gray-300 text-xs lg:text-sm font-medium leading-tight">{metric.label}</div>
                <div className="text-xs text-gray-500 mt-1">{metric.unit}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Revenue Charts */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-12">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white">Ingresos por Tipo de Vista</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <div className="space-y-4">
              {analyticsData.views.map((view, index) => (
                <div key={view.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-medium">{view.name}</span>
                    <span className="text-white font-bold">{view.revenue}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${viewGradients[index]}`}
                      style={{ width: `${85 + index * 5}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {view.rate} COP/noche • {view.occupancy} ocupación
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Analytics Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Pie Chart - Revenue Distribution */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-white">Distribución de Ingresos</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="relative aspect-square max-w-80 mx-auto">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  {/* Pie chart segments */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="transparent"
                    stroke="rgb(59 130 246)"
                    strokeWidth="20"
                    strokeDasharray="75.4 251.3"
                    strokeDashoffset="0"
                    transform="rotate(-90 100 100)"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="transparent"
                    stroke="rgb(34 197 94)"
                    strokeWidth="20"
                    strokeDasharray="69.7 256.9"
                    strokeDashoffset="-75.4"
                    transform="rotate(-90 100 100)"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="transparent"
                    stroke="rgb(249 115 22)"
                    strokeWidth="20"
                    strokeDasharray="70.9 255.7"
                    strokeDashoffset="-145.1"
                    transform="rotate(-90 100 100)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">$255M</div>
                    <div className="text-xs text-gray-400">Total COP</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                {analyticsData.views.map((view, index) => (
                  <div key={view.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${viewGradients[index].replace('bg-gradient-to-r', 'bg-blue-500').replace('from-blue-500 to-cyan-500', index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-green-500' : 'bg-orange-500')}`}></div>
                      <span className="text-gray-300 text-sm">{view.name}</span>
                    </div>
                    <span className="text-white text-sm font-medium">{view.revenue}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Line Chart - ROI Projection */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-white">Proyección ROI</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="relative h-64">
                <svg viewBox="0 0 400 200" className="w-full h-full">
                  {/* Grid lines */}
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(75 85 99)" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="400" height="200" fill="url(#grid)" />

                  {/* Line chart */}
                  <polyline
                    fill="none"
                    stroke="rgb(34 197 94)"
                    strokeWidth="3"
                    points="40,160 120,140 200,100 280,80 360,60"
                  />
                  {/* Data points */}
                  {[
                    {x: 40, y: 160, year: 'Año 1', roi: '8.5%'},
                    {x: 120, y: 140, year: 'Año 2', roi: '11.2%'},
                    {x: 200, y: 100, year: 'Año 3', roi: '13.8%'},
                    {x: 280, y: 80, year: 'Año 4', roi: '14.9%'},
                    {x: 360, y: 60, year: 'Año 5', roi: '15.2%'}
                  ].map((point, index) => (
                    <g key={index}>
                      <circle cx={point.x} cy={point.y} r="4" fill="rgb(34 197 94)" />
                      <text x={point.x} y={point.y - 10} textAnchor="middle" className="fill-white text-xs">{point.roi}</text>
                    </g>
                  ))}

                  {/* X-axis labels */}
                  <text x="40" y="190" textAnchor="middle" className="fill-gray-400 text-xs">Año 1</text>
                  <text x="120" y="190" textAnchor="middle" className="fill-gray-400 text-xs">Año 2</text>
                  <text x="200" y="190" textAnchor="middle" className="fill-gray-400 text-xs">Año 3</text>
                  <text x="280" y="190" textAnchor="middle" className="fill-gray-400 text-xs">Año 4</text>
                  <text x="360" y="190" textAnchor="middle" className="fill-gray-400 text-xs">Año 5</text>
                </svg>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bar Chart - Monthly Occupancy */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white">Ocupación Mensual Estimada</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <div className="relative h-64">
              <svg viewBox="0 0 600 200" className="w-full h-full">
                {/* Grid lines */}
                <defs>
                  <pattern id="barGrid" width="50" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 20" fill="none" stroke="rgb(75 85 99)" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="600" height="200" fill="url(#barGrid)" />

                {/* Bars */}
                {[
                  {month: 'Ene', height: 90, x: 40},
                  {month: 'Feb', height: 85, x: 80},
                  {month: 'Mar', height: 95, x: 120},
                  {month: 'Abr', height: 80, x: 160},
                  {month: 'May', height: 75, x: 200},
                  {month: 'Jun', height: 60, x: 240},
                  {month: 'Jul', height: 45, x: 280},
                  {month: 'Ago', height: 50, x: 320},
                  {month: 'Sep', height: 65, x: 360},
                  {month: 'Oct', height: 80, x: 400},
                  {month: 'Nov', height: 90, x: 440},
                  {month: 'Dic', height: 100, x: 480}
                ].map((bar, index) => (
                  <g key={index}>
                    <rect
                      x={bar.x}
                      y={180 - bar.height}
                      width="25"
                      height={bar.height}
                      fill={`url(#gradient${index % 3})`}
                      rx="2"
                    />
                    <text x={bar.x + 12.5} y={195} textAnchor="middle" className="fill-gray-400 text-xs">{bar.month}</text>
                    <text x={bar.x + 12.5} y={175 - bar.height} textAnchor="middle" className="fill-white text-xs">{Math.round((bar.height / 100) * 75)}%</text>
                  </g>
                ))}

                {/* Gradients */}
                <defs>
                  <linearGradient id="gradient0" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgb(59 130 246)" />
                    <stop offset="100%" stopColor="rgb(37 99 235)" />
                  </linearGradient>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgb(34 197 94)" />
                    <stop offset="100%" stopColor="rgb(22 163 74)" />
                  </linearGradient>
                  <linearGradient id="gradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgb(249 115 22)" />
                    <stop offset="100%" stopColor="rgb(234 88 12)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export { defaultAnalyticsData };