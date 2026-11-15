
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Pesanan = {
  id: string;
  nama: string;
  email: string;
  telepon: string;
  layanan: string;
  tanggal: string;
  waktu: string;
  alamat: string;
  harga: number;
  status: string;
};

const dataPesanan: Pesanan[] = [
  {
    id: "CH-001",
    nama: "Andi Pratama",
    email: "andi@gmail.com",
    telepon: "081234567890",
    layanan: "Cleaning Rumah",
    tanggal: "15 November 2026",
    waktu: "09:00 WIB",
    alamat: "Slawi, Tegal, Jawa Tengah",
    harga: 150000,
    status: "Menunggu",
  },
  {
    id: "CH-002",
    nama: "Siti Rahma",
    email: "siti@gmail.com",
    telepon: "082345678901",
    layanan: "Cleaning Apartemen",
    tanggal: "16 November 2026",
    waktu: "10:00 WIB",
    alamat: "Tegal, Jawa Tengah",
    harga: 200000,
    status: "Diproses",
  },
  {
    id: "CH-003",
    nama: "Budi Santoso",
    email: "budi@gmail.com",
    telepon: "083456789012",
    layanan: "Deep Cleaning",
    tanggal: "16 November 2026",
    waktu: "13:00 WIB",
    alamat: "Adwerna, Tegal",
    harga: 300000,
    status: "Selesai",
  },
  {
    id: "CH-004",
    nama: "Dewi Anggraini",
    email: "dewi@gmail.com",
    telepon: "084567890123",
    layanan: "Cleaning Kamar",
    tanggal: "17 November 2026",
    waktu: "09:00 WIB",
    alamat: "Slawi, Tegal",
    harga: 100000,
    status: "Menunggu",
  },
  {
    id: "CH-005",
    nama: "Rizky Maulana",
    email: "rizky@gmail.com",
    telepon: "085678901234",
    layanan: "Cleaning Rumah",
    tanggal: "18 November 2026",
    waktu: "11:00 WIB",
    alamat: "Tegal, Jawa Tengah",
    harga: 150000,
    status: "Diproses",
  },
  {
    id: "CH-006",
    nama: "Nadia Putri",
    email: "nadia@gmail.com",
    telepon: "086789012345",
    layanan: "Deep Cleaning",
    tanggal: "18 November 2026",
    waktu: "14:00 WIB",
    alamat: "Slawi, Tegal",
    harga: 300000,
    status: "Dibatalkan",
  },
];

const rupiah = (angka: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);

export default function InvoicePage() {
  const [pesanan, setPesanan] = useState<Pesanan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const ditemukan = dataPesanan.find(
      (item) => item.id === id
    );

    setPesanan(ditemukan || null);
    setLoading(false);
  }, []);

  function cetakInvoice() {
    window.print();
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F6EF]">
        Memuat invoice...
      </div>
    );
  }

  if (!pesanan) {
    return (
      <div className="min-h-screen bg-[#F7F6EF] flex items-center justify-center p-5">
        <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
          <h1 className="text-2xl font-bold text-[#294333]">
            Invoice Tidak Ditemukan
          </h1>
          <p className="text-gray-500 mt-2">
            ID pesanan tidak tersedia.
          </p>
          <Link
            href="/admin/pesanan"
            className="inline-block mt-5 bg-[#294333] text-white px-5 py-3 rounded-xl"
          >
            Kembali ke Pesanan
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F6EF] py-10 px-4">

      {/* TOMBOL */}
      <div className="max-w-4xl mx-auto flex flex-wrap justify-between gap-3 mb-6 no-print">
        <Link
          href={`/detail-pesanan?id=${pesanan.id}`}
          className="text-[#294333] font-semibold hover:underline"
        >
          ← Kembali ke Detail Pesanan
        </Link>

        <button
          onClick={cetakInvoice}
          className="bg-[#294333] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#456B50]"
        >
          🖨 Cetak / Simpan PDF
        </button>
      </div>

      {/* INVOICE */}
      <div
        id="invoice"
        className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl overflow-hidden print-invoice"
      >

        {/* HEADER INVOICE */}
        <div className="bg-[#294333] text-white p-8 sm:p-10">
          <div className="flex flex-wrap justify-between gap-6">

            <div>
              <h1 className="text-4xl font-bold tracking-wide">
                CleanHome
              </h1>
              <p className="text-green-100 mt-2">
                Home Cleaning Service
              </p>
              <p className="text-sm text-green-100 mt-4">
                Layanan kebersihan rumah terpercaya.
              </p>
            </div>

            <div className="sm:text-right">
              <h2 className="text-3xl font-bold tracking-widest">
                INVOICE
              </h2>
              <p className="text-green-100 mt-3">
                Nomor: {pesanan.id}
              </p>
              <p className="text-green-100 text-sm mt-1">
                Tanggal: {pesanan.tanggal}
              </p>
            </div>

          </div>
        </div>

        <div className="p-8 sm:p-10">

          {/* INFORMASI */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-10">

            <div>
              <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">
                Ditagihkan Kepada
              </p>

              <h3 className="text-xl font-bold text-[#294333]">
                {pesanan.nama}
              </h3>

              <p className="text-gray-600 text-sm mt-2">
                {pesanan.email}
              </p>

              <p className="text-gray-600 text-sm mt-1">
                {pesanan.telepon}
              </p>

              <p className="text-gray-600 text-sm mt-1">
                {pesanan.alamat}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">
                Informasi Layanan
              </p>

              <p className="text-sm text-gray-500">
                Jenis Layanan
              </p>

              <p className="font-semibold text-[#294333] mt-1">
                {pesanan.layanan}
              </p>

              <p className="text-sm text-gray-500 mt-4">
                Jadwal Layanan
              </p>

              <p className="font-semibold text-gray-800 mt-1">
                {pesanan.tanggal}
              </p>

              <p className="text-gray-600 text-sm mt-1">
                {pesanan.waktu}
              </p>
            </div>

          </div>

          {/* TABEL */}
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F1F3EC] text-[#294333]">
                  <th className="text-left px-5 py-4 rounded-l-lg">
                    Deskripsi
                  </th>
                  <th className="text-center px-5 py-4">
                    Jumlah
                  </th>
                  <th className="text-right px-5 py-4 rounded-r-lg">
                    Harga
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="px-5 py-6">
                    <p className="font-semibold text-gray-800">
                      {pesanan.layanan}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Jasa kebersihan CleanHome
                    </p>
                  </td>

                  <td className="text-center px-5 py-6">
                    1
                  </td>

                  <td className="text-right px-5 py-6 font-semibold whitespace-nowrap">
                    {rupiah(pesanan.harga)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* TOTAL */}
          <div className="flex justify-end">
            <div className="w-full sm:w-72 space-y-4">

              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>{rupiah(pesanan.harga)}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-500">
                <span>Biaya tambahan</span>
                <span>{rupiah(0)}</span>
              </div>

              <div className="border-t-2 border-[#294333] pt-4 flex justify-between items-center">
                <span className="font-bold text-[#294333]">
                  TOTAL
                </span>

                <span className="text-xl font-bold text-[#294333]">
                  {rupiah(pesanan.harga)}
                </span>
              </div>

            </div>
          </div>

          {/* STATUS */}
          <div className="mt-10 bg-[#F7F6EF] rounded-xl p-5">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">
              Status Pesanan
            </p>

            <p className="text-lg font-bold text-[#294333] mt-2">
              {pesanan.status}
            </p>
          </div>

          {/* FOOTER */}
          <div className="border-t border-gray-100 mt-10 pt-8 text-center">
            <h3 className="text-xl font-bold text-[#294333]">
              Terima Kasih!
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Terima kasih telah menggunakan layanan CleanHome.
            </p>

            <p className="text-xs text-gray-400 mt-5">
              CleanHome - Home Cleaning Service
            </p>
          </div>

        </div>
      </div>

      {/* PRINT CSS */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }

          body {
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .no-print {
            display: none !important;
          }

          main {
            background: white !important;
            padding: 0 !important;
          }

          .print-invoice {
            max-width: 100% !important;
            box-shadow: none !important;
            border-radius: 0 !important;
          }
        }
      `}</style>

    </main>
  );
}
