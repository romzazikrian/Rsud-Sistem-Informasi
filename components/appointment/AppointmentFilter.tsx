import { Search } from "lucide-react";

export default function AppointmentFilter() {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">

        {/* Cari Pasien */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Cari pasien..."
            className="w-full rounded-lg border py-3 pl-10 pr-4 outline-none focus:border-teal-600"
          />
        </div>

        {/* Dokter */}
        <select className="rounded-lg border px-4 py-3 outline-none focus:border-teal-600">
          <option>Semua Dokter</option>
          <option>dr. Andi Saputra</option>
          <option>dr. Rina Amelia</option>
        </select>

        {/* Poli */}
        <select className="rounded-lg border px-4 py-3 outline-none focus:border-teal-600">
          <option>Semua Poli</option>
          <option>Poli Umum</option>
          <option>Poli Anak</option>
          <option>Poli Gigi</option>
        </select>

        {/* Status */}
        <select className="rounded-lg border px-4 py-3 outline-none focus:border-teal-600">
          <option>Semua Status</option>
          <option>Menunggu</option>
          <option>Selesai</option>
          <option>Dibatalkan</option>
        </select>

        {/* Tanggal */}
        <input
          type="date"
          className="rounded-lg border px-4 py-3 outline-none focus:border-teal-600"
        />

      </div>
    </div>
  );
}