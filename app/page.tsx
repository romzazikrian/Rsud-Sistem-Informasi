"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function HomePage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const data = await res.json();

    setLoading(false);

    if (!data.success) {
      setError(data.message);
      return;
    }

    router.push("/admin");
  }

  return (
    <div className="min-h-screen flex">
      <div className="flex flex-1 items-center justify-center bg-slate-100">
        <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-xl">

          <div className="mb-8 text-center">
            <Image
              src="/logo/logo.png"
              alt="Logo"
              width={80}
              height={80}
              className="mx-auto mb-4"
            />

            <h2 className="text-3xl font-bold text-slate-800">
              Login Admin
            </h2>

            <p className="text-gray-500">
              Silakan login untuk melanjutkan
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-medium">
                Nama Admin
              </label>

              <input
                type="text"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                placeholder="Masukkan nama admin"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="Masukkan password"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-teal-600"
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-100 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
            >
              {loading ? "Memproses..." : "Login"}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}