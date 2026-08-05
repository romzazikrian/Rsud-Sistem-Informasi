"use client";
import Image from "next/image";

import Link from "next/link";
import {
  LayoutDashboard,
  UserRoundCog,
  UserRound,
  CalendarCheck2,
  Building2,
  BedDouble,
  PillBottle,
  FileBarChart2,
} from "lucide-react";

const menus = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin",
  },
  {
    title: "Dokter",
    icon: UserRoundCog,
    href: "/admin/dokter",
  },
  {
    title: "Pasien",
    icon: UserRound,
    href: "/admin/pasien",
  },
  {
    title: "Appointment",
    icon: CalendarCheck2,
    href: "/admin/appointment",
  },
  {
    title: "Poli",
    icon: Building2,
    href: "/admin/poli",
  },
  {
    title: "Ruangan",
    icon: BedDouble,
    href: "/admin/ruangan",
  },
  {
    title: "Obat",
    icon: PillBottle,
    href: "/admin/obat",
  },
  {
    title: "Laporan",
    icon: FileBarChart2,
    href: "/admin/laporan",
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-teal-800 text-white min-h-screen">
      <div className="flex items-center gap-3 border-b border-teal-700 p-5">
        <Image
          src="/logo/logo.png"
          alt="Logo RSUD Pesawaran"
          width={50}
          height={50}
          className="rounded-full bg-white p-1"
        />

        <div>
          <h2 className="text-lg font-bold text-white">RSUD Pesawaran</h2>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {menus.map((menu) => (
          <Link
            key={menu.title}
            href={menu.href}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-700 transition"
          >
            <menu.icon size={20} />
            {menu.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
