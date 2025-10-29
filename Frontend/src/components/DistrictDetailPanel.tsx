import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { YieldData, getYieldCategory } from "@/data/mockYieldData";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";
import { MapPin, Calendar, TrendingUp, History } from "lucide-react";
import { generateYieldExplanation } from "@/services/LLMExplanationGenerator";
import { getHistoricalData } from "@/services/api";

interface DistrictDetailPanelProps {
  districtData: YieldData | null;
  averageYield: number;
}

const DistrictDetailPanel = ({ districtData, averageYield }: DistrictDetailPanelProps) => {
  const [historicalData, setHistoricalData] = useState<{ year: number; yield: number }[]>([]);
  const [loadingHistorical, setLoadingHistorical] = useState(false);

  useEffect(() => {
    if (districtData) {
      loadHistoricalData();
    }
  }, [districtData]);

  const loadHistoricalData = async () => {
    if (!districtData) return;
    
    setLoadingHistorical(true);
    try {
      const data = await getHistoricalData(districtData.district, districtData.state);
      setHistoricalData(data.years);
    } catch (error) {
      console.error('Error loading historical data:', error);
      setHistoricalData([]);
    } finally {
      setLoadingHistorical(false);
    }
  };

  if (!districtData) {
    return (
      <Card className="p-8 h-full flex items-center justify-center overflow-y-auto">
        <div className="text-center text-muted-foreground">
          <MapPin className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p className="text-lg font-medium">Click a district on the map</p>
          <p className="text-sm mt-1">to view detailed predictions and explanations</p>
        </div>
      </Card>
    );
  }

  const category = getYieldCategory(districtData.predictedYield);
  const chartData = districtData.xaiFeatures.map(feature => ({
    name: feature.name.replace(/_/g, " "),
    value: Math.abs(feature.shapValue),
    rawValue: feature.shapValue,
    description: feature.description
  }));

  // Generate natural language explanation
  const naturalExplanation = generateYieldExplanation({
    district: districtData.district,
    state: districtData.state,
    year: districtData.year,
    predictedYield: districtData.predictedYield,
    averageYield: averageYield,
    xaiFeatures: districtData.xaiFeatures
  });

  return (
    <Card className="p-6 h-full overflow-y-auto">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold mb-2">{districtData.district}</h2>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{districtData.state}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{districtData.year}</span>
            </div>
          </div>
        </div>

        {/* Predicted Yield */}
        <div className="p-4 bg-secondary rounded-lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Predicted Yield</p>
              <p className="text-4xl font-bold text-primary">{districtData.predictedYield}</p>
              <p className="text-sm text-muted-foreground mt-1">tonnes/hectare</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-sm font-medium">
                <TrendingUp className="h-4 w-4" />
                <span>{category} Yield</span>
              </div>
            </div>
          </div>
        </div>

        {/* Natural Language Explanation */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Prediction Explanation</h3>
          <div className="p-4 bg-muted rounded-lg">
            <div className="text-sm leading-relaxed space-y-2">
              {naturalExplanation.split('\n\n').map((paragraph, index) => (
                paragraph.trim() && <p key={index} className={index === 0 ? "font-medium" : ""}>{paragraph.trim()}</p>
              ))}
            </div>
          </div>
        </div>

        {/* XAI Explanation */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Key Factors Influencing Prediction</h3>
          <p className="text-sm text-muted-foreground mb-4">
            SHAP values showing feature importance (blue = positive impact, red = negative impact)
          </p>
          
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={90}
                stroke="hsl(var(--muted-foreground))"
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                        <p className="font-semibold text-sm">{data.name}</p>
                        <p className="text-xs text-muted-foreground mb-1">{data.description}</p>
                        <p className="text-sm">
                          Impact: <strong>{data.rawValue > 0 ? '+' : ''}{data.rawValue.toFixed(3)}</strong>
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.rawValue > 0 ? "hsl(var(--chart-1))" : "hsl(var(--destructive))"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Historical Trend */}
        {historicalData.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <History className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Historical Yield Trend</h3>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={historicalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="year" 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 12 }}
                  domain={['auto', 'auto']}
                />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                          <p className="font-semibold text-sm">{data.year}</p>
                          <p className="text-sm">
                            Yield: <strong>{data.yield.toFixed(2)} t/ha</strong>
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="yield" 
                  stroke="hsl(var(--chart-1))" 
                  strokeWidth={2}
                  dot={{ r: 5, fill: "hsl(var(--chart-1))" }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
            {loadingHistorical && (
              <p className="text-xs text-muted-foreground mt-2">Loading historical data...</p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default DistrictDetailPanel;
