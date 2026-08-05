import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const appointments = [
  {
    id: 1,
    kode: "APT-001",
    pasien: "Budi Santoso",
    dokter: "dr. Andi Saputra",
    poli: "Poli Umum",
    tanggal: "05 Agustus 2026",
    jam: "08:00",
    antrian: "A-001",
    status: "Menunggu",
    keluhan: "Demam dan batuk sejak 3 hari",
    catatan: "Harap datang 30 menit sebelum pemeriksaan.",
  },
  {
    id: 2,
    kode: "APT-002",
    pasien: "Siti Aminah",
    dokter: "dr. Rina Amelia",
    poli: "Poli Anak",
    tanggal: "05 Agustus 2026",
    jam: "09:00",
    antrian: "A-002",
    status: "Selesai",
    keluhan: "Kontrol rutin",
    catatan: "Membawa hasil laboratorium.",
  },
];

export default async function DetailAppointmentPage({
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Detail Appointment
          </h1>

          <p className="text-gray-500">
            Informasi lengkap appointment pasien
          </p>
        </div>

        <Link href="/admin/appointment">
          <Button variant="outline">
            Kembali
          </Button>
        </Link>
      </div>

      {/* Card */}
      <div className="rounded-xl border bg-white p-8 shadow-sm">

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <Item title="Kode Appointment" value={appointment.kode} />

          <Item title="Nama Pasien" value={appointment.pasien} />

          <Item title="Dokter" value={appointment.dokter} />

          <Item title="Poli" value={appointment.poli} />

          <Item title="Tanggal" value={appointment.tanggal} />

          <Item title="Jam" value={appointment.jam} />

          <Item title="Nomor Antrian" value={appointment.antrian} />

          <div>
            <p className="text-sm text-gray-500">
              Status
            </p>

            <Badge
              className={
                appointment.status === "Menunggu"
                  ? "bg-yellow-500"
                  : appointment.status === "Selesai"
                  ? "bg-green-600"
                  : "bg-red-600"
              }
            >
              {appointment.status}
            </Badge>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm text-gray-500">
              Keluhan
            </p>

            <p>{appointment.keluhan}</p>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm text-gray-500">
              Catatan
            </p>

            <p>{appointment.catatan}</p>
          </div>

        </div>

        <div className="mt-8 flex justify-end gap-3">
          <Link href={`/admin/appointment/edit/${appointment.id}`}>
            <Button>
              Edit Appointment
            </Button>
          </Link>

          <Link href="/admin/appointment">
            <Button variant="outline">
              Kembali
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}

function Item({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">
        {title}
      </p>

      <p>{value}</p>
    </div>
  );
}