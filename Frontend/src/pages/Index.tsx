import { useState, useEffect, useMemo } from "react";
import FilterPanel from "@/components/FilterPanel";
import MapView from "@/components/MapView";
import SummaryBanner from "@/components/SummaryBanner";
import DistrictDetailPanel from "@/components/DistrictDetailPanel";
import ExportButton from "@/components/ExportButton";
import { STATES, State } from "@/data/districts";
import { YieldData } from "@/data/mockYieldData";
import { Wheat } from "lucide-react";
import { getYieldPredictions, checkBackendHealth } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [selectedStates, setSelectedStates] = useState<State[]>(STATES);
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [selectedYear, setSelectedYear] = useState<number>(2022);
  const [filteredData, setFilteredData] = useState<YieldData[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<YieldData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [backendAvailable, setBackendAvailable] = useState<boolean>(false);
  const { toast } = useToast();

  // Check backend health on mount
  useEffect(() => {
    checkBackendHealth().then(setBackendAvailable);
  }, []);

  // Apply filters to get data from API
  const applyFilters = async () => {
    setLoading(true);
    try {
      const predictions = await getYieldPredictions(
        selectedStates.length > 0 ? selectedStates : undefined,
        selectedDistricts.length > 0 ? selectedDistricts : undefined,
        selectedYear
      );
      
      // Convert API predictions to YieldData format
      const convertedData: YieldData[] = predictions.map(p => ({
        district: p.district,
        state: p.state as State,
        year: p.year,
        predictedYield: p.predictedYield,
        coordinates: p.coordinates,
        xaiFeatures: p.xaiFeatures
      }));
      
      console.log('API Predictions:', predictions.length, predictions);
      console.log('Converted Data:', convertedData.length, convertedData);
      
      setFilteredData(convertedData);
      setSelectedDistrict(null); // Reset selected district when filters change
    } catch (error) {
      console.error('Error fetching predictions:', error);
      toast({
        title: "Error",
        description: "Failed to fetch predictions. Make sure the backend is running.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Apply filters on mount and when filters change
  useEffect(() => {
    if (backendAvailable) {
      applyFilters();
    }
  }, [backendAvailable, selectedYear, selectedStates, selectedDistricts]); // Re-fetch when filters change

  // Calculate summary statistics
  const summaryStats = useMemo(() => {
    if (filteredData.length === 0) {
      return {
        averageYield: 0,
        districtsAboveAverage: 0,
        districtsBelowAverage: 0,
        totalDistricts: 0
      };
    }

    const avgYield = filteredData.reduce((sum, d) => sum + d.predictedYield, 0) / filteredData.length;
    
    // Count districts above and below average
    const above = filteredData.filter(d => d.predictedYield > avgYield).length;
    const below = filteredData.filter(d => d.predictedYield <= avgYield).length;

    return {
      averageYield: avgYield,
      districtsAboveAverage: above,
      districtsBelowAverage: below,
      totalDistricts: filteredData.length
    };
  }, [filteredData]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Wheat className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">North India Wheat Yield Forecast</h1>
                <p className="text-sm text-muted-foreground">AI-Powered Predictions for Rabi Season</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {!backendAvailable && (
                <div className="text-sm text-orange-600">
                  ⚠️ Backend not connected
                </div>
              )}
              {backendAvailable && loading && (
                <div className="text-sm text-blue-600">
                  🔄 Loading predictions...
                </div>
              )}
              <ExportButton data={filteredData} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Filter Panel */}
          <div className="col-span-12 lg:col-span-3">
            <FilterPanel
              selectedStates={selectedStates}
              selectedDistricts={selectedDistricts}
              selectedYear={selectedYear}
              onStateChange={setSelectedStates}
              onDistrictChange={setSelectedDistricts}
              onYearChange={setSelectedYear}
              onApplyFilters={applyFilters}
            />
          </div>

          {/* Map and Details */}
          <div className="col-span-12 lg:col-span-9 space-y-6">
            {/* Summary Banner */}
            <SummaryBanner
              averageYield={summaryStats.averageYield}
              districtsAboveAverage={summaryStats.districtsAboveAverage}
              districtsBelowAverage={summaryStats.districtsBelowAverage}
              totalDistricts={summaryStats.totalDistricts}
            />

            {/* Map and District Details */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="h-[700px]">
                <MapView 
                  yieldData={filteredData} 
                  onDistrictClick={setSelectedDistrict}
                />
              </div>
              <div className="h-[700px]">
                <DistrictDetailPanel 
                  districtData={selectedDistrict} 
                  averageYield={summaryStats.averageYield}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
