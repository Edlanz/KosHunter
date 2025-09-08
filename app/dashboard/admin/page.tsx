"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function OwnerDashboard() {
  const router = useRouter();

  // 👉 contoh proteksi (cek role user dari localStorage / session)
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "owner") {
      router.push("/login"); // redirect kalau bukan owner
    }
  }, [router]);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg shadow bg-white">
          <h2 className="font-semibold mb-2">Kelola Data Kos</h2>
          <p>CRUD kamar kos, update fasilitas, dll.</p>
        </div>

        <div className="p-4 border rounded-lg shadow bg-white">
          <h2 className="font-semibold mb-2">Review & Komentar</h2>
          <p>Lihat & balas komentar dari society.</p>
        </div>

        <div className="p-4 border rounded-lg shadow bg-white">
          <h2 className="font-semibold mb-2">Transaksi & Histori</h2>
          <p>Lihat pemesanan kos berdasarkan tanggal & bulan.</p>
        </div>
      </div>
    </main>
  );
}
