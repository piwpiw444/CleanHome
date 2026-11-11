
import { NextResponse } from "next/server";
import Midtrans from "midtrans-client";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

const snap = new Midtrans.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY!,
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY!,
});

const servicePrices: Record<string, number> = {
  "Pembersihan Rumah": 150000,
  "Pembersihan Kos": 75000,
  "Pembersihan Apartemen": 125000,
  "Kebersihan Sehari-hari": 100000,
};

export async function POST(request: Request) {
  try {
    const authorization = request.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { message: "Silakan login terlebih dahulu." },
        { status: 401 }
      );
    }

    const accessToken = authorization.replace("Bearer ", "");

    // Client Supabase menggunakan token pelanggan
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    });

    const { data: authData, error: authError } =
      await supabase.auth.getUser(accessToken);

    if (authError || !authData.user) {
      return NextResponse.json(
        { message: "Sesi login tidak valid. Silakan login kembali." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const { name, phone, service, address, date, time, notes } = body;

    if (!name || !phone || !service || !address || !date || !time) {
      return NextResponse.json(
        { message: "Lengkapi semua informasi pemesanan." },
        { status: 400 }
      );
    }

    if (!/^[0-9]{10,15}$/.test(phone)) {
      return NextResponse.json(
        { message: "Nomor telepon tidak valid." },
        { status: 400 }
      );
    }

    const totalHarga = servicePrices[service];

    if (!totalHarga) {
      return NextResponse.json(
        { message: "Layanan tidak ditemukan." },
        { status: 400 }
      );
    }

    const orderId = `CH-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    const invoiceNo = `INV-${Date.now()}`;

    // Simpan pesanan ke Supabase
    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .insert({
        user_id: authData.user.id,
        nama_pelanggan: name,
        nomor_hp: phone,
        nama_layanan: service,
        alamat: address,
        tanggal: date,
        waktu: time,
        catatan: notes || "",
        total_harga: totalHarga,
        order_id: orderId,
        invoice_no: invoiceNo,
        payment_status: "pending",
      })
      .select("id")
      .single();

    if (bookingError) {
      console.error("BOOKING ERROR:", bookingError);

      return NextResponse.json(
        { message: "Gagal menyimpan pesanan: " + bookingError.message },
        { status: 500 }
      );
    }

    const baseUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ).replace(/\/$/, "");

    // Buat transaksi Midtrans
    try {
      const transaction = await snap.createTransaction({
        transaction_details: {
          order_id: orderId,
          gross_amount: totalHarga,
        },
        item_details: [
          {
            id: service,
            price: totalHarga,
            quantity: 1,
            name: service,
          },
        ],
        customer_details: {
          first_name: name,
          phone,
        },
        callbacks: {
          finish: `${baseUrl}/payment/finish`,
        },
      });

      return NextResponse.json({
        bookingId: booking.id,
        orderId,
        invoiceNo,
        token: transaction.token,
        redirect_url: transaction.redirect_url,
      });
    } catch (paymentError) {
      console.error("MIDTRANS ERROR:", paymentError);

      await supabase
        .from("bookings")
        .update({ payment_status: "failed" })
        .eq("id", booking.id);

      return NextResponse.json(
        { message: "Pesanan tersimpan, tetapi pembayaran gagal dibuat." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("SERVER ERROR:", error);

    return NextResponse.json(
      { message: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
