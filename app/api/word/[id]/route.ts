import { NextResponse } from "next/server";

import {
  Document,
  Packer,
  Paragraph,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  TextRun,
  ImageRun,
} from "docx";

import fs from "fs";
import path from "path";

import {
  formatDate,
} from "@/utils/formatDate";

import {
  getReportById,
} from "@/services/reportService";

function createRow(
  label: string,
  value?: string | null
) {
  return new TableRow({
    children: [

      new TableCell({
        width: {
          size: 30,
          type: WidthType.PERCENTAGE,
        },

        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: label,
                bold: true,
              }),
            ],
          }),
        ],
      }),

      new TableCell({
        width: {
          size: 70,
          type: WidthType.PERCENTAGE,
        },

        children: [
          new Paragraph(
            value || "-"
          ),
        ],
      }),

    ],
  });
}

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {

  const { id } =
    await params;

  const reporte =
    await getReportById(id);

  const logoPath =
    path.join(
      process.cwd(),
      "public",
      "logo-to.png"
    );

  const logoBuffer =
    fs.readFileSync(
      logoPath
    );

  const doc =
    new Document({

      sections: [

        {

          children: [

            new Paragraph({
              alignment:
                AlignmentType.CENTER,

              children: [
                new ImageRun({
                  type: "png",

                  data:
                    logoBuffer,

                  transformation: {
                    width: 120,
                    height: 120,
                  },
                }),
              ],
            }),

            new Paragraph({
              alignment:
                AlignmentType.CENTER,
                              children: [
                new TextRun({
                  text:
                    "UNIVERSIDAD AUTÓNOMA DEL ESTADO DE MÉXICO",

                  bold: true,

                  size: 28,
                }),
              ],
            }),

            new Paragraph({
              alignment:
                AlignmentType.CENTER,

              text:
                "Facultad de Medicina",
            }),

            new Paragraph({
              alignment:
                AlignmentType.CENTER,

              text:
                "Licenciatura en Terapia Ocupacional",
            }),

            new Paragraph(""),

            new Paragraph({
              alignment:
                AlignmentType.CENTER,

              heading:
                HeadingLevel.HEADING_1,

              text:
                "INFORME DE ATENCIÓN Y SEGUIMIENTO",
            }),

            new Paragraph(""),

            new Paragraph({
              heading:
                HeadingLevel.HEADING_2,

              text:
                "DATOS GENERALES",
            }),

            new Table({
              width: {
                size: 100,
                type:
                  WidthType.PERCENTAGE,
              },

              rows: [

                createRow(
                  "Folio",
                  reporte.folio
                ),

                createRow(
                  "Estado",
                  reporte.estado
                ),

                createRow(
                  "Fecha recepción",

                  reporte.fechaRecepcion
                    ? formatDate(
                        reporte.fechaRecepcion
                      )
                    : "-"
                ),

                createRow(
                  "Fecha cierre",

                  reporte.fechaCierre
                    ? formatDate(
                        reporte.fechaCierre
                      )
                    : "-"
                ),

              ],
            }),

            new Paragraph(""),

            new Paragraph({
              heading:
                HeadingLevel.HEADING_2,

              text:
                "DATOS DEL REPORTANTE",
            }),
                        new Table({
              width: {
                size: 100,
                type:
                  WidthType.PERCENTAGE,
              },

              rows: [

                createRow(
                  "Nombre",
                  reporte.nombre
                ),

                createRow(
                  "Correo",
                  reporte.correo
                ),

                createRow(
                  "Teléfono",
                  reporte.telefono
                ),

                createRow(
                  "Número de cuenta",
                  reporte.numeroCuenta
                ),

                createRow(
                  "Semestre",
                  reporte.semestre
                ),

              ],
            }),

            new Paragraph(""),

            new Paragraph({
              heading:
                HeadingLevel.HEADING_2,

              text:
                "DATOS DEL REPORTE",
            }),

            new Table({
              width: {
                size: 100,
                type:
                  WidthType.PERCENTAGE,
              },

              rows: [

                createRow(
                  "Tipo usuario",
                  reporte.tipoUsuario
                ),

                createRow(
                  "Tipo reporte",
                  reporte.tipoReporte
                ),

                createRow(
                  "Asunto",
                  reporte.asunto
                ),

                createRow(
                  "Lugar incidente",
                  reporte.lugarIncidente
                ),

                createRow(
                  "Involucrados",
                  reporte.involucrados
                ),

              ],
            }),

            new Paragraph(""),

            new Paragraph({
              heading:
                HeadingLevel.HEADING_2,

              text:
                "DESCRIPCIÓN DE LOS HECHOS",
            }),

            new Paragraph(
              reporte.descripcion || "-"
            ),

            new Paragraph(""),
                        new Paragraph({
              heading:
                HeadingLevel.HEADING_2,

              text:
                "ACCIONES REALIZADAS",
            }),

            new Paragraph(
              reporte.accionesRealizadas || "-"
            ),

            new Paragraph(""),

            new Paragraph({
              heading:
                HeadingLevel.HEADING_2,

              text:
                "OBSERVACIONES",
            }),

            new Paragraph(
              reporte.observaciones || "-"
            ),

            new Paragraph(""),

            new Paragraph({
              heading:
                HeadingLevel.HEADING_2,

              text:
                "RESOLUCIÓN",
            }),

            new Paragraph(
              reporte.resolucion || "-"
            ),

            new Paragraph(""),

            new Paragraph({
              alignment:
                AlignmentType.CENTER,

              children: [
                new TextRun({
                  text:
                    "────────────────────────────",
                }),
              ],
            }),

            new Paragraph(""),

            new Paragraph({
              alignment:
                AlignmentType.CENTER,

              children: [
                new TextRun({
                  text:
                    "Documento generado automáticamente por el Sistema de Gestión de Reportes de la Coordinación de Terapia Ocupacional.",

                  italics: true,
                }),
              ],
            }),

            new Paragraph({
              alignment:
                AlignmentType.CENTER,

              children: [
                new TextRun({
                  text:
                    `Fecha de emisión: ${new Date().toLocaleDateString("es-MX")}`,

                  italics: true,
                }),
              ],
            }),

          ],

        },

      ],

    });

    const buffer =
      await Packer.toBuffer(
        doc
      );

    return new NextResponse(
      new Uint8Array(buffer),
            {
        headers: {

          "Content-Type":
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

          "Content-Disposition":
            `attachment; filename="${reporte.folio}.docx"`,

        },
      }
    );

}