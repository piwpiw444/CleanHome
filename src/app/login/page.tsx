
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type DemoUser = {
  nama: string;
  email: string;
  nomorHp: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setPesan("");

    try {
      const emailBersih = email.trim().toLowerCase();

      // Login khusus admin demo
      if (
        emailBersih === "admin@cleanhome.demo" &&
        password === "CleanHome123"
      ) {
        localStorage.setItem(
          "cleanhome_demo_session",
          JSON.stringify({
            nama: "Administrator CleanHome",
            email: emailBersih,
            role: "admin",
          })
        );

        router.replace("/admin");
        router.refresh();
        return;
      }

      // Membaca akun pelanggan yang sudah terdaftar
      const users: DemoUser[] = JSON.parse(
        localStorage.getItem("cleanhome_demo_users") || "[]"
      );

      const user = users.find(
        (item) =>
          item.email.toLowerCase() === emailBersih &&
          item.password === password
      );

      if (!user) {
        throw new Error("Email atau password salah. Silakan coba lagi.");
      }

      // Membuat sesi pelanggan
      localStorage.setItem(
        "cleanhome_demo_session",
        JSON.stringify({
          nama: user.nama,
          email: user.email,
          nomorHp: user.nomorHp,
          role: "pelanggan",
        })
      );

      const next = new URLSearchParams(window.location.search).get("next");

      if (next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/admin")) {
        router.replace(next);
      } else {
        router.replace("/");
      }

      router.refresh();
    } catch (error) {
      setPesan(
        error instanceof Error
          ? error.message
          : "Login gagal. Silakan coba lagi."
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
            SELAMAT DATANG
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            Masuk ke Akun
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#788078]">
            Masuk untuk melanjutkan pemesanan layanan kebersihan CleanHome.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email Anda"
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              className="w-full rounded-xl border border-[#E1E7DF] bg-[#F8F8F2] px-4 py-3 text-sm outline-none focus:border-[#719477]"
            />
          </div>

          {pesan && (
            <p className="rounded-xl bg-[#FCE8E6] p-3 text-sm text-red-600">
              {pesan}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#456B50] py-3.5 text-sm font-semibold text-white transition hover:bg-[#34553E] disabled:opacity-60"
          >
            {loading ? "Sedang Masuk..." : "Masuk"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-[#788078]">
          Belum punya akun?{" "}
          <Link href="/register" className="font-semibold text-[#456B50]">
            Daftar sekarang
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
