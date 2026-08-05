"use client";

import { useState } from "react";
import { Bell, Search, ChevronDown, LogOut, User, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import Link from "next/link";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Header({ sidebarOpen, setSidebarOpen }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="h-20 bg-white border-b flex items-center justify-between px-8">
      {/* Kiri */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-lg border p-2 hover:bg-gray-100 transition"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-slate-700">Dashboard Admin</h1>

          <p className="text-sm text-slate-500">
            Selamat datang di Sistem Informasi RSUD Pesawaran
          </p>
        </div>
      </div>

      {/* Kanan */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <Input className="w-64 pl-10" placeholder="Cari..." />
        </div>

        {/* Notifikasi */}
        <button className="rounded-lg p-2 hover:bg-gray-100 transition">
          <Bell size={22} />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 rounded-lg px-2 py-1 hover:bg-gray-100 transition"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-700 font-bold text-white">
              A
            </div>

            <div className="text-left">
              <h3 className="font-semibold">Admin</h3>
            </div>

            <ChevronDown size={18} />
          </button>

          {open && (
            <div className="absolute right-0 mt-3 w-56 overflow-hidden rounded-xl border bg-white shadow-lg z-50">
              <button
                onClick={async () => {
                  await fetch("/api/logout", {
                    method: "POST",
                  });

                  toast.success("Logout Berhasil", {
                    description:
                      "Anda telah keluar dari Sistem Informasi RSUD Pesawaran.",
                    duration: 2000,
                  });

                  setTimeout(() => {
                    window.location.href = "/";
                  }, 2000);
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
