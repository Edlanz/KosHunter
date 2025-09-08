"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function UserDashboard() {
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "user") {
      router.push("/login"); // redirect kalau bukan user
    }
  }, [router]);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">🏠 Dashboard Society</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg shadow bg-white">
          <h2 className="font-semibold mb-2">Cari Kos</h2>
          <p>Lihat daftar kos yang tersedia dan filter berdasarkan gender kamar.</p>
        </div>

        <div className="p-4 border rounded-lg shadow bg-white">
          <h2 className="font-semibold mb-2">Komentar</h2>
          <p>Tulis komentar & lihat review dari pengguna lain.</p>
        </div>

        <div className="p-4 border rounded-lg shadow bg-white">
          <h2 className="font-semibold mb-2">Booking</h2>
          <p>Cetak bukti / nota pemesanan kos.</p>
        </div>
      </div>
    </main>
  );
}
