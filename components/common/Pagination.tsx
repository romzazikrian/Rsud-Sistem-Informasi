import { Button } from "@/components/ui/button";

export default function Pagination() {
  return (
    <div className="flex items-center justify-between mt-5">
      <p className="text-sm text-gray-500">
        Menampilkan <b>1-10</b> dari <b>120</b> dokter
      </p>

      <div className="flex gap-2">
        <Button variant="outline">Prev</Button>

        <Button className="bg-emerald-600 hover:bg-emerald-700">
          1
        </Button>

        <Button variant="outline">2</Button>

        <Button variant="outline">3</Button>

        <Button variant="outline">Next</Button>
      </div>
    </div>
  );
}