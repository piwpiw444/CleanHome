
export default function PaymentFinishPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F8F2] px-6 text-[#24382D]">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-sm">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E5EDE1] text-3xl text-[#456B50]">
          ✓
        </div>

        <h1 className="mt-6 text-2xl font-bold">
          Proses Pembayaran Selesai
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#788078]">
          Terima kasih telah menggunakan CleanHome.
          Status pembayaran akan dikonfirmasi melalui sistem.
        </p>

        <a
          href="/"
          className="mt-8 inline-block rounded-full bg-[#456B50] px-7 py-3 text-sm font-semibold text-white hover:bg-[#34553E]"
        >
          Kembali ke Beranda
        </a>

      </div>
    </main>
  );
}
