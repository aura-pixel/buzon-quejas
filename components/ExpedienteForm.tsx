"use client";

import { useState } from "react";

export default function ExpedienteForm({
  reporte,
}: any) {

  const [estado, setEstado] =
    useState(reporte.estado);

  return (
    <div className="space-y-4">

      <h1 className="text-3xl font-bold">
        Expediente
      </h1>

      <p>
        <strong>Folio:</strong>
        {" "}
        {reporte.folio}
      </p>

      <div>
        <label>
          Estado
        </label>

        <select
          value={estado}
          onChange={(e) =>
            setEstado(e.target.value)
          }
        >
          <option value="recibido">
            Recibido
          </option>

          <option value="resuelto">
            Resuelto
          </option>
        </select>

      </div>

      <button>
        Guardar
      </button>

    </div>
  );
}