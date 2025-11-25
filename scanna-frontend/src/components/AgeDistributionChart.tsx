import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users } from 'lucide-react';
import { useState, useEffect } from 'react';

interface AgeDataPoint {
  ageRange: string;
  total: number;
  positive: number;
  negative: number;
}

export function AgeDistributionChart() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
  const [chartData, setChartData] = useState<AgeDataPoint[]>([]);

  useEffect(() => {
    // TODO: Cargar datos desde API
    // fetch(`/api/dashboard/age-distribution?range=${timeRange}`)
    //   .then(res => res.json())
    //   .then(data => setChartData(data));
    
    // Datos simulados para demostración
    const mockData: AgeDataPoint[] = [
      { ageRange: '0-10', total: 15, positive: 8, negative: 7 },
      { ageRange: '11-20', total: 28, positive: 12, negative: 16 },
      { ageRange: '21-30', total: 45, positive: 18, negative: 27 },
      { ageRange: '31-40', total: 38, positive: 15, negative: 23 },
      { ageRange: '41-50', total: 32, positive: 14, negative: 18 },
      { ageRange: '51-60', total: 25, positive: 11, negative: 14 },
      { ageRange: '61+', total: 18, positive: 9, negative: 9 },
    ];
    setChartData(mockData);
  }, [timeRange]);

  const totalCases = chartData.reduce((sum, item) => sum + item.total, 0);
  const totalPositive = chartData.reduce((sum, item) => sum + item.positive, 0);
  const highestAgeGroup = chartData.reduce((max, item) => 
    item.total > max.total ? item : max, chartData[0] || { ageRange: '-', total: 0, positive: 0, negative: 0 }
  );

  const getBarColor = (index: number) => {
    const colors = [
      '#001F54',
      '#002868',
      '#003380',
      '#003D99',
      '#0047B3',
      '#0052CC',
      '#005CE6',
    ];
    return colors[index % colors.length];
  };

  const getBarRadius = () => {
    if (typeof window !== 'undefined') {
      const width = window.innerWidth;
      if (width < 640) return [12, 12, 0, 0];
      if (width < 1024) return [16, 16, 0, 0];
      return [20, 20, 0, 0];
    }
    return [12, 12, 0, 0];
  };

  const [barRadius, setBarRadius] = useState(getBarRadius());

  useEffect(() => {
    const handleResize = () => {
      setBarRadius(getBarRadius());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white rounded-2xl p-4 shadow-xl border border-gray-200">
          <p className="text-sm text-gray-900 tracking-tight mb-3">{data.ageRange} años</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-6">
              <span className="text-xs text-gray-600">Total:</span>
              <span className="text-sm text-gray-900 font-medium">{data.total}</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Positivos:</span>
              </div>
              <span className="text-sm text-gray-900 font-medium">{data.positive}</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Negativos:</span>
              </div>
              <span className="text-sm text-gray-900 font-medium">{data.negative}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-[24px] lg:rounded-[28px] p-5 lg:p-6 border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-[#001F54]" strokeWidth={2} />
            <h3 className="text-lg tracking-tight text-gray-900">Distribución por Edad</h3>
          </div>
          <p className="text-sm text-gray-500">Casos detectados por rango de edad</p>
        </div>

        {/* Time Range Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setTimeRange('week')}
            className={`px-3 py-1.5 rounded-full text-xs tracking-tight transition-all ${
              timeRange === 'week'
                ? 'bg-[#001F54] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Semana
          </button>
          <button
            onClick={() => setTimeRange('month')}
            className={`px-3 py-1.5 rounded-full text-xs tracking-tight transition-all ${
              timeRange === 'month'
                ? 'bg-[#001F54] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Mes
          </button>
          <button
            onClick={() => setTimeRange('year')}
            className={`px-3 py-1.5 rounded-full text-xs tracking-tight transition-all ${
              timeRange === 'year'
                ? 'bg-[#001F54] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Año
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-gray-50 rounded-2xl p-4">
          <p className="text-xs text-gray-500 mb-1">Total Casos</p>
          <p className="text-2xl text-gray-900 tracking-tight">{totalCases}</p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-4">
          <p className="text-xs text-gray-500 mb-1">Positivos</p>
          <p className="text-2xl text-gray-900 tracking-tight">{totalPositive}</p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-4">
          <p className="text-xs text-gray-500 mb-1">Mayor Grupo</p>
          <p className="text-lg text-gray-900 tracking-tight">{highestAgeGroup.ageRange}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-48 sm:h-56 lg:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              {chartData.map((_, index) => (
                <linearGradient key={index} id={`colorBar${index}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={getBarColor(index)} stopOpacity={1}/>
                  <stop offset="95%" stopColor={getBarColor(index)} stopOpacity={0.6}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#f3f4f6" 
              vertical={false}
            />
            <XAxis 
              dataKey="ageRange" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 31, 84, 0.05)' }} />
            <Bar 
              dataKey="total" 
              radius={barRadius}
              maxBarSize={60}
            >
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={`url(#colorBar${index})`} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Info */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#001F54] rounded"></div>
            <span className="text-xs text-gray-600">Total casos</span>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          Tasa de detección: {totalCases > 0 ? ((totalPositive / totalCases) * 100).toFixed(1) : 0}%
        </p>
      </div>
    </div>
  );
}