"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PatientForm() {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold mb-6">
        Form Data Pasien
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Nomor Rekam Medis */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Nomor Rekam Medis
          </label>
          <Input placeholder="RM000001" />
        </div>

        {/* Nama */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Nama Lengkap
          </label>
          <Input placeholder="Masukkan nama pasien" />
        </div>

        {/* NIK */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            NIK
          </label>
          <Input placeholder="320xxxxxxxxxxxxx" />
        </div>

        {/* No HP */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Nomor HP
          </label>
          <Input placeholder="081234567890" />
        </div>

        {/* Jenis Kelamin */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Jenis Kelamin
          </label>

          <select className="w-full rounded-md border h-10 px-3">
            <option>Laki-laki</option>
            <option>Perempuan</option>
          </select>
        </div>

        {/* Golongan Darah */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Golongan Darah
          </label>

          <select className="w-full rounded-md border h-10 px-3">
            <option>A</option>
            <option>B</option>
            <option>AB</option>
            <option>O</option>
          </select>
        </div>

        {/* Tanggal Lahir */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Tanggal Lahir
          </label>

          <Input type="date" />
        </div>

        {/* BPJS */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Nomor BPJS
          </label>

          <Input placeholder="0001234567890" />
        </div>

        {/* Alamat */}
        <div className="lg:col-span-2">
          <label className="mb-2 block text-sm font-medium">
            Alamat
          </label>

          <textarea
            className="h-28 w-full rounded-md border p-3"
            placeholder="Masukkan alamat lengkap pasien..."
          />
        </div>

      </div>

      <div className="mt-8 flex justify-end gap-3">

        <Button variant="outline">
          Batal
        </Button>

        <Button className="bg-emerald-600 hover:bg-emerald-700">
          Simpan Pasien
        </Button>

      </div>

    </div>
  );
}