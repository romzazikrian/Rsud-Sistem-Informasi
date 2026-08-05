import DoctorForm from "@/components/dokter/DoctorForm";

export default function TambahDokterPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Tambah Dokter</h1>
        <p className="text-gray-500">
          Tambahkan data dokter baru RSUD Pesawaran
        </p>
      </div>

      <DoctorForm />
    </div>
  );
}