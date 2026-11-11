
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setPesan("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }

      if (!data.session) {
        throw new Error("Sesi login tidak ditemukan.");
      }

      setPesan("Login berhasil! Mengalihkan halaman...");

     router.replace("/");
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

        <a href="/" className="text-2xl font-bold">
          Clean<span className="text-[#719477]">Home.</span>
        </a>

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

          <div className="text-right">
            <a href="#" className="text-sm text-[#719477]">
              Lupa password?
            </a>
          </div>

          {pesan && (
            <p className="rounded-xl bg-[#E8EDE5] p-3 text-sm text-[#456B50]">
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
          <a href="/register" className="font-semibold text-[#456B50]">
            Daftar sekarang
          </a>
        </p>

        <a
          href="/"
          className="mt-6 block text-center text-sm text-[#788078] hover:text-[#456B50]"
        >
          ← Kembali ke Beranda
        </a>
      </div>
    </main>
  );
}
