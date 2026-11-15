
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

const services = [
  {
    number: "01",
    title: "Pembersihan Rumah",
    description:
      "Membersihkan seluruh area rumah agar tetap nyaman dan higienis.",
    image: "/images/rumah.jpg",
  },
  {
    number: "02",
    title: "Pembersihan Kos",
    description:
      "Solusi praktis untuk menjaga kamar kos tetap bersih dan rapi.",
    image: "/images/cleaning.jpg",
  },
  {
    number: "03",
    title: "Pembersihan Apartemen",
    description:
      "Perawatan kebersihan apartemen dengan hasil maksimal.",
    image: "/images/apartmen.jpg",
  },
  {
    number: "04",
    title: "Kebersihan Sehari-hari",
    description:
      "Layanan kebersihan rutin untuk menjaga ruangan tetap bersih, rapi, dan nyaman.",
    image: "/images/kebersihan.jpg",
  },
];

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
      setCheckingAuth(false);
    };

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setCheckingAuth(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Gagal logout: " + error.message);
      setLoggingOut(false);
      return;
    }

    setUser(null);
    setLoggingOut(false);
    window.location.href = "/";
  };

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.nama ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Akun Saya";

  return (
    <main className="min-h-screen bg-[#F8F8F2] text-[#24382D]">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-5 md:px-16">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Clean
          <span className="text-[#719477]">Home.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm md:flex">
          <Link href="/" className="font-semibold text-[#719477]">
            Beranda
          </Link>

          <Link href="#layanan" className="hover:text-[#719477]">
            Layanan
          </Link>

          <Link href="#tentang" className="hover:text-[#719477]">
            Tentang Kami
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {checkingAuth ? (
            <span className="text-sm text-[#788078]">
              Memuat...
            </span>
          ) : user ? (
            <>
              <span className="hidden text-sm font-semibold text-[#456B50] sm:block">
                Halo, {displayName}
              </span>

              <Link
                href="/dashboard"
                className="rounded-full bg-[#456B50] px-5 py-3 text-sm text-white transition hover:bg-[#34553E]"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-full border border-[#456B50] px-5 py-3 text-sm font-medium text-[#456B50] transition hover:bg-[#E8EFE5] disabled:opacity-50"
              >
                {loggingOut ? "Keluar..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden text-sm md:block"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-full bg-[#456B50] px-5 py-3 text-sm text-white transition hover:bg-[#34553E]"
              >
                Daftar
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="grid items-center gap-12 px-8 py-16 md:grid-cols-2 md:px-16 md:py-24">
        <div>
          <span className="mb-6 inline-block rounded-full bg-[#E8EFE5] px-4 py-2 text-xs font-semibold tracking-wide text-[#456B50]">
            LAYANAN KEBERSIHAN PROFESIONAL
          </span>

          <h1 className="max-w-xl text-4xl leading-tight font-bold md:text-6xl">
            Rumah Bersih,
            <br />
            Hidup Lebih{" "}
            <span className="text-[#719477]">Nyaman.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#788078]">
            Layanan kebersihan profesional untuk rumah, kos, dan
            apartemen Anda. Kami hadir untuk menciptakan lingkungan
            yang bersih dan nyaman.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/booking"
              className="rounded-full bg-[#456B50] px-7 py-4 text-sm font-semibold text-white hover:bg-[#34553E]"
            >
              Pesan Sekarang →
            </Link>

            <Link
              href="#layanan"
              className="rounded-full border border-[#456B50] px-7 py-4 text-sm font-semibold text-[#456B50] hover:bg-[#E8EFE5]"
            >
              Lihat Layanan
            </Link>
          </div>

          <div className="mt-12 flex gap-10">
            <div>
              <p className="text-2xl font-bold">Profesional</p>
              <p className="mt-1 text-xs text-[#788078]">
                Tenaga terpercaya
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold">Praktis</p>
              <p className="mt-1 text-xs text-[#788078]">
                Mudah dipesan
              </p>
            </div>
          </div>
        </div>

        <div className="relative min-h-[350px] overflow-hidden rounded-[32px] bg-[#E5EDE1] md:min-h-[480px]">
          <Image
            src="/images/petugas-kebersihan.jpg"
            alt="Petugas kebersihan profesional CleanHome"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#24382D]/60 via-transparent to-transparent" />

          <div className="absolute bottom-8 left-8 z-10 max-w-sm text-white">
            <p className="text-sm font-medium tracking-widest">
              CLEAN HOME, HAPPY LIFE
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-snug">
              Kebersihan adalah awal kenyamanan.
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/90">
              Nikmati ruang yang lebih bersih, segar, dan nyaman
              bersama CleanHome.
            </p>
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="layanan" className="bg-white px-8 py-20 md:px-16">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-widest text-[#719477]">
            LAYANAN KAMI
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Solusi Kebersihan untuk Anda
          </h2>

          <p className="mt-4 text-sm text-[#788078]">
            Pilih layanan sesuai kebutuhan tempat tinggal Anda.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.number}
              className="overflow-hidden rounded-2xl border border-[#E8EDE5] bg-[#F8F8F2] transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-52 w-full bg-[#E5EDE1]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-8">
                <p className="text-sm font-bold text-[#719477]">
                  {service.number}
                </p>

                <h3 className="mt-4 text-xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#788078]">
                  {service.description}
                </p>

                <Link
                  href={`/booking?layanan=${encodeURIComponent(service.title)}`}
                  className="mt-6 inline-block text-sm font-semibold text-[#456B50] hover:text-[#294333]"
                >
                  Pesan layanan →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="px-8 py-20 text-center md:px-16">
        <p className="text-sm font-semibold tracking-widest text-[#719477]">
          TENTANG CLEANHOME
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold md:text-4xl">
          Kami percaya tempat yang bersih membuat hidup lebih baik.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#788078]">
          CleanHome hadir sebagai solusi layanan kebersihan yang
          praktis, profesional, dan dapat diandalkan untuk kebutuhan
          Anda.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#294333] px-8 py-10 text-white md:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row">
          <div>
            <h2 className="text-2xl font-bold">
              Clean
              <span className="text-[#B9D0B5]">Home.</span>
            </h2>

            <p className="mt-3 text-sm text-white/70">
              Rumah bersih, hidup lebih nyaman.
            </p>
          </div>

          <p className="text-sm text-white/60">
            © 2026 CleanHome. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
