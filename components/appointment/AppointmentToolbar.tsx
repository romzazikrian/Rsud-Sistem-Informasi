import { Button } from "@/components/ui/button";
import {
  FileSpreadsheet,
  FileDown,
  RefreshCw,
} from "lucide-react";

export default function AppointmentToolbar() {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3">

      <Button variant="outline">
        <FileSpreadsheet className="mr-2 h-4 w-4" />
        Excel
      </Button>

      <Button variant="outline">
        <FileDown className="mr-2 h-4 w-4" />
        PDF
      </Button>

      <Button variant="outline">
        <RefreshCw className="mr-2 h-4 w-4" />
        Refresh
      </Button>

    </div>
  );
}