import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card } from "@/components/ui/card";
import { YieldData, getYieldColor, getYieldCategory } from "@/data/mockYieldData";

interface MapViewProps {
  yieldData: YieldData[];
  onDistrictClick: (data: YieldData) => void;
}

const MapView = ({ yieldData, onDistrictClick }: MapViewProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.CircleMarker[]>([]);

  useEffect(() => {
    if (!mapContainer.current || yieldData.length === 0) {
      console.log('MapView: No data to display');
      return;
    }

    // Initialize map
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainer.current, {
        center: [30.5, 76.0],
        zoom: 7,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapRef.current);
    }

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    console.log('MapView received data:', yieldData.length, yieldData);
    
    // Add new markers for each district
    let addedCount = 0;
    yieldData.forEach((data, index) => {
      if (!data.coordinates || data.coordinates.length < 2) {
        console.warn(`Skipping ${data.district} - invalid coordinates`);
        return;
      }
      
      console.log(`Adding marker ${index}:`, data.district, data.coordinates);
      const color = getYieldColor(data.predictedYield);
      const category = getYieldCategory(data.predictedYield);
      
      const marker = L.circleMarker([data.coordinates[0], data.coordinates[1]], {
        radius: 12,
        fillColor: color,
        color: "#fff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8,
      });

      marker.bindPopup(`
        <div style="padding: 8px;">
          <strong>${data.district}</strong><br/>
          <span style="color: #666;">${data.state}</span><br/>
          <strong>Yield: ${data.predictedYield} t/ha</strong><br/>
          <span style="color: ${color};">${category} Yield</span>
        </div>
      `);

      marker.on("click", () => {
        onDistrictClick(data);
      });

      marker.addTo(mapRef.current!);
      markersRef.current.push(marker);
      addedCount++;
    });

    console.log(`Total markers added: ${addedCount} of ${yieldData.length}`);

    // Fit bounds to show all markers
    if (markersRef.current.length > 0) {
      const group = L.featureGroup(markersRef.current);
      mapRef.current.fitBounds(group.getBounds(), { padding: [50, 50] });
    }

  }, [yieldData]);

  return (
    <Card className="relative h-full overflow-hidden">
      <div ref={mapContainer} className="w-full h-full min-h-[600px]" />
      
      {/* Legend */}
      <div className="absolute bottom-6 right-6 bg-card border border-border rounded-lg p-4 shadow-lg z-[1000]">
        <h3 className="text-sm font-semibold mb-3">Predicted Yield (t/ha)</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "hsl(var(--yield-high))" }}></div>
            <span className="text-xs">High (&ge; 4.5)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "hsl(var(--yield-medium))" }}></div>
            <span className="text-xs">Medium (4.0 - 4.5)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "hsl(var(--yield-low))" }}></div>
            <span className="text-xs">Low (&lt; 4.0)</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MapView;
