import PatientForm from "@/components/pasien/PatientForm";

export default function EditPatientPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Edit Pasien
        </h1>

        <p className="text-gray-500">
          Perbarui data pasien
        </p>
      </div>

      <PatientForm />
    </div>
  );
}