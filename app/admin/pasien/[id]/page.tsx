import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Pencil } from "lucide-react";

const patients = [
  {
    id: 1,
    rm: "RM0001",
    nik: "3201010101010001",
    nama: "Budi Santoso",
    jk: "Laki-laki",
    tempatLahir: "Pesawaran",
    tanggalLahir: "12 Januari 1991",
    umur: 35,
    hp: "081234567890",
    email: "budi@gmail.com",
    golDarah: "O",
    bpjs: "BPJS",
    noBpjs: "0001234567890",
    alamat: "Jl. Ahmad Yani, Gedong Tataan",
    pekerjaan: "Pegawai Swasta",
    agama: "Islam",
    statusPerkawinan: "Menikah",
    status: "Aktif",
  },
  {
    id: 2,
    rm: "RM0002",
    nik: "3201010101010002",
    nama: "Siti Aminah",
    jk: "Perempuan",
    tempatLahir: "Bandar Lampung",
    tanggalLahir: "18 Februari 1998",
    umur: 28,
    hp: "081298765432",
    email: "siti@gmail.com",
    golDarah: "A",
    bpjs: "Umum",
    noBpjs: "-",
    alamat: "Jl. Raya Pesawaran",
    pekerjaan: "Guru",
    agama: "Islam",
    statusPerkawinan: "Belum Menikah",
    status: "Aktif",
  },
];

export default async function DetailPatientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const patient = patients.find((item) => item.id === Number(id));

  if (!patient) {
    return (
      <div className="text-center text-red-500">
        Pasien tidak ditemukan
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-white p-8 shadow-sm">

      {/* Header */}
      <div className="flex justify-between">

        <div>

          <div className="flex items-center gap-3">

            <h2 className="text-3xl font-bold">
              {patient.nama}
            </h2>

            <Badge className="bg-green-600">
              {patient.status}
            </Badge>

          </div>

          <p className="text-gray-500 mt-2">
            {patient.bpjs} • {patient.jk}
          </p>

        </div>

        <div className="flex gap-2">

          <Link href="/admin/pasien">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali
            </Button>
          </Link>

          <Link href={`/admin/pasien/edit/${patient.id}`}>
            <Button className="bg-yellow-500 hover:bg-yellow-600">
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </Link>

        </div>

      </div>

      {/* Identitas */}
      <div className="mt-10">

        <h3 className="text-lg font-bold border-b pb-2 mb-6">
          Identitas Pasien
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Item title="Nomor Rekam Medis" value={patient.rm} />
          <Item title="NIK" value={patient.nik} />

          <Item title="Nama Lengkap" value={patient.nama} />
          <Item title="Jenis Kelamin" value={patient.jk} />

          <Item title="Tempat Lahir" value={patient.tempatLahir} />
          <Item title="Tanggal Lahir" value={patient.tanggalLahir} />

          <Item title="Umur" value={`${patient.umur} Tahun`} />
          <Item title="Golongan Darah" value={patient.golDarah} />

        </div>

      </div>

      {/* Kontak */}
      <div className="mt-10">

        <h3 className="text-lg font-bold border-b pb-2 mb-6">
          Informasi Kontak
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Item title="Nomor HP" value={patient.hp} />
          <Item title="Email" value={patient.email} />

          <div className="md:col-span-2">
            <p className="text-sm text-gray-500">
              Alamat
            </p>

            <p className="font-semibold">
              {patient.alamat}
            </p>
          </div>

        </div>

      </div>

      {/* Informasi Lain */}
      <div className="mt-10">

        <h3 className="text-lg font-bold border-b pb-2 mb-6">
          Informasi Lainnya
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Item
            title="Pekerjaan"
            value={patient.pekerjaan}
          />

          <Item
            title="Agama"
            value={patient.agama}
          />

          <Item
            title="Status Perkawinan"
            value={patient.statusPerkawinan}
          />

          <Item
            title="Nomor BPJS"
            value={patient.noBpjs}
          />

          <div>

            <p className="text-sm text-gray-500 mb-2">
              Jenis Pasien
            </p>

            <Badge
              className={
                patient.bpjs === "BPJS"
                  ? "bg-blue-600"
                  : "bg-gray-600"
              }
            >
              {patient.bpjs}
            </Badge>

          </div>

        </div>

      </div>

    </div>
  );
}

function Item({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">
        {title}
      </p>

      <p className="font-semibold">
        {value}
      </p>
    </div>
  );
}