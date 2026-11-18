
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const services = [
  { name: "Pembersihan Rumah", price: 150000 },
  { name: "Pembersihan Kos", price: 75000 },
  { name: "Pembersihan Apartemen", price: 125000 },
  { name: "Kebersihan Sehari-hari", price: 100000 },
];

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

type DemoSession = {
  nama: string;
  email: string;
  nomorHp?: string;
  role: "admin" | "pelanggan";
};

export default function BookingPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    address: "",
    date: "",
    time: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [serviceLocked, setServiceLocked] = useState(false);
  const [session, setSession] = useState<DemoSession | null>(null);

  // Memeriksa sesi login demo
  useEffect(() => {
    const savedSession = localStorage.getItem("cleanhome_demo_session");

    if (!savedSession) {
      router.replace("/login?next=/booking");
      return;
    }

    try {
      const parsedSession: DemoSession = JSON.parse(savedSession);

      if (parsedSession.role !== "pelanggan") {
        router.replace("/");
        return;
      }

      setSession(parsedSession);

      setForm((prev) => ({
        ...prev,
        name: parsedSession.nama || "",
        phone: parsedSession.nomorHp || "",
      }));
    } catch {
      localStorage.removeItem("cleanhome_demo_session");
      router.replace("/login?next=/booking");
    }
  }, [router]);

  // Membaca layanan dari halaman Beranda
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const layanan = params.get("layanan");

    if (layanan) {
      const matchedService = services.find(
        (item) => item.name === layanan
      );

      if (matchedService) {
        setForm((prev) => ({
          ...prev,
          service: matchedService.name,
        }));

        setServiceLocked(true);
      }
    }
  }, []);

  const selectedService = services.find(
    (item) => item.name === form.service
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrorMessage("");
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!selectedService) {
      setErrorMessage("Silakan pilih layanan terlebih dahulu.");
      return;
    }

    const savedSession = localStorage.getItem(
      "cleanhome_demo_session"
    );

    if (!savedSession) {
      router.replace("/login?next=/booking");
      return;
    }

    let currentSession: DemoSession;

    try {
      currentSession = JSON.parse(savedSession);

      if (currentSession.role !== "pelanggan") {
        router.replace("/");
        return;
      }
    } catch {
      localStorage.removeItem("cleanhome_demo_session");
      router.replace("/login?next=/booking");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/payment/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Gagal membuat pembayaran."
        );
      }

      if (!result.redirect_url || !result.orderId) {
        throw new Error("Data pembayaran tidak lengkap.");
      }

      // Data pesanan untuk demo
      const newBooking = {
        id: result.orderId,
        orderId: result.orderId,
        invoiceNo: result.invoiceNo,

        nama: form.name,
        customer: form.name,
        email: currentSession.email,
        telepon: form.phone,
        phone: form.phone,

        layanan: form.service,
        service: form.service,

        alamat: form.address,
        address: form.address,

        tanggal: form.date,
        date: form.date,

        waktu: form.time,
        time: form.time,

        catatan: form.notes,
        notes: form.notes,

        harga: result.totalHarga || selectedService.price,
        totalHarga: result.totalHarga || selectedService.price,

        status: "Menunggu",
        paymentStatus: "pending",

        createdAt: new Date().toISOString(),
      };

      // Simpan ke localStorage
      const savedBookings = JSON.parse(
        localStorage.getItem("cleanhome_demo_bookings") || "[]"
      );

      savedBookings.unshift(newBooking);

      localStorage.setItem(
        "cleanhome_demo_bookings",
        JSON.stringify(savedBookings)
      );

      // Arahkan pelanggan ke Midtrans Sandbox
      window.location.href = result.redirect_url;
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan. Silakan coba lagi."
      );

      setLoading(false);
    }
  };

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F8F2]">
        <p className="text-sm text-[#456B50]">
          Memeriksa sesi login...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F8F2]">

      {/* NAVBAR */}
      <nav className="bg-white px-6 py-5 shadow-sm md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold text-[#24382D]"
          >
            Clean<span className="text-[#719477]">Home.</span>
          </Link>

          <Link
            href="/"
            className="text-sm font-medium text-[#456B50] hover:text-[#24382D]"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </nav>

      {/* SECTION BOOKING */}
      <section className="mx-auto max-w-6xl px-6 py-12 md:px-12">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#719477]">
            Pemesanan Layanan
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#24382D] md:text-4xl">
            Pesan Layanan Kebersihan
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#788078]">
            Lengkapi informasi berikut untuk melakukan pemesanan
            layanan kebersihan CleanHome.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">

          {/* FORM PEMESANAN */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-6 shadow-sm md:p-8"
          >
            <h2 className="mb-6 text-xl font-bold text-[#24382D]">
              Informasi Pemesanan
            </h2>

            <div className="space-y-5">

              {/* NAMA */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#456B50]">
                  Nama Lengkap
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  required
                  className="w-full rounded-lg border border-[#E5EDE1] px-4 py-3 text-sm outline-none transition focus:border-[#719477]"
                />
              </div>

              {/* NOMOR TELEPON */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#456B50]">
                  Nomor Telepon
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890"
                  pattern="[0-9]{10,15}"
                  title="Masukkan nomor telepon 10 sampai 15 digit."
                  required
                  className="w-full rounded-lg border border-[#E5EDE1] px-4 py-3 text-sm outline-none transition focus:border-[#719477]"
                />
              </div>

              {/* PILIH LAYANAN */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#456B50]">
                  Layanan yang Dipesan
                </label>

                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  disabled={serviceLocked}
                  className="w-full rounded-lg border border-[#E5EDE1] bg-white px-4 py-3 text-sm text-[#456B50] outline-none transition focus:border-[#719477] disabled:cursor-not-allowed disabled:bg-[#E8EDE5] disabled:opacity-100"
                >
                  <option value="">
                    Pilih layanan kebersihan
                  </option>

                  {services.map((service) => (
                    <option
                      key={service.name}
                      value={service.name}
                    >
                      {service.name}
                    </option>
                  ))}
                </select>

                {serviceLocked && (
                  <p className="mt-2 text-xs text-[#719477]">
                    ✓ Layanan otomatis dipilih dari halaman Beranda.
                  </p>
                )}
              </div>

              {/* ALAMAT */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#456B50]">
                  Alamat Lengkap
                </label>

                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Masukkan alamat lokasi pembersihan"
                  rows={3}
                  required
                  className="w-full resize-none rounded-lg border border-[#E5EDE1] px-4 py-3 text-sm outline-none transition focus:border-[#719477]"
                />
              </div>

              {/* TANGGAL DAN WAKTU */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#456B50]">
                    Tanggal
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="w-full rounded-lg border border-[#E5EDE1] px-4 py-3 text-sm text-[#456B50] outline-none focus:border-[#719477]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#456B50]">
                    Waktu
                  </label>

                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-[#E5EDE1] px-4 py-3 text-sm text-[#456B50] outline-none focus:border-[#719477]"
                  />
                </div>
              </div>

              {/* CATATAN */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#456B50]">
                  Catatan Tambahan
                </label>

                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Tambahkan catatan jika diperlukan"
                  rows={3}
                  className="w-full resize-none rounded-lg border border-[#E5EDE1] px-4 py-3 text-sm outline-none transition focus:border-[#719477]"
                />
              </div>
            </div>

            {/* PESAN ERROR */}
            {errorMessage && (
              <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            {/* TOMBOL BAYAR */}
            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full rounded-lg bg-[#294333] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#456B50] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Menyiapkan Pembayaran..."
                : "Bayar Sekarang"}
            </button>

            <p className="mt-3 text-center text-xs text-[#788078]">
              Pembayaran diproses melalui Midtrans Sandbox.
            </p>
          </form>

          {/* RINGKASAN PESANAN */}
          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm md:p-7">
            <h2 className="text-xl font-bold text-[#24382D]">
              Ringkasan Pesanan
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#788078]">
              Periksa layanan dan estimasi biaya sebelum melakukan
              pembayaran.
            </p>

            <div className="my-6 border-t border-[#E5EDE1]" />

            <div className="flex items-start justify-between gap-4 text-sm">
              <span className="text-[#788078]">
                Layanan
              </span>

              <span className="text-right font-semibold text-[#24382D]">
                {form.service || "Belum dipilih"}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 text-sm">
              <span className="text-[#788078]">
                Tanggal
              </span>

              <span className="font-semibold text-[#24382D]">
                {form.date || "-"}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 text-sm">
              <span className="text-[#788078]">
                Waktu
              </span>

              <span className="font-semibold text-[#24382D]">
                {form.time || "-"}
              </span>
            </div>

            <div className="my-6 border-t border-[#E5EDE1]" />

            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#788078]">
                Total Pembayaran
              </span>

              <span className="text-lg font-bold text-[#456B50]">
                {formatRupiah(selectedService?.price || 0)}
              </span>
            </div>

            <div className="mt-6 rounded-xl bg-[#E5EDE1] p-4">
              <p className="text-xs leading-5 text-[#456B50]">
                {selectedService
                  ? `Layanan ${selectedService.name} telah dipilih. Total biaya pemesanan adalah ${formatRupiah(selectedService.price)}.`
                  : "Pilih layanan untuk melihat total biaya. Pembayaran dilakukan melalui halaman checkout Midtrans."}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#788078]">
              <span className="text-[#456B50]">✓</span>
              Pembayaran melalui Midtrans Sandbox
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
