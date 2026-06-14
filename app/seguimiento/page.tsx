"use client";

import { useState } from "react";
import { searchReport } from "../actions/reportActions";

import { formatDate }
from "@/utils/formatDate";

import { getStatusLabel }
from "@/utils/getStatusLabel";

import { getStatusClass }
from "@/utils/getStatusClass";

export default function SeguimientoPage() {
  const [folio, setFolio] = useState("");
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] =
  useState(false);

  async function handleSearch() {
    if (!folio.trim()) return;

    setLoading(true);

    try {
      const result = await searchReport(folio);

if (!result) {
  setReport(null);
  setNotFound(true);
} else {
  setReport(result);
  setNotFound(false);
}
    } catch (error) {
      console.error(error);
      setReport(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-yellow-50 flex items-center justify-center p-6">
      <div
        className="
          max-w-xl
          w-full
          bg-white/70
          backdrop-blur-md
          rounded-3xl
          shadow-xl
          p-6 md:p-10
          text-center
        "
      >
        <h1 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
          Consultar Seguimiento
        </h1>

        {notFound && (
  <div
    className="
      mt-6
      rounded-xl
      border
      border-amber-300
      bg-amber-50
      p-4
      text-amber-800
      text-sm
    "
  >
    ⚠️ No se encontró ningún reporte con ese folio.
  </div>
)}

        <p className="text-slate-600 mb-8">
          Ingresa el folio asignado a tu reporte para consultar
          el estado actual de atención.
        </p>

        <input
  type="text"
  placeholder="Ej. TO-2026-7104"
  value={folio}
  onChange={(e) => setFolio(e.target.value)}
  className="
    w-full
    p-4
    rounded-xl
    border
    border-slate-300
    mb-6
    text-slate-800
    placeholder:text-slate-400
  "
/>

        <button
          onClick={handleSearch}
          disabled={loading}
          className="
            w-full
            bg-emerald-700
            text-white
            py-4
            rounded-xl
            font-semibold
            hover:bg-emerald-800
            transition
            disabled:opacity-50
          "
        >
          {loading ? "Consultando..." : "Consultar Folio"}
        </button>

        {report && (
  <div
    className="
      mt-8
      text-left
      bg-white
      rounded-xl
      border
      p-6
      text-slate-800
    "
  >
    <h2
      className="
        font-bold
        text-lg
        mb-4
        text-emerald-800
      "
    >
      Estado del Reporte
    </h2>

    <div className="overflow-hidden rounded-lg border">
      <table className="w-full">
        <tbody>
          <tr className="border-b">
            <td className="bg-slate-50 px-4 py-3 font-semibold w-1/3">
              Folio
            </td>
            <td className="px-4 py-3">
              {report.folio || "No disponible"}
            </td>
          </tr>

          <tr className="border-b">
  <td className="bg-slate-50 px-4 py-3 font-semibold">
    Estado
  </td>

  <td className="px-4 py-3">
  <span
    className={`
      inline-flex
      px-3
      py-1
      rounded-full
      text-sm
      font-medium
      ${getStatusClass(report.estado)}
    `}
  >
    {getStatusLabel(report.estado)}
  </span>
</td>
</tr>

          <tr className="border-b">
            <td className="bg-slate-50 px-4 py-3 font-semibold">
              Fecha de recepción
            </td>
            <td className="px-4 py-3">
              {report.fechaRecepcion
                ? formatDate(report.fechaRecepcion)
                : "No disponible"}
            </td>
          </tr>

          <tr className="border-b">
            <td className="bg-slate-50 px-4 py-3 font-semibold">
              Asunto
            </td>
            <td className="px-4 py-3">
              {report.asunto || "No proporcionado"}
            </td>
          </tr>

          <tr>
            <td className="bg-slate-50 px-4 py-3 font-semibold align-top">
              Descripción
            </td>
            <td className="px-4 py-3 break-words">
              {report.descripcion || "No proporcionado"}
            </td>
          </tr>
        </tbody>
      </table>
      
    </div>
  </div>
)}
</div>
    </main>
  );
}