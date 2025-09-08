"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function LoginPage() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [message, setMessage] = useState("");
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        try {
            e.preventDefault();

            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            if (data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("role", data.role);
               
                if (data.role === "owner" || data.role === "admin") {
                    router.push("/dashboard/admin");
                } else if (data.role === "user") {
                    router.push("/dashboard/user");
                }
            }
            setMessage(data.message || data.error);

        } catch (error) {
            console.log(error);
            toast(`something wrong`,
                {
                    containerId: `toastLogin`,
                    type: "error"
                }
            )
        }
    }

    return (
        <div className="flex justify-center items-center h-screen bg-slate-600">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-2xl shadow-lg w-96"
            >
                <h2 className="text-2xl font-bold mb-4 text-center text-black">Login</h2>
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 border rounded mb-2 border-black text-black"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-2 border rounded mb-4 border-black text-black"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button
                    type="submit"
                    className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
                >
                    Login
                </button>
                {message && <p className="mt-2 text-center">{message}</p>}
            </form>
        </div>
    );
}