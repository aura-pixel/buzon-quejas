import { generateFolio } from "@/utils/generateFolio";
import { tablesDB } from "@/lib/appwrite";
import { ID } from "node-appwrite";
import {
  sendCoordinatorEmail,
  sendUserEmail,
} from "@/lib/email";

export async function createReport(
  data: any
) {

  const folio = generateFolio();

  const report = {
  ...data,
  folio,
  estado: "recibido",
  prioridad: "media",
  fechaRecepcion:
    new Date().toISOString(),
};

  console.log(
    "Reporte procesado:",
    report
  );

  console.log(
  process.env.APPWRITE_PROJECT_ID
);

await tablesDB.createRow(
  process.env.APPWRITE_DATABASE_ID!,
  "reportes",
  ID.unique(),
  {
    ...report,
  }
);

await sendCoordinatorEmail(
  report
);

await sendUserEmail(
  report
);

  return report;
}



export async function getReports() {

  const response =
    await tablesDB.listRows(
      process.env.APPWRITE_DATABASE_ID!,
      "reportes"
    );

  return response.rows;
}

export async function getReportById(
  id: string
) {

  const report =
    await tablesDB.getRow(
      process.env.APPWRITE_DATABASE_ID!,
      "reportes",
      id
    );

  return report;
}

export async function getReportByFolio(
  folio: string
) {
  const response = await tablesDB.listRows(
    process.env.APPWRITE_DATABASE_ID!,
    "reportes"
  );

  return (
    response.rows.find(
      (report: any) =>
        report.folio === folio
    ) || null
  );
}

export async function updateReport(
  id: string,
  data: any
) {

  const report =
    await tablesDB.updateRow(
      process.env.APPWRITE_DATABASE_ID!,
      "reportes",
      id,
      {
        ...data,
        ultimaActualizacion:
          new Date().toISOString(),
      }
    );

  return report;
}
