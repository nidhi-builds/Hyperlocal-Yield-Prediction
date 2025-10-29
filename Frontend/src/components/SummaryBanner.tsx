import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, BarChart3 } from "lucide-react";

interface SummaryBannerProps {
  averageYield: number;
  districtsAboveAverage: number;
  districtsBelowAverage: number;
  totalDistricts: number;
}

const SummaryBanner = ({
  averageYield,
  districtsAboveAverage,
  districtsBelowAverage,
  totalDistricts
}: SummaryBannerProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Average Predicted Yield</p>
            <p className="text-3xl font-bold text-primary">{averageYield.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-1">tonnes/hectare</p>
          </div>
          <BarChart3 className="h-8 w-8 text-primary opacity-50" />
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Districts Above Average</p>
            <p className="text-3xl font-bold text-accent">{districtsAboveAverage}</p>
            <p className="text-xs text-muted-foreground mt-1">out of {totalDistricts} districts</p>
          </div>
          <TrendingUp className="h-8 w-8 text-accent opacity-50" />
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Districts Below Average</p>
            <p className="text-3xl font-bold text-destructive">{districtsBelowAverage}</p>
            <p className="text-xs text-muted-foreground mt-1">out of {totalDistricts} districts</p>
          </div>
          <TrendingDown className="h-8 w-8 text-destructive opacity-50" />
        </div>
      </Card>
    </div>
  );
};

export default SummaryBanner;
