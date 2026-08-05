"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Pencil } from "lucide-react";

const doctors = [
  {
    id: "1",
    nama: "dr. Andi Saputra",
    email: "andi@rsud.go.id",
    hp: "081234567890",
    sip: "SIP001",
    str: "STR001",
    nik: "3201111111111111",
    jenisKelamin: "Laki-laki",
    tanggalLahir: "15 Januari 1985",
    spesialis: "Dokter Umum",
    status: "Aktif",
    alamat: "Gedong Tataan, Pesawaran",
    jadwal: [
      "Senin : 08.00 - 15.00",
      "Selasa : 08.00 - 15.00",
      "Rabu : 08.00 - 15.00",
      "Kamis : 08.00 - 15.00",
      "Jumat : 08.00 - 11.30",
    ],
    foto: "/images/doctors/andi.jpg",
  },
  {
    id: "2",
    nama: "dr. Rina Amelia",
    email: "rina@rsud.go.id",
    hp: "081298765432",
    sip: "SIP002",
    str: "STR002",
    nik: "3202222222222222",
    jenisKelamin: "Perempuan",
    tanggalLahir: "20 Februari 1990",
    spesialis: "Dokter Anak",
    status: "Aktif",
    alamat: "Pesawaran",
    jadwal: [
      "Senin : 08.00 - 15.00",
      "Selasa : 08.00 - 15.00",
      "Rabu : 08.00 - 15.00",
      "Kamis : 08.00 - 15.00",
      "Jumat : 08.00 - 11.30",
    ],
    foto: "/images/doctors/rina.jpg",
  },
];

export default function DoctorDetail({
  id,
}: {
  id: string;
}) {
  const doctor = doctors.find((item) => item.id === id);

  if (!doctor) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center text-red-500">
        Dokter tidak ditemukan
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-white p-8 shadow-sm">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">

        <div className="flex gap-6">

          <img
            src={doctor.foto}
            alt={doctor.nama}
            className="h-40 w-40 rounded-xl border object-cover"
          />

          <div>

            <div className="flex items-center gap-3">

              <h1 className="text-3xl font-bold">
                {doctor.nama}
              </h1>

              <Badge className="bg-green-600">
                {doctor.status}
              </Badge>

            </div>

            <p className="mt-2 text-lg text-gray-500">
              {doctor.spesialis}
            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <Link href="/admin/dokter">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali
            </Button>
          </Link>

          <Link href={`/admin/dokter/edit/${doctor.id}`}>
            <Button className="bg-yellow-500 hover:bg-yellow-600">
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </Link>

        </div>

      </div>

      {/* Informasi Dokter */}
      <div className="mt-10">

        <h2 className="mb-6 text-xl font-semibold">
          Informasi Dokter
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <h3 className="font-medium">{doctor.email}</h3>
          </div>

          <div>
            <p className="text-sm text-gray-500">Nomor HP</p>
            <h3 className="font-medium">{doctor.hp}</h3>
          </div>

          <div>
            <p className="text-sm text-gray-500">Nomor SIP</p>
            <h3 className="font-medium">{doctor.sip}</h3>
          </div>

          <div>
            <p className="text-sm text-gray-500">Nomor STR</p>
            <h3 className="font-medium">{doctor.str}</h3>
          </div>

          <div>
            <p className="text-sm text-gray-500">NIK</p>
            <h3 className="font-medium">{doctor.nik}</h3>
          </div>

          <div>
            <p className="text-sm text-gray-500">Jenis Kelamin</p>
            <h3 className="font-medium">{doctor.jenisKelamin}</h3>
          </div>

          <div>
            <p className="text-sm text-gray-500">Tanggal Lahir</p>
            <h3 className="font-medium">{doctor.tanggalLahir}</h3>
          </div>

          <div>
            <p className="text-sm text-gray-500">Spesialis</p>
            <h3 className="font-medium">{doctor.spesialis}</h3>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm text-gray-500">Alamat</p>
            <h3 className="font-medium">{doctor.alamat}</h3>
          </div>

        </div>

      </div>

      {/* Jadwal Praktik */}
      <div className="mt-10 rounded-xl border p-6">

        <h2 className="mb-6 text-xl font-semibold">
          Jadwal Praktik
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {doctor.jadwal.map((jadwal, index) => (
            <div
              key={index}
              className="rounded-lg bg-slate-100 px-4 py-3"
            >
              {jadwal}
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}