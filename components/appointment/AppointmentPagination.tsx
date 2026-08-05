import { Button } from "@/components/ui/button";

export default function AppointmentPagination() {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-white p-4 shadow-sm">
      <p className="text-sm text-gray-500">
        Menampilkan <span className="font-semibold">1 - 10</span> dari{" "}
        <span className="font-semibold">52</span> appointment
      </p>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          Sebelumnya
        </Button>

        <Button
          size="sm"
          className="bg-teal-700 hover:bg-teal-800"
        >
          1
        </Button>

        <Button variant="outline" size="sm">
          2
        </Button>

        <Button variant="outline" size="sm">
          3
        </Button>

        <Button variant="outline" size="sm">
          Selanjutnya
        </Button>
      </div>
    </div>
  );
}