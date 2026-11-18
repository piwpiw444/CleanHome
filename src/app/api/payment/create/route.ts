
import { NextResponse } from "next/server";
import Midtrans from "midtrans-client";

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
    const body = await request.json();

    const {
      name,
      phone,
      service,
      address,
      date,
      time,
      notes,
    } = body;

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

    const baseUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ).replace(/\/$/, "");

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
      orderId,
      invoiceNo,
      totalHarga,
      token: transaction.token,
      redirect_url: transaction.redirect_url,
    });
  } catch (error) {
    console.error("PAYMENT ERROR:", error);

    return NextResponse.json(
      { message: "Gagal membuat transaksi pembayaran." },
      { status: 500 }
    );
  }
}
