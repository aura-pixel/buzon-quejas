"use server";

import {
  updateReport,
  getReportByFolio,
} from "@/services/reportService";

export async function saveReport(
  id: string,
  data: {
    estado: string;
    observaciones: string;
    accionesRealizadas: string;
    resolucion: string;
  }
) {

  await updateReport(
    id,
    {
      ...data,

      ...(data.estado === "resuelto"
        ? {
            fechaCierre:
              new Date().toISOString(),
          }
        : {}),
    }
  );

}

export async function searchReport(
  folio: string
) {
  const report =
    await getReportByFolio(folio);

  if (!report) return null;

  return JSON.parse(
    JSON.stringify(report)
  );
}