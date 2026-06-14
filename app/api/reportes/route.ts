import { NextResponse } from "next/server";

import { createReport } from "@/services/reportService";
import { reportSchema } from "@/utils/reportSchema";

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const validation =
      reportSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          errors:
            validation.error.flatten(),
        },
        {
          status: 400,
        }
      );
    }

    const report =
      await createReport(
        validation.data
      );

    return NextResponse.json({
      success: true,
      message: "Reporte recibido",
      folio: report.folio,
    });

  } catch (error: any) {

    console.error(
      "ERROR:",
      error
    );

    console.error(
      "MENSAJE:",
      error?.message
    );

    console.error(
      "STACK:",
      error?.stack
    );

    return NextResponse.json(
      {
        success: false,
        error: error?.message,
      },
      {
        status: 500,
      }
    );
  }
}