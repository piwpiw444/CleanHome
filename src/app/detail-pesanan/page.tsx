
"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const bookings = [
  {
    id: "CH-001",
    customer: "Andi Pratama",
    phone: "081234567890",
    service: "Pembersihan Rumah",
    date: "20 November 2026",
    time: "09.00 WIB",
    address: "Jl. Melati No. 12, Tegal",
    notes: "Mohon fokus membersihkan ruang tamu dan kamar tidur.",
    status: "Menunggu",
  },
  {
    id: "CH-002",
    customer: "Siti Amelia",
    phone: "081234567891",
    service: "Pembersihan Kos",
    date: "19 November 2026",
    time: "10.00 WIB",
    address: "Jl. Mawar No. 5, Tegal",
    notes: "Tolong bersihkan kamar dan kamar mandi.",
    status: "Diproses",
  },
  {
    id: "CH-003",
    customer: "Budi Santoso",
    phone: "081234567892",
    service: "Pembersihan Apartemen",
    date: "18 November 2026",
    time: "13.00 WIB",
    address: "Apartemen Tegal Residence",
    notes: "Pembersihan seluruh ruangan apartemen.",
    status: "Selesai",
  },
  {
    id: "CH-004",
    customer: "Dina Putri",
    phone: "081234567893",
    service: "Kebersihan Sehari-hari",
    date: "17 November 2026",
    time: "08.00 WIB",
    address: "Jl. Anggrek No. 8, Tegal",
    notes: "Pembersihan area dapur dan ruang keluarga.",
    status: "Menunggu",
  },
];

function DetailPesananContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const booking = bookings.find((item) => item.id === id);

  if (!booking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F8F2] px-6 text-center text-[#24382D]">
        <div>
          <h1 className="text-3xl font-bold">Pesanan Tidak Ditemukan</h1>
          <p className="mt-3 text-sm text-[#788078]">
            Data pesanan yang kamu cari tidak tersedia.
          </p>
          <a
            href="/admin"
            className="mt-6 inline-block rounded-lg bg-[#294333] px-6 py-3 text-sm font-semibold text-white hover:bg-[#456B50]"
          >
            Kembali ke Dashboard Admin
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F8F2] text-[#24382D]">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between border-b border-[#E5EDE1] bg-white px-6 py-5 md:px-16">
        <a href="/" className="text-2xl font-bold">
          Clean<span className="text-[#719477]">Home.</span>
        </a>

        <a
          href="/admin"
          className="text-sm font-medium text-[#456B50] hover:underline"
        >
          Kembali ke Dashboard
        </a>
      </nav>

      <section className="mx-auto max-w-5xl px-6 py-12">
        {/* HEADER */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#719477]">
            Informasi Pesanan
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Detail Pesanan
          </h1>

          <p className="mt-3 text-[#788078]">
            Informasi lengkap pemesanan layanan CleanHome.
          </p>
        </div>

        {/* DETAIL CARD */}
        <div className="rounded-2xl border border-[#E5EDE1] bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5EDE1] pb-6">
            <div>
              <p className="text-sm text-[#788078]">Nomor Pesanan</p>
              <h2 className="mt-1 text-xl font-bold">{booking.id}</h2>
            </div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                booking.status === "Selesai"
                  ? "bg-green-100 text-green-700"
                  : booking.status === "Diproses"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {booking.status}
            </span>
          </div>

          {/* CUSTOMER AND SERVICE INFORMATION */}
          <div className="grid gap-8 py-8 md:grid-cols-2">
            <div>
              <h3 className="mb-5 text-lg font-bold">
                Informasi Pelanggan
              </h3>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[#788078]">Nama Pelanggan</p>
                  <p className="mt-1 font-semibold">{booking.customer}</p>
                </div>

                <div>
                  <p className="text-sm text-[#788078]">Nomor Telepon</p>
                  <p className="mt-1 font-semibold">{booking.phone}</p>
                </div>

                <div>
                  <p className="text-sm text-[#788078]">Alamat</p>
                  <p className="mt-1 font-semibold">{booking.address}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-lg font-bold">
                Informasi Layanan
              </h3>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[#788078]">Jenis Layanan</p>
                  <p className="mt-1 font-semibold">{booking.service}</p>
                </div>

                <div>
                  <p className="text-sm text-[#788078]">Tanggal Pengerjaan</p>
                  <p className="mt-1 font-semibold">{booking.date}</p>
                </div>

                <div>
                  <p className="text-sm text-[#788078]">Waktu Pengerjaan</p>
                  <p className="mt-1 font-semibold">{booking.time}</p>
                </div>
              </div>
            </div>
          </div>

          {/* CUSTOMER NOTES */}
          <div className="rounded-xl bg-[#F8F8F2] p-5">
            <h3 className="font-bold">Catatan Pelanggan</h3>

            <p className="mt-2 text-sm leading-relaxed text-[#788078]">
              {booking.notes}
            </p>
          </div>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/admin"
              className="rounded-lg bg-[#294333] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#456B50]"
            >
              Kembali ke Dashboard
            </a>

            <a
              href="/"
              className="rounded-lg border border-[#719477] px-6 py-3 text-sm font-semibold text-[#456B50] transition hover:bg-[#E5EDE1]"
            >
              Kembali ke Beranda
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E5EDE1] px-6 py-6 text-center text-sm text-[#788078]">
        © 2026 CleanHome. All rights reserved.
      </footer>
    </main>
  );
}

export default function DetailPesananPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8F8F2] text-[#456B50]">
          Memuat detail pesanan...
        </div>
      }
    >
      <DetailPesananContent />
    </Suspense>
  );
}
