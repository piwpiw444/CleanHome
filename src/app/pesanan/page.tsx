"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as XLSX from "xlsx";
import { supabase } from "@/lib/supabase";

type Booking = {
  id: number;
  nama_pelanggan: string;
  nomor_hp: string;
  nama_layanan: string | null;
  alamat: string;
  tanggal: string;
  waktu: string;
  catatan: string | null;
  total_harga: number;
  order_id: string | null;
  invoice_no: string | null;
  payment_status: string | null;
  payment_method: string | null;
  created_at: string;
};

type Filter = "semua" | "berhasil" | "pending" | "gagal";

const rupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value || 0);

const tanggalIndonesia = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

function statusPesanan(status: string | null) {
  const value = (status || "pending").toLowerCase();

  if (["settlement", "capture", "paid", "success"].includes(value)) {
    return {
      label: "Berhasil",
      warna: "bg-green-100 text-green-700",
      kategori: "berhasil",
    };
  }

  if (["failed", "deny", "expire", "cancel"].includes(value)) {
    return {
      label: "Gagal",
      warna: "bg-red-100 text-red-700",
      kategori: "gagal",
    };
  }

  return {
    label: "Pending",
    warna: "bg-yellow-100 text-yellow-700",
    kategori: "pending",
  };
}

export default function PesananPage() {
  const [orders, setOrders] = useState<Booking[]>([]);
  const [selected, setSelected] = useState<Booking | null>(null);
  const [filter, setFilter] = useState<Filter>("semua");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    ambilPesanan();
  }, []);

  async function ambilPesanan() {
    setLoading(true);
    setErrorMessage("");

    try {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError || !sessionData.session) {
        throw new Error("Silakan login terlebih dahulu.");
      }

      const user = sessionData.session.user;

      const { data, error } = await supabase
        .from("bookings")
        .select(
          "id, nama_pelanggan, nomor_hp, nama_layanan, alamat, tanggal, waktu, catatan, total_harga, order_id, invoice_no, payment_status, payment_method, created_at"
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setOrders((data || []) as Booking[]);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Gagal mengambil riwayat pesanan."
      );
    } finally {
      setLoading(false);
    }
  }

  const berhasil = orders.filter(
    (item) => statusPesanan(item.payment_status).kategori === "berhasil"
  ).length;

  const gagal = orders.filter(
    (item) => statusPesanan(item.payment_status).kategori === "gagal"
  ).length;

  const pending = orders.filter(
    (item) => statusPesanan(item.payment_status).kategori === "pending"
  ).length;

  const filteredOrders = orders.filter((item) => {
    if (filter === "semua") return true;
    return statusPesanan(item.payment_status).kategori === filter;
  });

  function cetakInvoice() {
    if (!selected) return;
    window.print();
  }

  function eksporExcel() {
    const dataExcel = orders.map((item) => ({
      "Nomor Invoice": item.invoice_no || `INV-${item.id}`,
      "Nomor Pesanan": item.order_id || `CH-${item.id}`,
      "Nama Pelanggan": item.nama_pelanggan,
      "Nomor HP": item.nomor_hp,
      "Layanan": item.nama_layanan || "Layanan CleanHome",
      "Alamat": item.alamat,
      "Tanggal": item.tanggal,
      "Waktu": item.waktu,
      "Total Harga": item.total_harga,
      "Metode Pembayaran": item.payment_method || "-",
      "Status Pembayaran": statusPesanan(item.payment_status).label,
      "Catatan": item.catatan || "-",
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataExcel);
    worksheet["!cols"] = [
      { wch: 22 },
      { wch: 25 },
      { wch: 25 },
      { wch: 18 },
      { wch: 25 },
      { wch: 35 },
      { wch: 18 },
      { wch: 12 },
      { wch: 18 },
      { wch: 20 },
      { wch: 20 },
      { wch: 30 },
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Riwayat Pesanan");

    XLSX.writeFile(
      workbook,
      `Riwayat_Pesanan_CleanHome_${new Date().toISOString().slice(0, 10)}.xlsx`
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F8F2] text-[#24382D]">
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden !important;
          }

          #invoice-print,
          #invoice-print * {
            visibility: visible !important;
          }

          #invoice-print {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 30px;
            background: white !important;
            color: black !important;
          }

          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="no-print border-b border-[#E8EDE5] bg-white px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-bold">
            Clean<span className="text-[#719477]">Home.</span>
          </Link>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <Link href="/dashboard" className="text-[#788078] hover:text-[#456B50]">
              Dashboard
            </Link>
            <Link href="/booking" className="text-[#788078] hover:text-[#456B50]">
              Booking
            </Link>
            <Link href="/pesanan" className="font-bold text-[#456B50]">
              Pesanan
            </Link>
            <button
              onClick={async () => {
                await supabase.auth.signOut();
                window.location.href = "/login";
              }}
              className="text-[#788078] hover:text-red-600"
            >
              Keluar
            </button>
          </div>
        </div>
      </nav>

      <section className="no-print mx-auto max-w-6xl px-6 py-10 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-widest text-[#719477]">
              TRANSAKSI PELANGGAN
            </p>
            <h1 className="mt-2 text-3xl font-bold">
              Riwayat Pesanan
            </h1>
            <p className="mt-2 text-sm text-[#788078]">
              Semua pesanan, status pembayaran, dan bukti transaksi kamu.
            </p>
          </div>

          <button
            onClick={eksporExcel}
            disabled={orders.length === 0 || loading}
            className="rounded-lg bg-[#294333] px-5 py-3 text-sm font-semibold text-white hover:bg-[#456B50] disabled:cursor-not-allowed disabled:opacity-50"
          >
            ↓ Export Excel
          </button>
        </div>

        {errorMessage && (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {/* SUMMARY */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: "Total Pesanan", value: orders.length, color: "text-[#24382D]" },
            { label: "Berhasil", value: berhasil, color: "text-green-600" },
            { label: "Pending", value: pending, color: "text-yellow-600" },
            { label: "Gagal", value: gagal, color: "text-red-600" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className={`mt-2 text-2xl font-bold ${item.color}`}>
                {loading ? "..." : item.value}
              </p>
            </div>
          ))}
        </div>

        {/* FILTER */}
        <div className="mt-8 flex flex-wrap gap-3">
          {[
            { value: "semua", label: "Semua" },
            { value: "berhasil", label: "Berhasil" },
            { value: "pending", label: "Pending" },
            { value: "gagal", label: "Gagal" },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value as Filter)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                filter === item.value
                  ? "bg-[#294333] text-white"
                  : "border border-[#DCE5D9] bg-white text-[#456B50]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ORDER LIST */}
        <div className="mt-6 space-y-4">
          {loading ? (
            <div className="rounded-xl bg-white p-10 text-center text-gray-500">
              Memuat riwayat pesanan...
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="rounded-xl bg-white p-10 text-center">
              <h2 className="text-xl font-bold">Belum Ada Pesanan</h2>
              <p className="mt-2 text-sm text-gray-500">
                Belum ada transaksi pada kategori ini.
              </p>
              <Link
                href="/booking"
                className="mt-5 inline-block rounded-lg bg-[#294333] px-6 py-3 text-sm font-semibold text-white"
              >
                Buat Pesanan
              </Link>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const status = statusPesanan(order.payment_status);

              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#E8EDE5] bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <p className="text-xs text-gray-500">
                        {order.invoice_no || `INV-${order.id}`}
                      </p>
                      <h3 className="mt-2 text-lg font-bold">
                        {order.nama_layanan || "Layanan CleanHome"}
                      </h3>
                      <p className="mt-2 text-sm text-gray-500">
                        {tanggalIndonesia(order.tanggal)} · {order.waktu}
                      </p>
                      <p className="mt-2 font-bold text-[#456B50]">
                        {rupiah(order.total_harga)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`rounded-full px-4 py-2 text-xs font-semibold ${status.warna}`}>
                        {status.label}
                      </span>
                      <button
                        onClick={() => setSelected(order)}
                        className="rounded-lg bg-[#294333] px-5 py-3 text-sm font-semibold text-white hover:bg-[#456B50]"
                      >
                        Lihat Struk / Invoice
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <button
          onClick={ambilPesanan}
          className="mt-6 text-sm font-semibold text-[#456B50] underline"
        >
          Perbarui Riwayat
        </button>
      </section>

      {/* INVOICE / RECEIPT */}
      {selected && (
        <section
          id="invoice-print"
          className="mx-auto my-8 max-w-3xl rounded-2xl bg-white p-8 shadow-sm md:p-10"
        >
          <div className="flex items-start justify-between gap-4 border-b border-gray-200 pb-6">
            <div>
              <h2 className="text-3xl font-bold text-[#294333]">
                CleanHome.
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Layanan Kebersihan Profesional
              </p>
            </div>
            <div className="text-right">
              <h3 className="text-xl font-bold text-gray-800">
                INVOICE
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {selected.invoice_no || `INV-${selected.id}`}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase text-gray-400">
                Informasi Pelanggan
              </p>
              <p className="mt-2 font-bold text-gray-800">
                {selected.nama_pelanggan}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {selected.nomor_hp}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {selected.alamat}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-xs font-semibold uppercase text-gray-400">
                Informasi Pesanan
              </p>
              <p className="mt-2 text-sm text-gray-700">
                Nomor Pesanan: {selected.order_id || `CH-${selected.id}`}
              </p>
              <p className="mt-1 text-sm text-gray-700">
                Tanggal: {tanggalIndonesia(selected.tanggal)}
              </p>
              <p className="mt-1 text-sm text-gray-700">
                Waktu: {selected.waktu}
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4">Deskripsi Layanan</th>
                  <th className="p-4 text-right">Harga</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 text-gray-700">
                    {selected.nama_layanan || "Layanan CleanHome"}
                  </td>
                  <td className="p-4 text-right font-semibold text-gray-800">
                    {rupiah(selected.total_harga)}
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="border-t border-gray-200">
                  <td className="p-4 font-bold text-gray-800">
                    Total Pembayaran
                  </td>
                  <td className="p-4 text-right text-lg font-bold text-[#456B50]">
                    {rupiah(selected.total_harga)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-6 rounded-xl bg-gray-50 p-5">
            <p className="text-sm text-gray-500">Status Pembayaran</p>
            <p className="mt-1 font-bold text-gray-800">
              {statusPesanan(selected.payment_status).label}
            </p>
            <p className="mt-4 text-xs leading-5 text-gray-500">
              Bukti transaksi CleanHome. Status pembayaran mengikuti
              konfirmasi transaksi dari penyedia pembayaran.
            </p>
          </div>

          {selected.catatan && (
            <div className="mt-5">
              <p className="text-sm font-semibold text-gray-700">
                Catatan Pesanan
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {selected.catatan}
              </p>
            </div>
          )}

          <div className="mt-10 border-t border-gray-200 pt-5 text-center text-xs text-gray-400">
            Terima kasih telah menggunakan layanan CleanHome.
          </div>

          <div className="no-print mt-8 flex flex-wrap gap-3">
            <button
              onClick={cetakInvoice}
              className="rounded-lg bg-[#294333] px-6 py-3 text-sm font-semibold text-white"
            >
              Cetak Struk / Simpan PDF
            </button>
            <button
              onClick={() => setSelected(null)}
              className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600"
            >
              Tutup
            </button>
          </div>
        </section>
      )}
    </main>
  );
}