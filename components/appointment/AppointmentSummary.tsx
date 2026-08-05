import {
  CalendarClock,
  Clock3,
  UserRound,
  CheckCircle2,
} from "lucide-react";

const schedules = [
  {
    jam: "08:00",
    pasien: "Budi Santoso",
    dokter: "dr. Andi Saputra",
  },
  {
    jam: "08:30",
    pasien: "Siti Aminah",
    dokter: "dr. Rina Amelia",
  },
  {
    jam: "09:00",
    pasien: "Ahmad Fauzi",
    dokter: "dr. Budi Hartono",
  },
  {
    jam: "09:30",
    pasien: "Dwi Lestari",
    dokter: "dr. Rina Amelia",
  },
];

export default function AppointmentSummary() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">

      {/* Ringkasan */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">
          Ringkasan Hari Ini
        </h2>

        <div className="space-y-5">

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CalendarClock className="text-blue-600" />
              <span>Total Appointment</span>
            </div>

            <span className="font-bold text-2xl">
              18
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock3 className="text-yellow-500" />
              <span>Menunggu</span>
            </div>

            <span className="font-bold text-2xl text-yellow-500">
              6
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" />
              <span>Selesai</span>
            </div>

            <span className="font-bold text-2xl text-green-600">
              9
            </span>
          </div>

        </div>
      </div>

      {/* Jadwal */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">
          Jadwal Berikutnya
        </h2>

        <div className="space-y-4">
          {schedules.map((item) => (
            <div
              key={item.jam}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div>
                <h3 className="font-semibold">
                  {item.pasien}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.dokter}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <UserRound
                  size={18}
                  className="text-teal-600"
                />

                <span className="font-semibold">
                  {item.jam}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}