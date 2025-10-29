import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { STATES, DISTRICTS, State } from "@/data/districts";
import { Filter } from "lucide-react";

interface FilterPanelProps {
  selectedStates: State[];
  selectedDistricts: string[];
  selectedYear: number;
  onStateChange: (states: State[]) => void;
  onDistrictChange: (districts: string[]) => void;
  onYearChange: (year: number) => void;
  onApplyFilters: () => void;
}

const FilterPanel = ({
  selectedStates,
  selectedDistricts,
  selectedYear,
  onStateChange,
  onDistrictChange,
  onYearChange,
  onApplyFilters
}: FilterPanelProps) => {
  // Get available districts based on selected states
  const availableDistricts = selectedStates.length > 0
    ? selectedStates.flatMap(state => DISTRICTS[state])
    : [];

  const handleStateToggle = (state: State) => {
    const newStates = selectedStates.includes(state)
      ? selectedStates.filter(s => s !== state)
      : [...selectedStates, state];
    onStateChange(newStates);
    
    // Reset districts when states change
    onDistrictChange([]);
  };

  const handleDistrictToggle = (district: string) => {
    const newDistricts = selectedDistricts.includes(district)
      ? selectedDistricts.filter(d => d !== district)
      : [...selectedDistricts, district];
    onDistrictChange(newDistricts);
  };

  const handleSelectAllDistricts = () => {
    if (selectedDistricts.length === availableDistricts.length) {
      onDistrictChange([]);
    } else {
      onDistrictChange(availableDistricts);
    }
  };

  return (
    <Card className="p-6 h-fit sticky top-4">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold">Filters</h2>
      </div>

      {/* State Selector */}
      <div className="space-y-4 mb-6">
        <Label className="text-sm font-medium">State</Label>
        <div className="space-y-2">
          {STATES.map(state => (
            <div key={state} className="flex items-center space-x-2">
              <Checkbox
                id={`state-${state}`}
                checked={selectedStates.includes(state)}
                onCheckedChange={() => handleStateToggle(state)}
              />
              <label
                htmlFor={`state-${state}`}
                className="text-sm cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {state}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* District Selector */}
      {selectedStates.length > 0 && (
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">District</Label>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSelectAllDistricts}
              className="h-7 text-xs"
            >
              {selectedDistricts.length === availableDistricts.length ? "Deselect All" : "Select All"}
            </Button>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
            {selectedStates.map(state => (
              <div key={state}>
                <div className="text-xs font-medium text-muted-foreground mb-2 mt-3 first:mt-0">
                  {state}
                </div>
                {DISTRICTS[state].map(district => (
                  <div key={district} className="flex items-center space-x-2 ml-2">
                    <Checkbox
                      id={`district-${district}`}
                      checked={selectedDistricts.includes(district)}
                      onCheckedChange={() => handleDistrictToggle(district)}
                    />
                    <label
                      htmlFor={`district-${district}`}
                      className="text-sm cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {district}
                    </label>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Year Selector */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Year</Label>
          <span className="text-sm font-semibold text-primary">{selectedYear}</span>
        </div>
        <Slider
          value={[selectedYear]}
          onValueChange={(value) => onYearChange(value[0])}
          min={2015}
          max={2023}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>2015</span>
          <span>2023</span>
        </div>
      </div>

      {/* Season Selector */}
      <div className="space-y-4 mb-6">
        <Label className="text-sm font-medium">Season</Label>
        <Select value="Rabi" disabled>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Rabi">Rabi</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Crop Selector */}
      <div className="space-y-4 mb-6">
        <Label className="text-sm font-medium">Crop</Label>
        <Select value="Wheat" disabled>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Wheat">Wheat</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Apply Filters Button */}
      <Button onClick={onApplyFilters} className="w-full">
        Apply Filters
      </Button>
    </Card>
  );
};

export default FilterPanel;
