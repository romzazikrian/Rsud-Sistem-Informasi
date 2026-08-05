"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function DoctorModal() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button>+ Tambah Dokter</Button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Tambah Dokter</DialogTitle>
        </DialogHeader>

        <p>Halo Dunia</p>
      </DialogContent>
    </Dialog>
  );
}