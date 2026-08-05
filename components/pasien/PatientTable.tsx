import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const patients = [
  {
    id: 1,
    rm: "RM0001",
    nama: "Budi Santoso",
    jk: "Laki-laki",
    umur: 35,
    hp: "081234567890",
    bpjs: "BPJS",
    status: "Aktif",
  },
  {
    id: 2,
    rm: "RM0002",
    nama: "Siti Aminah",
    jk: "Perempuan",
    umur: 28,
    hp: "081298765432",
    bpjs: "Umum",
    status: "Aktif",
  },
];

export default function PatientTable() {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No RM</TableHead>
            <TableHead>Nama</TableHead>
            <TableHead>Jenis Kelamin</TableHead>
            <TableHead>Umur</TableHead>
            <TableHead>No HP</TableHead>
            <TableHead>Jenis Pasien</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {patients.map((patient) => (
            <TableRow key={patient.id}>
              <TableCell className="font-medium">
                {patient.rm}
              </TableCell>

              <TableCell>{patient.nama}</TableCell>

              <TableCell>{patient.jk}</TableCell>

              <TableCell>{patient.umur} Tahun</TableCell>

              <TableCell>{patient.hp}</TableCell>

              <TableCell>
                {patient.bpjs === "BPJS" ? (
                  <Badge className="bg-blue-600 hover:bg-blue-700">
                    BPJS
                  </Badge>
                ) : (
                  <Badge className="bg-gray-600 hover:bg-gray-700">
                    Umum
                  </Badge>
                )}
              </TableCell>

              <TableCell>
                <Badge className="bg-green-600 hover:bg-green-700">
                  {patient.status}
                </Badge>
              </TableCell>

              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Link href={`/admin/pasien/${patient.id}`}>
                    <button className="rounded-lg bg-blue-100 p-2 transition hover:bg-blue-200">
                      <Eye size={18} className="text-blue-600" />
                    </button>
                  </Link>

                  <Link href={`/admin/pasien/edit/${patient.id}`}>
                    <button className="rounded-lg bg-yellow-100 p-2 transition hover:bg-yellow-200">
                      <Pencil size={18} className="text-yellow-600" />
                    </button>
                  </Link>

                  <button className="rounded-lg bg-red-100 p-2 transition hover:bg-red-200">
                    <Trash2 size={18} className="text-red-600" />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}