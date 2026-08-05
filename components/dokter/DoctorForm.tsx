"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DoctorForm() {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold mb-6">
        Form Data Dokter
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Nama */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Nama Dokter
          </label>
          <Input placeholder="dr. Andi Saputra" />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Email
          </label>
          <Input placeholder="dokter@rsudpesawaran.go.id" />
        </div>

        {/* HP */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Nomor HP
          </label>
          <Input placeholder="081234567890" />
        </div>

        {/* SIP */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Nomor SIP
          </label>
          <Input placeholder="SIP-001" />
        </div>

        {/* NIK */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            NIK
          </label>
          <Input placeholder="320xxxxxxxxxxxxx" />
        </div>

        {/* STR */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Nomor STR
          </label>
          <Input placeholder="STR-001" />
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

        {/* Tanggal Lahir */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Tanggal Lahir
          </label>

          <Input type="date" />
        </div>

        {/* Spesialis */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Spesialis
          </label>

          <select className="w-full rounded-md border h-10 px-3">
            <option>Dokter Umum</option>
            <option>Dokter Anak</option>
            <option>Dokter Gigi</option>
            <option>Dokter Mata</option>
            <option>Dokter THT</option>
            <option>Dokter Bedah</option>
            <option>Dokter Penyakit Dalam</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Status
          </label>

          <select className="w-full rounded-md border h-10 px-3">
            <option>Aktif</option>
            <option>Nonaktif</option>
          </select>
        </div>

        {/* Alamat */}
        <div className="lg:col-span-2">
          <label className="mb-2 block text-sm font-medium">
            Alamat
          </label>

          <textarea
            className="w-full rounded-md border p-3 h-28"
            placeholder="Masukkan alamat lengkap dokter..."
          />
        </div>

        {/* Jadwal Praktik */}
        <div className="lg:col-span-2">
          <label className="mb-2 block text-sm font-medium">
            Jadwal Praktik
          </label>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <Input placeholder="Senin" />
            <Input placeholder="08.00 - 15.00" />

            <Input placeholder="Selasa" />
            <Input placeholder="08.00 - 15.00" />

            <Input placeholder="Rabu" />
            <Input placeholder="08.00 - 15.00" />

            <Input placeholder="Kamis" />
            <Input placeholder="08.00 - 15.00" />

          </div>
        </div>

        {/* Upload Foto */}
        <div className="lg:col-span-2">
          <label className="mb-2 block text-sm font-medium">
            Foto Dokter
          </label>

          <div className="mt-2 flex items-center gap-6">

            <div className="flex h-32 w-32 items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
              <span className="text-sm text-gray-400">
                Preview
              </span>
            </div>

            <div className="flex flex-col gap-3">

              <Input type="file" />

              <p className="text-xs text-gray-500">
                Format: JPG, PNG • Maksimal 2 MB
              </p>

            </div>

          </div>
        </div>

      </div>

      <div className="mt-8 flex justify-end gap-3">

        <Button variant="outline">
          Batal
        </Button>

        <Button className="bg-emerald-600 hover:bg-emerald-700">
          Simpan Dokter
        </Button>

      </div>

    </div>
  );
}