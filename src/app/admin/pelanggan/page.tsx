
"use client";

import { useState } from "react";
import AdminNav from "../components/AdminNav";

type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalOrders: number;
};

const initialCustomers: Customer[] = [
  {
    id: "PL-001",
    name: "Andi Pratama",
    phone: "081234567890",
    email: "andi@email.com",
    address: "Slawi, Tegal",
    totalOrders: 5,
  },
  {
    id: "PL-002",
    name: "Siti Amelia",
    phone: "082345678901",
    email: "siti@email.com",
    address: "Adiwerna, Tegal",
    totalOrders: 3,
  },
  {
    id: "PL-003",
    name: "Budi Santoso",
    phone: "083456789012",
    email: "budi@email.com",
    address: "Dukuhturi, Tegal",
    totalOrders: 2,
  },
  {
    id: "PL-004",
    name: "Dina Putri",
    phone: "084567890123",
    email: "dina@email.com",
    address: "Pangkah, Tegal",
    totalOrders: 4,
  },
];

export default function PelangganPage() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const filteredCustomers = customers.filter((customer) => {
    const keyword = search.toLowerCase();

    return (
      customer.id.toLowerCase().includes(keyword) ||
      customer.name.toLowerCase().includes(keyword) ||
      customer.phone.toLowerCase().includes(keyword) ||
      customer.address.toLowerCase().includes(keyword)
    );
  });

  function deleteCustomer(id: string) {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus pelanggan ini?"
    );

    if (!confirmed) return;

    setCustomers((previous) =>
      previous.filter((customer) => customer.id !== id)
    );

    if (selectedCustomer?.id === id) {
      setSelectedCustomer(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#F8F8F2] text-[#24382D]">
      <AdminNav />

      <div className="mx-auto max-w-7xl px-6 py-10 md:px-12">

        {/* HEADER */}
        <section>
          <p className="text-sm font-semibold tracking-widest text-[#719477]">
            ADMIN PANEL
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Manajemen Pelanggan
          </h1>

          <p className="mt-3 text-sm text-[#788078]">
            Kelola informasi dan data pelanggan CleanHome.
          </p>
        </section>

        {/* STATISTICS */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">
              Total Pelanggan
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              {customers.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">
              Hasil Pencarian
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              {filteredCustomers.length}
            </h2>
          </div>
        </section>

        {/* CUSTOMER TABLE */}
        <section className="mt-12">
          <div className="mb-6">
            <p className="text-sm font-semibold tracking-widest text-[#719477]">
              DATA PELANGGAN
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Daftar Pelanggan
            </h2>
          </div>

          {/* SEARCH */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Cari ID, nama, nomor HP, atau alamat..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-[#E5EDE1] bg-white px-5 py-3 text-sm outline-none focus:border-[#719477]"
            />
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-[#E5EDE1] text-[#456B50]">
                <tr>
                  <th className="px-6 py-4">ID Pelanggan</th>
                  <th className="px-6 py-4">Nama</th>
                  <th className="px-6 py-4">Nomor HP</th>
                  <th className="px-6 py-4">Alamat</th>
                  <th className="px-6 py-4">Total Pesanan</th>
                  <th className="px-6 py-4">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="border-b border-[#E8EDE5] last:border-0"
                    >
                      <td className="px-6 py-5 font-semibold">
                        {customer.id}
                      </td>

                      <td className="px-6 py-5">
                        {customer.name}
                      </td>

                      <td className="px-6 py-5">
                        {customer.phone}
                      </td>

                      <td className="px-6 py-5">
                        {customer.address}
                      </td>

                      <td className="px-6 py-5">
                        {customer.totalOrders} Pesanan
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedCustomer(customer)}
                            className="rounded-lg bg-[#294333] px-3 py-2 text-xs font-semibold text-white hover:bg-[#456B50]"
                          >
                            Detail
                          </button>

                          <button
                            onClick={() => deleteCustomer(customer.id)}
                            className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-10 text-center text-[#788078]"
                    >
                      Pelanggan tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-[#788078]">
            Menampilkan {filteredCustomers.length} dari {customers.length} pelanggan.
          </p>
        </section>

        {/* CUSTOMER DETAIL MODAL */}
        {selectedCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5">
            <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">
                  Detail Pelanggan
                </h2>

                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="text-2xl text-[#788078] hover:text-[#24382D]"
                >
                  ×
                </button>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div>
                  <p className="text-[#788078]">ID Pelanggan</p>
                  <p className="mt-1 font-semibold">
                    {selectedCustomer.id}
                  </p>
                </div>

                <div>
                  <p className="text-[#788078]">Nama Lengkap</p>
                  <p className="mt-1 font-semibold">
                    {selectedCustomer.name}
                  </p>
                </div>

                <div>
                  <p className="text-[#788078]">Nomor HP</p>
                  <p className="mt-1 font-semibold">
                    {selectedCustomer.phone}
                  </p>
                </div>

                <div>
                  <p className="text-[#788078]">Email</p>
                  <p className="mt-1 font-semibold">
                    {selectedCustomer.email}
                  </p>
                </div>

                <div>
                  <p className="text-[#788078]">Alamat</p>
                  <p className="mt-1 font-semibold">
                    {selectedCustomer.address}
                  </p>
                </div>

                <div>
                  <p className="text-[#788078]">Total Pesanan</p>
                  <p className="mt-1 font-semibold">
                    {selectedCustomer.totalOrders} Pesanan
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="mt-8 w-full rounded-xl bg-[#294333] py-3 text-sm font-semibold text-white hover:bg-[#456B50]"
              >
                Tutup
              </button>
            </div>
          </div>
        )}

        {/* INFORMATION */}
        <section className="mt-10 rounded-2xl bg-[#294333] p-8 text-white">
          <h2 className="text-xl font-bold">
            Informasi Pelanggan
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
            Halaman ini digunakan untuk memantau informasi pelanggan,
            melihat detail data, dan mengelola daftar pelanggan CleanHome.
          </p>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="mt-12 bg-[#24382D] px-6 py-8 text-center text-sm text-white/60">
        © 2026 CleanHome. All rights reserved.
      </footer>
    </main>
  );
}
