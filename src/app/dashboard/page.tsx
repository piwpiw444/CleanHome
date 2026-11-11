
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [nama, setNama] = useState("Pelanggan");
  const [email, setEmail] = useState("-");
  const [total, setTotal] = useState(0);
  const [berhasil, setBerhasil] = useState(0);
  const [pending, setPending] = useState(0);
  const [gagal, setGagal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ambilDashboard();
  }, []);

  async function ambilDashboard() {
    setLoading(true);

    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;

    if (!user) {
      window.location.href = "/login";
      return;
    }

    setNama(
      user.user_metadata?.nama ||
      user.user_metadata?.name ||
      user.email ||
      "Pelanggan"
    );
    setEmail(user.email || "-");

    const { data, error } = await supabase
      .from("bookings")
      .select("payment_status")
      .eq("user_id", user.id);

    if (!error && data) {
      const statuses = data.map((item) =>
        (item.payment_status || "pending").toLowerCase()
      );

      const sukses = statuses.filter((status) =>
        ["settlement", "capture", "paid", "success"].includes(status)
      ).length;

      const gagalCount = statuses.filter((status) =>
        ["failed", "deny", "expire", "cancel"].includes(status)
      ).length;

      setTotal(data.length);
      setBerhasil(sukses);
      setGagal(gagalCount);
      setPending(data.length - sukses - gagalCount);
    }

    setLoading(false);
  }

  async function keluar() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  return (
    <main className="min-h-screen bg-[#F8F8F2] text-[#24382D]">
      <nav className="border-b border-[#E8EDE5] bg-white px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-bold">
            Clean<span className="text-[#719477]">Home.</span>
          </Link>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <Link href="/dashboard" className="font-semibold text-[#456B50]">
              Dashboard
            </Link>
            <Link href="/booking" className="text-[#788078] hover:text-[#456B50]">
              Booking
            </Link>
            <Link href="/pesanan" className="font-semibold text-[#456B50] hover:text-[#24382D]">
              Pesanan
            </Link>
            <button onClick={keluar} className="text-[#788078] hover:text-red-600">
              Keluar
            </button>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-6 py-10 md:px-12">
        <section>
          <p className="text-sm font-semibold tracking-widest text-[#719477]">
            DASHBOARD PELANGGAN
          </p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Selamat Datang, {nama}!
          </h1>
          <p className="mt-3 text-sm text-[#788078]">
            Kelola akun dan pemesanan layanan kebersihan Anda.
          </p>
        </section>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Pesanan", value: total, color: "text-[#24382D]" },
            { label: "Berhasil", value: berhasil, color: "text-green-600" },
            { label: "Pending", value: pending, color: "text-yellow-600" },
            { label: "Gagal", value: gagal, color: "text-red-600" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-white p-7 shadow-sm">
              <p className="text-sm text-[#788078]">{item.label}</p>
              <h2 className={`mt-3 text-3xl font-bold ${item.color}`}>
                {loading ? "..." : item.value}
              </h2>
              <p className="mt-2 text-xs text-[#719477]">
                Ringkasan pemesanan
              </p>
            </div>
          ))}
        </section>

        <section className="mt-10 rounded-2xl bg-[#294333] p-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              Butuh layanan kebersihan?
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Pesan layanan sesuai kebutuhan Anda.
            </p>
          </div>
          <Link
            href="/booking"
            className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#294333] hover:bg-[#E5EDE1] md:mt-0"
          >
            Buat Pesanan →
          </Link>
        </section>

        <section className="mt-10 rounded-2xl bg-white p-7 shadow-sm">
          <h2 className="text-xl font-bold">Informasi Akun</h2>
          <div className="mt-5 grid gap-5 text-sm sm:grid-cols-2">
            <div>
              <p className="text-[#788078]">Nama Pelanggan</p>
              <p className="mt-1 font-semibold">{nama}</p>
            </div>
            <div>
              <p className="text-[#788078]">Email</p>
              <p className="mt-1 font-semibold">{email}</p>
            </div>
          </div>
        </section>

        <div className="mt-8 text-center">
          <Link
            href="/pesanan"
            className="inline-block rounded-lg bg-[#294333] px-7 py-3 text-sm font-semibold text-white"
          >
            Buka Riwayat Pesanan →
          </Link>
        </div>
      </div>

      <footer className="mt-12 bg-[#294333] px-6 py-8 text-center text-sm text-white/60">
        © 2026 CleanHome. All rights reserved.
      </footer>
    </main>
  );
}
