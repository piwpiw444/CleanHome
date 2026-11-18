
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminNav from "./components/AdminNav";

const initialBookings = [
  {
    id: "CH-001",
    customer: "Andi Pratama",
    service: "Pembersihan Rumah",
    date: "20 November 2026",
    status: "Menunggu",
  },
  {
    id: "CH-002",
    customer: "Siti Amelia",
    service: "Pembersihan Kos",
    date: "19 November 2026",
    status: "Diproses",
  },
  {
    id: "CH-003",
    customer: "Budi Santoso",
    service: "Pembersihan Apartemen",
    date: "18 November 2026",
    status: "Selesai",
  },
  {
    id: "CH-004",
    customer: "Dina Putri",
    service: "Kebersihan Sehari-hari",
    date: "17 November 2026",
    status: "Menunggu",
  },
];

export default function AdminPage() {
  const router = useRouter();

  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  const [bookings, setBookings] = useState(initialBookings);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  useEffect(() => {
    const session = localStorage.getItem("cleanhome_demo_session");

    if (!session) {
      router.replace("/login?next=/admin");
      return;
    }

    try {
      const user = JSON.parse(session);

      if (user.role !== "admin") {
        router.replace("/");
        return;
      }

      setAuthorized(true);
    } catch {
      localStorage.removeItem("cleanhome_demo_session");
      router.replace("/login");
    } finally {
      setChecking(false);
    }
  }, [router]);

  function updateStatus(id: string, newStatus: string) {
    setBookings((previousBookings) =>
      previousBookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: newStatus }
          : booking
      )
    );
  }

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F8F2] text-[#456B50]">
        Memeriksa akses admin...
      </main>
    );
  }

  if (!authorized) {
    return null;
  }

  const totalPesanan = bookings.length;

  const menunggu = bookings.filter(
    (booking) => booking.status === "Menunggu"
  ).length;

  const diproses = bookings.filter(
    (booking) => booking.status === "Diproses"
  ).length;

  const selesai = bookings.filter(
    (booking) => booking.status === "Selesai"
  ).length;

  const filteredBookings = bookings.filter((booking) => {
    const keyword = search.toLowerCase();

    const cocokPencarian =
      booking.id.toLowerCase().includes(keyword) ||
      booking.customer.toLowerCase().includes(keyword);

    const cocokStatus =
      filterStatus === "Semua" ||
      booking.status === filterStatus;

    return cocokPencarian && cocokStatus;
  });

  return (
    <main className="min-h-screen bg-[#F8F8F2] text-[#24382D]">
      <AdminNav />

      <div className="mx-auto max-w-7xl px-6 py-10 md:px-12">
        <section>
          <p className="text-sm font-semibold tracking-widest text-[#719477]">
            ADMIN PANEL
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Dashboard Admin
          </h1>

          <p className="mt-3 text-sm text-[#788078]">
            Kelola aktivitas dan pemesanan layanan CleanHome.
          </p>
        </section>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">Total Pesanan</p>
            <h2 className="mt-3 text-3xl font-bold">{totalPesanan}</h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">Menunggu</p>
            <h2 className="mt-3 text-3xl font-bold">{menunggu}</h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">Sedang Diproses</p>
            <h2 className="mt-3 text-3xl font-bold">{diproses}</h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">Selesai</p>
            <h2 className="mt-3 text-3xl font-bold">{selesai}</h2>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <p className="text-sm font-semibold tracking-widest text-[#719477]">
              MANAJEMEN PESANAN
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Data Pemesanan
            </h2>

            <p className="mt-2 text-sm text-[#788078]">
              Cari dan kelola status setiap pesanan pelanggan.
            </p>
          </div>

          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
            <input
              type="text"
              placeholder="Cari ID atau nama pelanggan..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-[#E5EDE1] bg-white px-5 py-3 text-sm outline-none focus:border-[#719477]"
            />

            <select
              value={filterStatus}
              onChange={(event) => setFilterStatus(event.target.value)}
              className="rounded-xl border border-[#E5EDE1] bg-white px-5 py-3 text-sm text-[#456B50] outline-none focus:border-[#719477]"
            >
              <option value="Semua">Semua Status</option>
              <option value="Menunggu">Menunggu</option>
              <option value="Diproses">Diproses</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-[#E5EDE1] text-[#456B50]">
                <tr>
                  <th className="px-6 py-4">ID Pesanan</th>
                  <th className="px-6 py-4">Pelanggan</th>
                  <th className="px-6 py-4">Layanan</th>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Ubah Status</th>
                  <th className="px-6 py-4">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.length > 0 ? (
                  filteredBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b border-[#E8EDE5] last:border-0"
                    >
                      <td className="px-6 py-5 font-semibold">
                        {booking.id}
                      </td>

                      <td className="px-6 py-5">
                        {booking.customer}
                      </td>

                      <td className="px-6 py-5">
                        {booking.service}
                      </td>

                      <td className="px-6 py-5">
                        {booking.date}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-2 text-xs font-semibold ${
                            booking.status === "Selesai"
                              ? "bg-green-100 text-green-700"
                              : booking.status === "Diproses"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <select
                          value={booking.status}
                          onChange={(event) =>
                            updateStatus(booking.id, event.target.value)
                          }
                          className="rounded-lg border border-[#E5EDE1] bg-white px-3 py-2 text-xs font-medium text-[#456B50] outline-none focus:border-[#719477]"
                        >
                          <option value="Menunggu">Menunggu</option>
                          <option value="Diproses">Diproses</option>
                          <option value="Selesai">Selesai</option>
                        </select>
                      </td>

                      <td className="px-6 py-5">
                        <a
                          href={`/detail-pesanan?id=${booking.id}`}
                          className="rounded-lg bg-[#294333] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#456B50]"
                        >
                          Detail
                        </a>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-sm text-[#788078]"
                    >
                      Pesanan tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-[#788078]">
            Menampilkan {filteredBookings.length} dari {totalPesanan} pesanan.
          </p>
        </section>

        <section className="mt-10 rounded-2xl bg-[#294333] p-8 text-white">
          <h2 className="text-xl font-bold">
            Pusat Pengelolaan CleanHome
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
            Pantau seluruh aktivitas pemesanan dan pastikan setiap
            pelanggan mendapatkan layanan kebersihan yang terbaik.
          </p>
        </section>
      </div>

      <footer className="mt-12 bg-[#24382D] px-6 py-8 text-center text-sm text-white/60">
        © 2026 CleanHome. All rights reserved.
      </footer>
    </main>
  );
}
