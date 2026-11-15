
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Status = "Menunggu" | "Diproses" | "Selesai" | "Dibatalkan";

type Pesanan = {
  id: string;
  nama: string;
  layanan: string;
  tanggal: string;
  alamat: string;
  harga: number;
  status: Status;
};

const dataAwal: Pesanan[] = [
  {
    id: "CH-001",
    nama: "Andi Pratama",
    layanan: "Cleaning Rumah",
    tanggal: "15 November 2026",
    alamat: "Slawi, Tegal",
    harga: 150000,
    status: "Menunggu",
  },
  {
    id: "CH-002",
    nama: "Siti Rahma",
    layanan: "Cleaning Apartemen",
    tanggal: "16 November 2026",
    alamat: "Tegal",
    harga: 200000,
    status: "Diproses",
  },
  {
    id: "CH-003",
    nama: "Budi Santoso",
    layanan: "Deep Cleaning",
    tanggal: "16 November 2026",
    alamat: "Adwerna, Tegal",
    harga: 300000,
    status: "Selesai",
  },
  {
    id: "CH-004",
    nama: "Dewi Anggraini",
    layanan: "Cleaning Kamar",
    tanggal: "17 November 2026",
    alamat: "Slawi, Tegal",
    harga: 100000,
    status: "Menunggu",
  },
  {
    id: "CH-005",
    nama: "Rizky Maulana",
    layanan: "Cleaning Rumah",
    tanggal: "18 November 2026",
    alamat: "Tegal",
    harga: 150000,
    status: "Diproses",
  },
  {
    id: "CH-006",
    nama: "Nadia Putri",
    layanan: "Deep Cleaning",
    tanggal: "18 November 2026",
    alamat: "Slawi, Tegal",
    harga: 300000,
    status: "Dibatalkan",
  },
];

const formatRupiah = (angka: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);

const statusStyle: Record<Status, string> = {
  Menunggu: "bg-amber-100 text-amber-700",
  Diproses: "bg-blue-100 text-blue-700",
  Selesai: "bg-green-100 text-green-700",
  Dibatalkan: "bg-red-100 text-red-700",
};

export default function KelolaPesanan() {
  const [pesanan, setPesanan] = useState(dataAwal);
  const [pencarian, setPencarian] = useState("");
  const [filter, setFilter] = useState("Semua");

  const total = pesanan.length;

  const jumlah = (status: Status) =>
    pesanan.filter((p) => p.status === status).length;

  const hasilFilter = useMemo(() => {
    return pesanan.filter((p) => {
      const cocokCari =
        p.nama.toLowerCase().includes(pencarian.toLowerCase()) ||
        p.id.toLowerCase().includes(pencarian.toLowerCase());

      const cocokStatus =
        filter === "Semua" || p.status === filter;

      return cocokCari && cocokStatus;
    });
  }, [pesanan, pencarian, filter]);

  function ubahStatus(id: string, status: Status) {
    setPesanan((sebelumnya) =>
      sebelumnya.map((p) =>
        p.id === id ? { ...p, status } : p
      )
    );
  }

  function batalkanPesanan(id: string) {
    const yakin = window.confirm(
      "Apakah kamu yakin ingin membatalkan pesanan ini?"
    );

    if (!yakin) return;

    ubahStatus(id, "Dibatalkan");
  }

  return (
    <main className="min-h-screen bg-[#F7F6EF]">

      {/* HEADER */}
      <header className="bg-[#294333] text-white px-6 py-5 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/admin" className="text-sm text-green-200 hover:text-white">
              ← Kembali ke Dashboard
            </Link>
            <h1 className="text-2xl font-bold mt-2">
              Kelola Pesanan
            </h1>
            <p className="text-sm text-green-100 mt-1">
              Kelola seluruh pesanan pelanggan CleanHome
            </p>
          </div>

          <div className="text-sm bg-white/10 px-4 py-2 rounded-xl">
            Admin CleanHome
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 py-8">

        {/* STATISTIK */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          {[
            { nama: "Total Pesanan", nilai: total, warna: "text-[#294333]" },
            { nama: "Menunggu", nilai: jumlah("Menunggu"), warna: "text-amber-600" },
            { nama: "Diproses", nilai: jumlah("Diproses"), warna: "text-blue-600" },
            { nama: "Selesai", nilai: jumlah("Selesai"), warna: "text-green-700" },
          ].map((item) => (
            <div
              key={item.nama}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8E5D9]"
            >
              <p className="text-sm text-gray-500">{item.nama}</p>
              <h2 className={`text-3xl font-bold mt-3 ${item.warna}`}>
                {item.nilai}
              </h2>
            </div>
          ))}

        </div>

        {/* TABEL PESANAN */}
        <section className="bg-white rounded-2xl shadow-sm border border-[#E8E5D9] overflow-hidden">

          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-[#294333]">
              Daftar Pesanan
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Pantau dan perbarui status pesanan pelanggan.
            </p>

            <div className="flex flex-col md:flex-row gap-3 mt-5">

              <input
                type="text"
                placeholder="Cari nama pelanggan atau ID pesanan..."
                value={pencarian}
                onChange={(e) => setPencarian(e.target.value)}
                className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#456B50]"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#456B50] bg-white"
              >
                <option value="Semua">Semua Status</option>
                <option value="Menunggu">Menunggu</option>
                <option value="Diproses">Diproses</option>
                <option value="Selesai">Selesai</option>
                <option value="Dibatalkan">Dibatalkan</option>
              </select>

            </div>
          </div>

          {/* TABEL */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">

              <thead className="bg-[#F4F5EF] text-[#294333]">
                <tr>
                  <th className="px-6 py-4">ID Pesanan</th>
                  <th className="px-6 py-4">Pelanggan</th>
                  <th className="px-6 py-4">Layanan</th>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4">Harga</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {hasilFilter.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAFAF6]">

                    <td className="px-6 py-5 font-semibold text-[#294333]">
                      {item.id}
                    </td>

                    <td className="px-6 py-5">
                      <p className="font-semibold text-gray-800">
                        {item.nama}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {item.alamat}
                      </p>
                    </td>

                    <td className="px-6 py-5 text-gray-600">
                      {item.layanan}
                    </td>

                    <td className="px-6 py-5 text-gray-600 whitespace-nowrap">
                      {item.tanggal}
                    </td>

                    <td className="px-6 py-5 font-medium text-gray-700 whitespace-nowrap">
                      {formatRupiah(item.harga)}
                    </td>

                    <td className="px-6 py-5">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${statusStyle[item.status]}`}>
                        {item.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-2 min-w-[135px]">

                        <select
                          value={item.status}
                          onChange={(e) =>
                            ubahStatus(item.id, e.target.value as Status)
                          }
                          className="border border-gray-200 rounded-lg px-2 py-2 text-xs outline-none focus:border-[#456B50]"
                        >
                          <option value="Menunggu">Menunggu</option>
                          <option value="Diproses">Diproses</option>
                          <option value="Selesai">Selesai</option>
                          <option value="Dibatalkan">Dibatalkan</option>
                        </select>

                        <Link
                          href={`/detail-pesanan?id=${item.id}`}
                          className="text-center bg-[#294333] text-white px-3 py-2 rounded-lg text-xs hover:bg-[#456B50]"
                        >
                          Detail
                        </Link>

                        {item.status !== "Selesai" &&
                         item.status !== "Dibatalkan" && (
                          <button
                            onClick={() => batalkanPesanan(item.id)}
                            className="text-red-600 border border-red-200 px-3 py-2 rounded-lg text-xs hover:bg-red-50"
                          >
                            Batalkan
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}

                {hasilFilter.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-gray-400">
                      Pesanan tidak ditemukan.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          <div className="p-5 text-sm text-gray-500 border-t border-gray-100">
            Menampilkan {hasilFilter.length} dari {total} pesanan.
          </div>

        </section>

        <p className="text-center text-xs text-gray-400 mt-8">
          © 2026 CleanHome. Admin Management System.
        </p>

      </div>
    </main>
  );
}
