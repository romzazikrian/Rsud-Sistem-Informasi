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
  },
];

export default function AppointmentTable() {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Kode</TableHead>
            <TableHead>Pasien</TableHead>
            <TableHead>Dokter</TableHead>
            <TableHead>Poli</TableHead>
            <TableHead>Tanggal</TableHead>
            <TableHead>Jam</TableHead>
            <TableHead>Antrian</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {appointments.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.kode}</TableCell>

              <TableCell>{item.pasien}</TableCell>

              <TableCell>{item.dokter}</TableCell>

              <TableCell>{item.poli}</TableCell>

              <TableCell>{item.tanggal}</TableCell>

              <TableCell>{item.jam}</TableCell>

              <TableCell>
                <Badge className="bg-indigo-600">
                  {item.antrian}
                </Badge>
              </TableCell>

              <TableCell>
                <Badge
                  className={
                    item.status === "Menunggu"
                      ? "bg-yellow-500"
                      : item.status === "Selesai"
                      ? "bg-green-600"
                      : "bg-red-600"
                  }
                >
                  {item.status}
                </Badge>
              </TableCell>

              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Link href={`/admin/appointment/${item.id}`}>
                    <button className="rounded-lg bg-blue-100 p-2 hover:bg-blue-200">
                      <Eye
                        size={18}
                        className="text-blue-600"
                      />
                    </button>
                  </Link>

                  <Link href={`/admin/appointment/edit/${item.id}`}>
                    <button className="rounded-lg bg-yellow-100 p-2 hover:bg-yellow-200">
                      <Pencil
                        size={18}
                        className="text-yellow-600"
                      />
                    </button>
                  </Link>

                  <button className="rounded-lg bg-red-100 p-2 hover:bg-red-200">
                    <Trash2
                      size={18}
                      className="text-red-600"
                    />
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