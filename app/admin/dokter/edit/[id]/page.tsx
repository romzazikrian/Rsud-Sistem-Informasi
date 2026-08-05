import DoctorForm from "@/components/dokter/DoctorForm";

export default function EditDoctorPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Edit Dokter
        </h1>

        <p className="text-gray-500 mt-2">
          Perbarui data dokter RSUD Pesawaran
        </p>
      </div>

      {/* Form */}
      <DoctorForm />
    </div>
  );
}