import { z } from "zod";

export const reportSchema = z
  .object({
    tipoUsuario: z.enum(["estudiante", "docente"]),

    tipoReporte: z.enum([
      "confidencial",
      "anonimo",
    ]),

    nombre: z.string().optional(),

    numeroCuenta: z
      .string()
      .optional(),

    semestre: z.string().optional(),

    correo: z
      .string()
      .email("Ingresa un correo válido"),

    telefono: z.string().optional(),

    asunto: z
      .string()
      .min(5, "El asunto es demasiado corto"),

    descripcion: z
      .string()
      .min(
        20,
        "Describe mejor la situación"
      ),

    lugarIncidente: z.string().optional(),

    fechaIncidente: z.string().optional(),

    involucrados: z.string().optional(),

    enlaceDrive: z.string().optional(),
  })

  .superRefine((data, ctx) => {

    // Si es confidencial → nombre obligatorio
    if (
      data.tipoReporte === "confidencial" &&
      !data.nombre
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["nombre"],
        message:
          "El nombre es obligatorio",
      });
    }

    // Si es estudiante confidencial → numero obligatorio
    if (
      data.tipoUsuario === "estudiante" &&
      data.tipoReporte === "confidencial"
    ) {
      if (!data.numeroCuenta) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["numeroCuenta"],
          message:
            "El número de cuenta es obligatorio",
        });
      }

      else if (
        !/^\d{7}$/.test(data.numeroCuenta)
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["numeroCuenta"],
          message:
            "Debe tener 7 dígitos",
        });
      }
    }
  });