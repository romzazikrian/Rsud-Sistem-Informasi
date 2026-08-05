import AppointmentTable from "@/components/appointment/AppointmentTable";
import AppointmentStatistic from "@/components/appointment/AppointmentStatistic";
import AppointmentFilter from "@/components/appointment/AppointmentFilter";
import AppointmentToolbar from "@/components/appointment/AppointmentToolbar";
import AppointmentPagination from "@/components/appointment/AppointmentPagination";
import AppointmentSummary from "@/components/appointment/AppointmentSummary";
import Link from "next/link";

export default function AppointmentPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Appointment</h1>

          <p className="text-gray-500">
            Data appointment pasien RSUD Pesawaran
          </p>
        </div>

        <Link
          href="/admin/appointment/tambah"
          className="rounded-lg bg-teal-700 px-5 py-3 text-white hover:bg-teal-800"
        >
          + Tambah Appointment
        </Link>
      </div>

      {/* Statistik */}
      <AppointmentStatistic />

      {/* Filter */}
      <AppointmentFilter />

      {/* Toolbar */}
      <AppointmentToolbar />

      {/* Tabel */}
      <AppointmentTable />

      <AppointmentPagination />

      <AppointmentSummary />
      
    </div>
  );
}
