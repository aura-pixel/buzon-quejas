"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  async function handleLogin() {

    setError("");

    const response =
      await fetch(
        "/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            password,
          }),
        }
      );

    const data =
      await response.json();

    if (data.success) {

      sessionStorage.setItem(
        "admin-auth",
        "true"
      );

      router.push("/admin");

      return;
    }

    setError(
      "Contraseña incorrecta"
    );
  }

  return (

    <main
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-slate-100
      "
    >

      <div
  className="
    bg-white
    p-6
    md:p-10
    rounded-2xl
    shadow-2xl
border
border-slate-200
    w-full
    max-w-md
    mx-4
  "
>

        <img
          src="/logo-to.png"
          alt="Logo"
          className="
            h-16 md:h-28
            mx-auto
            mb-6
          "
        />

        <h1
          className="
            text-2xl
            font-bold
            text-center
            text-black
          "
        >
          Panel de Coordinación
        </h1>

        <p
          className="
            text-center
            text-slate-500
            mt-2
            mb-6
          "
        >
          Terapia Ocupacional
        </p>

        <input
          type="password"
          autoComplete="new-password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          className="
  w-full
  border
  rounded-lg
  p-3
  bg-white
  text-slate-900
"
        />

        {error && (

          <p
            className="
              text-red-500
              text-sm
              mt-2
            "
          >
            {error}
          </p>

        )}

        <button
          onClick={handleLogin}
          className="
            w-full
            mt-4
            bg-emerald-600
            hover:bg-emerald-700
            text-white
            p-3
            rounded-lg
          "
        >
          Ingresar
        </button>

      </div>

    </main>

  );

}