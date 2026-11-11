
"use client";

import { useState } from "react";
import AdminNav from "../components/AdminNav";

type Service = {
  id: number;
  name: string;
  description: string;
  price: number;
};

const initialServices: Service[] = [
  {
    id: 1,
    name: "Pembersihan Rumah",
    description: "Membersihkan seluruh area rumah agar tetap nyaman dan higienis.",
    price: 150000,
  },
  {
    id: 2,
    name: "Pembersihan Kos",
    description: "Solusi praktis untuk menjaga kamar kos tetap bersih dan rapi.",
    price: 75000,
  },
  {
    id: 3,
    name: "Pembersihan Apartemen",
    description: "Layanan kebersihan untuk apartemen dengan hasil maksimal.",
    price: 125000,
  },
  {
    id: 4,
    name: "Kebersihan Sehari-hari",
    description: "Menjaga kebersihan ruangan agar nyaman digunakan setiap hari.",
    price: 100000,
  },
];

export default function LayananPage() {
  const [services, setServices] = useState(initialServices);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  function resetForm() {
    setName("");
    setDescription("");
    setPrice("");
    setEditingId(null);
    setShowForm(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericPrice = Number(price);

    if (!name.trim() || !description.trim() || numericPrice <= 0) {
      alert("Lengkapi semua data layanan dengan benar.");
      return;
    }

    if (editingId !== null) {
      setServices((previous) =>
        previous.map((service) =>
          service.id === editingId
            ? {
                ...service,
                name: name.trim(),
                description: description.trim(),
                price: numericPrice,
              }
            : service
        )
      );
    } else {
      const newService: Service = {
        id: Date.now(),
        name: name.trim(),
        description: description.trim(),
        price: numericPrice,
      };

      setServices((previous) => [...previous, newService]);
    }

    resetForm();
  }

  function editService(service: Service) {
    setEditingId(service.id);
    setName(service.name);
    setDescription(service.description);
    setPrice(String(service.price));
    setShowForm(true);
  }

  function deleteService(id: number) {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus layanan ini?"
    );

    if (!confirmed) return;

    setServices((previous) =>
      previous.filter((service) => service.id !== id)
    );
  }

  function formatRupiah(value: number) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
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
            Manajemen Layanan
          </h1>

          <p className="mt-3 text-sm text-[#788078]">
            Kelola daftar layanan dan harga CleanHome.
          </p>
        </section>

        {/* STATISTICS */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">
              Total Layanan
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              {services.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">
              Hasil Pencarian
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              {filteredServices.length}
            </h2>
          </div>
        </section>

        {/* SERVICE MANAGEMENT */}
        <section className="mt-12">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold tracking-widest text-[#719477]">
                DATA LAYANAN
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Daftar Layanan
              </h2>
            </div>

            <button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="rounded-xl bg-[#294333] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#456B50]"
            >
              + Tambah Layanan
            </button>
          </div>

          {/* SEARCH */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Cari nama layanan..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-[#E5EDE1] bg-white px-5 py-3 text-sm outline-none focus:border-[#719477]"
            />
          </div>

          {/* SERVICE CARDS */}
          <div className="grid gap-5 md:grid-cols-2">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold tracking-widest text-[#719477]">
                        LAYANAN CLEANHOME
                      </p>

                      <h3 className="mt-3 text-xl font-bold">
                        {service.name}
                      </h3>
                    </div>

                    <span className="rounded-full bg-[#E5EDE1] px-3 py-2 text-xs font-semibold text-[#456B50]">
                      Aktif
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[#788078]">
                    {service.description}
                  </p>

                  <p className="mt-5 text-2xl font-bold text-[#456B50]">
                    {formatRupiah(service.price)}
                  </p>

                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={() => editService(service)}
                      className="rounded-lg bg-[#E5EDE1] px-4 py-2 text-xs font-semibold text-[#456B50] hover:bg-[#d9e5d5]"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteService(service.id)}
                      className="rounded-lg bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-white p-10 text-center text-sm text-[#788078] md:col-span-2">
                Layanan tidak ditemukan.
              </div>
            )}
          </div>
        </section>

        {/* SERVICE FORM MODAL */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5 py-8">
            <div className="max-h-full w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-8 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">
                  {editingId !== null
                    ? "Edit Layanan"
                    : "Tambah Layanan"}
                </h2>

                <button
                  onClick={resetForm}
                  className="text-2xl text-[#788078] hover:text-[#24382D]"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Nama Layanan
                  </label>

                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Contoh: Pembersihan Rumah"
                    className="w-full rounded-xl border border-[#E5EDE1] px-4 py-3 text-sm outline-none focus:border-[#719477]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Deskripsi
                  </label>

                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Jelaskan layanan yang diberikan..."
                    className="w-full rounded-xl border border-[#E5EDE1] px-4 py-3 text-sm outline-none focus:border-[#719477]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Harga Layanan (Rp)
                  </label>

                  <input
                    type="number"
                    required
                    min="1"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    placeholder="Contoh: 150000"
                    className="w-full rounded-xl border border-[#E5EDE1] px-4 py-3 text-sm outline-none focus:border-[#719477]"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full rounded-xl border border-[#E5EDE1] py-3 text-sm font-semibold text-[#788078] hover:bg-[#F8F8F2]"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#294333] py-3 text-sm font-semibold text-white hover:bg-[#456B50]"
                  >
                    {editingId !== null
                      ? "Simpan Perubahan"
                      : "Simpan Layanan"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* INFORMATION */}
        <section className="mt-10 rounded-2xl bg-[#294333] p-8 text-white">
          <h2 className="text-xl font-bold">
            Pengelolaan Layanan CleanHome
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
            Admin dapat menambah, mengubah, dan menghapus informasi
            layanan serta menyesuaikan harga yang ditawarkan CleanHome.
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
