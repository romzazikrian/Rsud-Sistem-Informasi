import PatientTable from "@/components/pasien/PatientTable";
import PatientStatCard from "@/components/dashboard/PatientStatCard";
import Pagination from "@/components/common/Pagination";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Users,
  UserPlus,
  Search,
  Plus,
  FileSpreadsheet,
  FileDown,
} from "lucide-react";

export default function PatientPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Data Pasien</h1>

          <p className="text-gray-500 mt-1">
            Kelola data pasien RSUD Pesawaran
          </p>
        </div>

        <div className="flex gap-3">
          <Link href="/admin/pasien/tambah">
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Pasien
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

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
        <PatientStatCard
          title="Total Pasien"
          value={1200}
          icon={Users}
          color="bg-blue-600"
        />

        <PatientStatCard
          title="Pasien Baru"
          value={50}
          icon={UserPlus}
          color="bg-green-600"
        />
      </div>

      {/* Search */}

      <div className="bg-white rounded-xl border p-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-3 text-gray-400" />

          <Input placeholder="Cari pasien..." className="pl-10" />
        </div>
      </div>

      {/* Table */}

      <PatientTable />

      <Pagination />
    </div>
  );
}
