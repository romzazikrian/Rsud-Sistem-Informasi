import {
  CalendarCheck,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function AppointmentStatistic() {
  return (
    <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

      {/* Appointment Hari Ini */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Appointment Hari Ini
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              18
            </h2>
          </div>

          <div className="rounded-xl bg-blue-100 p-4">
            <CalendarCheck className="text-blue-600" size={28} />
          </div>
        </div>
      </div>

      {/* Menunggu */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Menunggu
            </p>

            <h2 className="mt-2 text-3xl font-bold text-yellow-500">
              6
            </h2>
          </div>

          <div className="rounded-xl bg-yellow-100 p-4">
            <Clock3 className="text-yellow-600" size={28} />
          </div>
        </div>
      </div>

      {/* Selesai */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Selesai
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              9
            </h2>
          </div>

          <div className="rounded-xl bg-green-100 p-4">
            <CheckCircle2 className="text-green-600" size={28} />
          </div>
        </div>
      </div>

      {/* Dibatalkan */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Dibatalkan
            </p>

            <h2 className="mt-2 text-3xl font-bold text-red-600">
              3
            </h2>
          </div>

          <div className="rounded-xl bg-red-100 p-4">
            <XCircle className="text-red-600" size={28} />
          </div>
        </div>
      </div>

    </div>
  );
}