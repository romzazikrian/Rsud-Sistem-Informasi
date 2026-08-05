"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AppointmentFormProps {
  appointment?: {
    pasien: string;
    dokter: string;
    poli: string;
    tanggal: string;
    jam: string;
    status: string;
    keluhan: string;
  };
}

export default function AppointmentForm({
  appointment,
}: AppointmentFormProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold">
        Form Appointment
      </h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        <div>
          <label className="mb-2 block">
            Nama Pasien
          </label>

          <Input
            defaultValue={appointment?.pasien}
            placeholder="Nama Pasien"
          />
        </div>

        <div>
          <label className="mb-2 block">
            Dokter
          </label>

          <Input
            defaultValue={appointment?.dokter}
            placeholder="Dokter"
          />
        </div>

        <div>
          <label className="mb-2 block">
            Poli
          </label>

          <Input
            defaultValue={appointment?.poli}
            placeholder="Poli"
          />
        </div>

        <div>
          <label className="mb-2 block">
            Tanggal
          </label>

          <Input
            type="date"
            defaultValue={appointment?.tanggal}
          />
        </div>

        <div>
          <label className="mb-2 block">
            Jam
          </label>

          <Input
            type="time"
            defaultValue={appointment?.jam}
          />
        </div>

        <div>
          <label className="mb-2 block">
            Status
          </label>

          <select
            defaultValue={appointment?.status}
            className="h-10 w-full rounded-md border px-3"
          >
            <option>Menunggu</option>
            <option>Selesai</option>
            <option>Dibatalkan</option>
          </select>
        </div>

        <div className="lg:col-span-2">
          <label className="mb-2 block">
            Keluhan
          </label>

          <textarea
            defaultValue={appointment?.keluhan}
            className="h-32 w-full rounded-md border p-3"
          />
        </div>

      </div>

      <div className="mt-8 flex justify-end gap-3">

        <Button variant="outline">
          Batal
        </Button>

        <Button className="bg-teal-700 hover:bg-teal-800">
          Simpan Perubahan
        </Button>

      </div>

    </div>
  );
}