import AppointmentForm from "@/components/appointment/AppointmentForm";

export default function TambahAppointmentPage() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Tambah Appointment
        </h1>

        <p className="text-gray-500">
          Tambahkan jadwal appointment baru.
        </p>
      </div>

      <AppointmentForm />

    </div>
  );
}