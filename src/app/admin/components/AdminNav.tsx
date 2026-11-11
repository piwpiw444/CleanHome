
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav() {
  const pathname = usePathname();

  const menus = [
    { name: "Dashboard", href: "/admin" },
    { name: "Pelanggan", href: "/admin/pelanggan" },
    { name: "Manajemen Layanan", href: "/admin/layanan" },
    { name: "Laporan", href: "/admin/laporan" },
  ];

  return (
    <nav className="bg-white px-6 py-5 shadow-sm md:px-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
        <Link href="/" className="text-2xl font-bold text-[#24382D]">
          Clean<span className="text-[#719477]">Home.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {menus.map((menu) => {
            const active = pathname === menu.href;

            return (
              <Link
                key={menu.href}
                href={menu.href}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#294333] text-white"
                    : "text-[#788078] hover:bg-[#E5EDE1] hover:text-[#456B50]"
                }`}
              >
                {menu.name}
              </Link>
            );
          })}

          <Link
            href="/"
            className="rounded-lg px-4 py-2 text-sm font-medium text-[#788078] hover:text-[#456B50]"
          >
            Keluar
          </Link>
        </div>
      </div>
    </nav>
  );
}
