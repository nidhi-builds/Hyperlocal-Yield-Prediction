import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { YieldData } from "@/data/mockYieldData";
import { toast } from "@/hooks/use-toast";

interface ExportButtonProps {
  data: YieldData[];
  fileName?: string;
}

const ExportButton = ({ data, fileName = "wheat_yield_predictions" }: ExportButtonProps) => {
  const handleExport = () => {
    if (data.length === 0) {
      toast({
        title: "No data to export",
        description: "Please apply filters to generate data first.",
        variant: "destructive"
      });
      return;
    }

    // Convert data to CSV format
    const headers = ["District", "State", "Year", "Predicted Yield (t/ha)", "Latitude", "Longitude"];
    const csvContent = [
      headers.join(","),
      ...data.map(row => [
        `"${row.district}"`,
        `"${row.state}"`,
        row.year,
        row.predictedYield,
        row.coordinates[0],
        row.coordinates[1]
      ].join(","))
    ].join("\n");

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    
    link.setAttribute("href", url);
    link.setAttribute("download", `${fileName}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Export successful",
      description: `Downloaded ${data.length} records as CSV.`,
    });
  };

  return (
    <Button onClick={handleExport} variant="outline" className="gap-2">
      <Download className="h-4 w-4" />
      Download Data
    </Button>
  );
};

export default ExportButton;
