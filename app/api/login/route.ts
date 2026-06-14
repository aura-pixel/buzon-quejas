import { NextResponse }
from "next/server";

import {
  getAdminPassword,
} from "@/services/adminService";

export async function POST(
  request: Request
) {

  try {

    const body =
      await request.json();

    const admin =
      await getAdminPassword();

    if (!admin) {

      return NextResponse.json(
        {
          success: false,
          message:
            "Administrador no encontrado",
        },
        {
          status: 404,
        }
      );

    }

    if (
      body.password ===
      admin.password
    ) {

      return NextResponse.json({
        success: true,
      });

    }

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 401,
      }
    );

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );

  }

}