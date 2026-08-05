import Link from "next/link";
import { Pencil, Trash2, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const doctors = [
  {
    id: 1,
    foto: "/images/doctors/andi.jpg",
    nama: "dr. Andi Saputra",
    spesialis: "Dokter Umum",
    hp: "081234567890",
    alamat: "Gedong Tataan",
    sip: "SIP001",
    status: "Aktif",
  },
  {
    id: 2,
    foto: "/images/doctors/rina.jpg",
    nama: "dr. Rina Amelia",
    spesialis: "Dokter Anak",
    hp: "081298765432",
    alamat: "Pesawaran",
    sip: "SIP002",
    status: "Aktif",
  },
];

export default function DoctorTable() {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Foto</TableHead>
            <TableHead>Nama</TableHead>
            <TableHead>Spesialis</TableHead>
            <TableHead>No HP</TableHead>
            <TableHead>Alamat</TableHead>
            <TableHead>No SIP</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {doctors.map((doctor) => (
            <TableRow key={doctor.id}>
              <TableCell>
                <img
                  src={doctor.foto}
                  alt={doctor.nama}
                  className="h-12 w-12 rounded-full object-cover"
                />
              </TableCell>

              <TableCell className="font-medium">{doctor.nama}</TableCell>

              <TableCell>{doctor.spesialis}</TableCell>

              <TableCell>{doctor.hp}</TableCell>

              <TableCell>{doctor.alamat}</TableCell>

              <TableCell>{doctor.sip}</TableCell>

              <TableCell>
                <Badge className="bg-green-600 hover:bg-green-700">
                  {doctor.status}
                </Badge>
              </TableCell>

              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  {/* Lihat */}
                  <Link href={`/admin/dokter/${doctor.id}`}>
                    <button className="rounded-lg bg-blue-100 p-2 transition hover:bg-blue-200">
                      <Eye size={18} className="text-blue-600" />
                    </button>
                  </Link>

                  {/* Edit */}
                  <Link href={`/admin/dokter/edit/${doctor.id}`}>
                    <button className="rounded-lg bg-yellow-100 p-2 transition hover:bg-yellow-200">
                      <Pencil size={18} className="text-yellow-600" />
                    </button>
                  </Link>

                  {/* Hapus */}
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
