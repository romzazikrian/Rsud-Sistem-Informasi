import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import DoctorTable from "@/components/dokter/DoctorTable";
import DoctorStatCard from "@/components/dashboard/DoctorStatCard";
import Pagination from "@/components/common/Pagination";

import {
  Users,
  UserCheck,
  UserX,
  Stethoscope,
  Plus,
  FileSpreadsheet,
  FileDown,
  Search,
} from "lucide-react";

export default function DoctorPage() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Data Dokter
          </h1>

          <p className="text-gray-500 mt-1">
            Kelola data dokter RSUD Pesawaran
          </p>
        </div>

        <div className="flex gap-3">

          <Link href="/admin/dokter/tambah">
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Dokter
            </Button>
          </Link>

          <Button variant="outline">
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Excel
          </Button>

          <Button variant="outline">
            <FileDown className="mr-2 h-4 w-4" />
            PDF
          </Button>

        </div>

      </div>

      {/* Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <DoctorStatCard
          title="Total Dokter"
          value={120}
          icon={Users}
          color="bg-blue-600"
        />

        <DoctorStatCard
          title="Dokter Aktif"
          value={110}
          icon={UserCheck}
          color="bg-green-600"
        />

        <DoctorStatCard
          title="Dokter Nonaktif"
          value={10}
          icon={UserX}
          color="bg-red-600"
        />

        <DoctorStatCard
          title="Jumlah Spesialis"
          value={8}
          icon={Stethoscope}
          color="bg-purple-600"
        />

      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl border p-4">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <div className="relative md:col-span-2">

            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <Input
              placeholder="Cari nama dokter..."
              className="pl-10"
            />

          </div>

          <select className="h-10 rounded-lg border px-3">
            <option>Semua Spesialis</option>
            <option>Dokter Umum</option>
            <option>Dokter Anak</option>
            <option>Dokter Gigi</option>
            <option>Dokter Mata</option>
          </select>

          <select className="h-10 rounded-lg border px-3">
            <option>Semua Status</option>
            <option>Aktif</option>
            <option>Nonaktif</option>
          </select>

        </div>

      </div>

      {/* Table */}
      <DoctorTable />

      {/* Pagination */}
      <Pagination />

    </div>
  );
}