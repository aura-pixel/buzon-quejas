import { NextResponse } from "next/server";
import { getReports } from "@/services/reportService";

export async function GET() {

  try {

    const reports =
      await getReports();

    return NextResponse.json(
      reports
    );

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false
      },
      {
        status: 500
      }
    );
  }
}
