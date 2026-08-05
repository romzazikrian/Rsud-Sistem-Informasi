import StatCard from "@/components/dashboard/StatCard";
import PatientChart from "@/components/dashboard/PatientChart";
import AppointmentTable from "@/components/dashboard/AppointmentTable";
import DoctorSchedule from "@/components/dashboard/DoctorSchedule";

import {
  Stethoscope,
  Users,
  Hospital,
  BedDouble,
  UserRound,
  CalendarDays,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <p className="text-gray-500">
          Selamat datang di Sistem Informasi RSUD Pesawaran
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          title="Dokter"
          value={40}
          icon={Stethoscope}
          color="bg-teal-600"
        />

        <StatCard title="Pasien" value={60} icon={Users} color="bg-blue-600" />

        <StatCard
          title="Poli"
          value={12}
          icon={Hospital}
          color="bg-orange-500"
        />

        <StatCard
          title="Kamar"
          value={32}
          icon={BedDouble}
          color="bg-purple-600"
        />

        <StatCard
          title="Perawat"
          value={80}
          icon={UserRound}
          color="bg-pink-600"
        />

        <StatCard
          title="Appointment"
          value={30}
          icon={CalendarDays}
          color="bg-green-600"
        />
      </div>
      <PatientChart />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <AppointmentTable />
        <DoctorSchedule />
      </div>
    </div>
  );
}
