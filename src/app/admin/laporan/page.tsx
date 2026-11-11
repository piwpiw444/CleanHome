
import AdminNav from "../components/AdminNav";

const reportBookings = [
  {
    id: "CH-001",
    customer: "Andi Pratama",
    service: "Pembersihan Rumah",
    price: 150000,
    status: "Selesai",
    date: "02 Nov 2026",
  },
  {
    id: "CH-002",
    customer: "Siti Amelia",
    service: "Pembersihan Kos",
    price: 75000,
    status: "Diproses",
    date: "05 Nov 2026",
  },
  {
    id: "CH-003",
    customer: "Budi Santoso",
    service: "Pembersihan Apartemen",
    price: 125000,
    status: "Selesai",
    date: "08 Nov 2026",
  },
  {
    id: "CH-004",
    customer: "Dina Putri",
    service: "Kebersihan Sehari-hari",
    price: 100000,
    status: "Dibatalkan",
    date: "10 Nov 2026",
  },
  {
    id: "CH-005",
    customer: "Rina Amelia",
    service: "Pembersihan Rumah",
    price: 150000,
    status: "Selesai",
    date: "11 Nov 2026",
  },
];

const monthlyData = [
  { month: "Jan", total: 12 },
  { month: "Feb", total: 18 },
  { month: "Mar", total: 15 },
  { month: "Apr", total: 22 },
  { month: "Mei", total: 20 },
  { month: "Jun", total: 28 },
  { month: "Jul", total: 25 },
  { month: "Agu", total: 32 },
  { month: "Sep", total: 30 },
  { month: "Okt", total: 38 },
  { month: "Nov", total: 25 },
];

const totalOrders = reportBookings.length;
const completedOrders = reportBookings.filter(
  (booking) => booking.status === "Selesai"
).length;
const processingOrders = reportBookings.filter(
  (booking) => booking.status === "Diproses"
).length;
const cancelledOrders = reportBookings.filter(
  (booking) => booking.status === "Dibatalkan"
).length;

const revenue = reportBookings
  .filter((booking) => booking.status === "Selesai")
  .reduce((total, booking) => total + booking.price, 0);

const serviceCounts = reportBookings.reduce(
  (result: Record<string, number>, booking) => {
    result[booking.service] = (result[booking.service] || 0) + 1;
    return result;
  },
  {}
);

const popularServices = Object.entries(serviceCounts).sort(
  (a, b) => b[1] - a[1]
);

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

export default function AdminLaporanPage() {
  const maxMonthly = Math.max(...monthlyData.map((item) => item.total));

  return (
    <main className="min-h-screen bg-[#F8F8F2]">
      <AdminNav />

      <section className="mx-auto max-w-7xl px-6 py-10 md:px-12">
        <div className="mb-8">
          <p className="text-sm font-medium text-[#719477]">
            ADMIN / LAPORAN
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#24382D]">
            Laporan & Statistik
          </h1>
          <p className="mt-2 text-sm text-[#788078]">
            Ringkasan aktivitas dan performa layanan CleanHome.
          </p>
        </div>

        {/* Statistik utama */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">Total Pesanan</p>
            <h2 className="mt-3 text-3xl font-bold text-[#24382D]">
              {totalOrders}
            </h2>
            <p className="mt-2 text-xs text-[#719477]">
              Seluruh pesanan contoh
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">Pesanan Selesai</p>
            <h2 className="mt-3 text-3xl font-bold text-[#456B50]">
              {completedOrders}
            </h2>
            <p className="mt-2 text-xs text-[#719477]">
              Berhasil diselesaikan
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">Sedang Diproses</p>
            <h2 className="mt-3 text-3xl font-bold text-[#B58A42]">
              {processingOrders}
            </h2>
            <p className="mt-2 text-xs text-[#788078]">
              Pesanan berjalan
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#788078]">Pesanan Dibatalkan</p>
            <h2 className="mt-3 text-3xl font-bold text-red-500">
              {cancelledOrders}
            </h2>
            <p className="mt-2 text-xs text-[#788078]">
              Pesanan tidak dilanjutkan
            </p>
          </div>
        </div>

        {/* Pendapatan */}
        <div className="mt-6 rounded-2xl bg-[#294333] p-7 text-white shadow-sm">
          <p className="text-sm text-[#E5EDE1]">
            Total Pendapatan Simulasi
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            {formatRupiah(revenue)}
          </h2>
          <p className="mt-3 text-sm text-[#E5EDE1]">
            Dihitung dari pesanan dengan status selesai.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Grafik bulanan */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#24382D]">
              Aktivitas Pesanan Bulanan
            </h2>
            <p className="mt-1 text-sm text-[#788078]">
              Contoh jumlah pesanan Januari sampai November.
            </p>

            <div className="mt-8 flex h-56 items-end justify-between gap-2">
              {monthlyData.map((item) => (
                <div
                  key={item.month}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-medium text-[#456B50]">
                    {item.total}
                  </span>
                  <div
                    className="w-full max-w-8 rounded-t-md bg-[#719477]"
                    style={{
                      height: `${(item.total / maxMonthly) * 100}%`,
                    }}
                  />
                  <span className="text-xs text-[#788078]">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Layanan terlaris */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#24382D]">
              Layanan Terlaris
            </h2>
            <p className="mt-1 text-sm text-[#788078]">
              Berdasarkan jumlah pesanan contoh.
            </p>

            <div className="mt-6 space-y-5">
              {popularServices.map(([service, count], index) => (
                <div key={service}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-[#456B50]">
                      {index + 1}. {service}
                    </p>
                    <span className="text-sm font-bold text-[#24382D]">
                      {count} pesanan
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#E5EDE1]">
                    <div
                      className="h-full rounded-full bg-[#719477]"
                      style={{
                        width: `${(count / totalOrders) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Aktivitas terbaru */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-[#E8EDE5] p-6">
            <h2 className="text-xl font-bold text-[#24382D]">
              Ringkasan Pesanan
            </h2>
            <p className="mt-1 text-sm text-[#788078]">
              Daftar aktivitas pesanan terbaru.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-[#F8F8F2] text-[#456B50]">
                <tr>
                  <th className="px-6 py-4">ID Pesanan</th>
                  <th className="px-6 py-4">Pelanggan</th>
                  <th className="px-6 py-4">Layanan</th>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {reportBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-t border-[#E8EDE5]"
                  >
                    <td className="px-6 py-4 font-semibold text-[#24382D]">
                      {booking.id}
                    </td>
                    <td className="px-6 py-4 text-[#788078]">
                      {booking.customer}
                    </td>
                    <td className="px-6 py-4 text-[#788078]">
                      {booking.service}
                    </td>
                    <td className="px-6 py-4 text-[#788078]">
                      {booking.date}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          booking.status === "Selesai"
                            ? "bg-[#E5EDE1] text-[#456B50]"
                            : booking.status === "Diproses"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-red-100 text-red-600"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
