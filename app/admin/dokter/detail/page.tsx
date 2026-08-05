import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DoctorDetailPage() {
  return (
    <div className="space-y-6">

      <div className="bg-white rounded-xl border p-6">

        <div className="flex items-center gap-6">

          <img
            src="https://placehold.co/120x120"
            alt="Dokter"
            className="w-32 h-32 rounded-full border"
          />

          <div>
            <h1 className="text-3xl font-bold">
              dr. Andi Saputra
            </h1>

            <p className="text-gray-500 mt-1">
              Dokter Umum
            </p>

            <Badge className="mt-3 bg-green-600">
              Aktif
            </Badge>
          </div>

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white rounded-xl border p-6">

          <h2 className="font-bold text-lg mb-4">
            Informasi Pribadi
          </h2>

          <div className="space-y-3">

            <p><b>Email :</b> andi@rsud.go.id</p>

            <p><b>No HP :</b> 081234567890</p>

            <p><b>Alamat :</b> Gedong Tataan</p>

            <p><b>No SIP :</b> SIP001</p>

          </div>

        </div>

        <div className="bg-white rounded-xl border p-6">

          <h2 className="font-bold text-lg mb-4">
            Jadwal Praktik
          </h2>

          <div className="space-y-2">

            <p>Senin : 08.00 - 15.00</p>

            <p>Selasa : 08.00 - 15.00</p>

            <p>Rabu : 08.00 - 15.00</p>

            <p>Kamis : 08.00 - 15.00</p>

            <p>Jumat : 08.00 - 11.30</p>

          </div>

        </div>

      </div>

      <Button>
        Kembali
      </Button>

    </div>
  );
}