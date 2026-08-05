import AppointmentForm from "@/components/appointment/AppointmentForm";

const appointments = [
  {
    id: 1,
    pasien: "Budi Santoso",
    dokter: "dr. Andi Saputra",
    poli: "Poli Umum",
    tanggal: "2026-08-05",
    jam: "08:00",
    status: "Menunggu",
    keluhan: "Demam dan batuk sejak 3 hari",
  },
  {
    id: 2,
    pasien: "Siti Aminah",
    dokter: "dr. Rina Amelia",
    poli: "Poli Anak",
    tanggal: "2026-08-05",
    jam: "09:00",
    status: "Selesai",
    keluhan: "Kontrol rutin",
  },
];

export default async function EditAppointmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const appointment = appointments.find(
    (item) => item.id === Number(id)
  );

  if (!appointment) {
    return (
      <div className="text-center py-10">
        Appointment tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Edit Appointment
        </h1>

        <p className="text-gray-500">
          Ubah data appointment pasien
        </p>
      </div>

      <AppointmentForm appointment={appointment} />

    </div>
  );
}