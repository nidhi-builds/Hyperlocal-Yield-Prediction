import { DISTRICTS, State } from "./districts";

export interface YieldData {
  district: string;
  state: State;
  year: number;
  predictedYield: number;
  coordinates: [number, number]; // [lat, lng]
  xaiFeatures: XAIFeature[];
}

export interface XAIFeature {
  name: string;
  shapValue: number;
  description: string;
}

// Generate mock coordinates for districts (approximate centers)
const generateCoordinates = (state: State, index: number): [number, number] => {
  const baseCoords: Record<State, [number, number]> = {
    Punjab: [30.9, 75.5],
    Haryana: [29.0, 76.0],
    "Himachal Pradesh": [31.8, 77.0]
  };
  
  const [baseLat, baseLng] = baseCoords[state];
  const offset = index * 0.3;
  const row = Math.floor(index / 5);
  const col = index % 5;
  
  return [baseLat + row * 0.4 - 0.8, baseLng + col * 0.4 - 0.8];
};

// Generate mock XAI features
const generateXAIFeatures = (): XAIFeature[] => {
  const features = [
    { name: "NDVI_max", description: "Maximum vegetation index", baseImpact: 0.3 },
    { name: "EVI_mean", description: "Average enhanced vegetation index", baseImpact: 0.25 },
    { name: "Rainfall_Feb", description: "February rainfall", baseImpact: 0.2 },
    { name: "Temperature_March", description: "March average temperature", baseImpact: 0.15 },
    { name: "Soil_Moisture", description: "Soil moisture content", baseImpact: 0.1 }
  ];
  
  return features.map(f => ({
    name: f.name,
    shapValue: (f.baseImpact * (0.8 + Math.random() * 0.4)) * (Math.random() > 0.3 ? 1 : -1),
    description: f.description
  })).sort((a, b) => Math.abs(b.shapValue) - Math.abs(a.shapValue)).slice(0, 5);
};

// Generate mock yield data for all districts
export const generateMockYieldData = (): YieldData[] => {
  const data: YieldData[] = [];
  const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023];
  
  Object.entries(DISTRICTS).forEach(([state, districts]) => {
    districts.forEach((district, index) => {
      years.forEach(year => {
        const baseYield = 4.2 + Math.random() * 1.5;
        const yearFactor = (year - 2015) * 0.05; // slight increase over years
        
        data.push({
          district,
          state: state as State,
          year,
          predictedYield: Number((baseYield + yearFactor + (Math.random() - 0.5) * 0.8).toFixed(2)),
          coordinates: generateCoordinates(state as State, index),
          xaiFeatures: generateXAIFeatures()
        });
      });
    });
  });
  
  return data;
};

export const MOCK_YIELD_DATA = generateMockYieldData();

export const getYieldColor = (yield_value: number): string => {
  if (yield_value >= 4.5) return "hsl(var(--yield-high))";
  if (yield_value >= 4.0) return "hsl(var(--yield-medium))";
  return "hsl(var(--yield-low))";
};

export const getYieldCategory = (yield_value: number): string => {
  if (yield_value >= 4.5) return "High";
  if (yield_value >= 4.0) return "Medium";
  return "Low";
};
