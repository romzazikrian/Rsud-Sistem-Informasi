import PatientForm from "@/components/pasien/PatientForm";

export default function TambahPasienPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Tambah Pasien
        </h1>

        <p className="text-gray-500 mt-2">
          Tambahkan data pasien baru RSUD Pesawaran
        </p>
      </div>

      <PatientForm />
    </div>
  );
}