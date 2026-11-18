
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type DemoUser = {
  nama: string;
  email: string;
  nomorHp: string;
  password: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const [namaDepan, setNamaDepan] = useState("");
  const [namaBelakang, setNamaBelakang] = useState("");
  const [email, setEmail] = useState("");
  const [nomorHp, setNomorHp] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState("");
  const [berhasil, setBerhasil] = useState(false);

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setPesan("");
    setBerhasil(false);

    try {
      const depan = namaDepan.trim();
      const belakang = namaBelakang.trim();
      const namaLengkap = `${depan} ${belakang}`.trim();
      const emailBersih = email.trim().toLowerCase();

      const users: DemoUser[] = JSON.parse(
        localStorage.getItem("cleanhome_demo_users") || "[]"
      );

      const sudahTerdaftar = users.some(
        (user) => user.email.toLowerCase() === emailBersih
      );

      if (sudahTerdaftar) {
        throw new Error("Email sudah terdaftar. Silakan login.");
      }

      const akunBaru: DemoUser = {
        nama: namaLengkap,
        email: emailBersih,
        nomorHp: nomorHp.trim(),
        password,
      };

      users.push(akunBaru);

      localStorage.setItem(
        "cleanhome_demo_users",
        JSON.stringify(users)
      );

      setBerhasil(true);
      setPesan("Pendaftaran berhasil! Silakan login menggunakan akun kamu.");

      setNamaDepan("");
      setNamaBelakang("");
      setEmail("");
      setNomorHp("");
      setPassword("");

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (error) {
      setBerhasil(false);
      setPesan(
        error instanceof Error
          ? error.message
          : "Pendaftaran gagal. Silakan coba lagi."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F8F2] px-6 py-12 text-[#24382D]">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm md:p-10">
        <Link href="/" className="text-2xl font-bold">
          Clean<span className="text-[#719477]">Home.</span>
        </Link>

        <div className="mt-10">
          <p className="text-sm font-semibold tracking-widest text-[#719477]">
            BERGABUNG BERSAMA KAMI
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            Buat Akun Baru
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#788078]">
            Daftar untuk menikmati layanan kebersihan CleanHome.
          </p>
        </div>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Nama Depan
            </label>
            <input
              type="text"
              required
              value={namaDepan}
              onChange={(e) => setNamaDepan(e.target.value)}
              placeholder="Contoh: Sopia"
              className="w-full rounded-xl border border-[#E1E7DF] bg-[#F8F8F2] px-4 py-3 text-sm outline-none focus:border-[#719477]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Nama Belakang
            </label>
            <input
              type="text"
              required
              value={namaBelakang}
              onChange={(e) => setNamaBelakang(e.target.value)}
              placeholder="Contoh: Rahayu"
              className="w-full rounded-xl border border-[#E1E7DF] bg-[#F8F8F2] px-4 py-3 text-sm outline-none focus:border-[#719477]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email"
              className="w-full rounded-xl border border-[#E1E7DF] bg-[#F8F8F2] px-4 py-3 text-sm outline-none focus:border-[#719477]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Nomor HP
            </label>
            <input
              type="tel"
              required
              value={nomorHp}
              onChange={(e) => setNomorHp(e.target.value)}
              placeholder="Masukkan nomor HP"
              className="w-full rounded-xl border border-[#E1E7DF] bg-[#F8F8F2] px-4 py-3 text-sm outline-none focus:border-[#719477]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Buat password minimal 6 karakter"
              className="w-full rounded-xl border border-[#E1E7DF] bg-[#F8F8F2] px-4 py-3 text-sm outline-none focus:border-[#719477]"
            />
          </div>

          {pesan && (
            <p
              className={`rounded-xl p-3 text-sm ${
                berhasil
                  ? "bg-[#E8EDE5] text-[#456B50]"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {pesan}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#456B50] py-3.5 text-sm font-semibold text-white transition hover:bg-[#34553E] disabled:opacity-60"
          >
            {loading ? "Sedang Mendaftar..." : "Daftar Sekarang"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-[#788078]">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-[#456B50]">
            Masuk
          </Link>
        </p>

        <Link
          href="/"
          className="mt-6 block text-center text-sm text-[#788078] hover:text-[#456B50]"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
