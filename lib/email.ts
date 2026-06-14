import { Resend } from "resend";

const resend =
  new Resend(
    process.env.RESEND_API_KEY
  );

export async function
sendCoordinatorEmail(
  report: any
) {

  await resend.emails.send({

    from:
      "onboarding@resend.dev",

    to:
      process.env.COORDINADOR_EMAIL!,

    subject:
      `Nuevo reporte - ${report.folio}`,

    html: `

<div
  style="
    max-width:700px;
    margin:auto;
    font-family:Arial,sans-serif;
    border:1px solid #d1d5db;
    border-radius:12px;
    overflow:hidden;
  "
>

  <div
    style="
      background:#047857;
      color:white;
      padding:20px;
      text-align:center;
    "
  >

    <h2>
      UNIVERSIDAD AUTÓNOMA DEL ESTADO DE MÉXICO
    </h2>

    <p>
      Facultad de Medicina
    </p>

    <p>
      Licenciatura en Terapia Ocupacional
    </p>

  </div>

  <div
    style="
      padding:30px;
    "
  >

    <h3>
      Nuevo reporte recibido
    </h3>

    <table
      style="
        width:100%;
        border-collapse:collapse;
      "
    >

      <tr>
        <td><strong>Folio</strong></td>
        <td>${report.folio}</td>
      </tr>

      <tr>
        <td><strong>Nombre</strong></td>
        <td>${report.nombre}</td>
      </tr>

      <tr>
        <td><strong>Correo</strong></td>
        <td>${report.correo}</td>
      </tr>

      <tr>
        <td><strong>Asunto</strong></td>
        <td>${report.asunto}</td>
      </tr>

      <tr>
        <td><strong>Tipo</strong></td>
        <td>${report.tipoReporte}</td>
      </tr>

    </table>

  </div>

  <div
    style="
      background:#f8fafc;
      padding:15px;
      text-align:center;
      font-size:12px;
      color:#64748b;
    "
  >
    Sistema de Gestión de Reportes
    <br>
    Coordinación de Terapia Ocupacional
  </div>

</div>

`,
  });

}

export async function
sendUserEmail(
  report: any
) {

  await resend.emails.send({

    from:
      "onboarding@resend.dev",

    to:
      report.correo,

    subject:
      `Folio de seguimiento - ${report.folio}`,

    html: `

<div
  style="
    max-width:700px;
    margin:auto;
    font-family:Arial,sans-serif;
    border:1px solid #d1d5db;
    border-radius:12px;
    overflow:hidden;
  "
>

  <div
    style="
      background:#047857;
      color:white;
      padding:20px;
      text-align:center;
    "
  >

    <h2>
      UNIVERSIDAD AUTÓNOMA DEL ESTADO DE MÉXICO
    </h2>

    <p>
      Facultad de Medicina
    </p>

    <p>
      Licenciatura en Terapia Ocupacional
    </p>

  </div>

  <div
    style="
      padding:30px;
    "
  >

    <h3>
      Reporte recibido correctamente
    </h3>

    <p>
      Hemos recibido tu reporte y ha sido registrado en el sistema.
    </p>

    <div
      style="
        background:#ecfdf5;
        border:1px solid #10b981;
        padding:20px;
        border-radius:8px;
        text-align:center;
        margin:20px 0;
      "
    >

      <p>
        Folio de seguimiento
      </p>

      <h1
        style="
          color:#047857;
          margin:0;
        "
      >
        ${report.folio}
      </h1>

    </div>

    <p>
      Conserva este folio para consultar el estado de tu reporte.
    </p>

  </div>

  <div
    style="
      background:#f8fafc;
      padding:15px;
      text-align:center;
      font-size:12px;
      color:#64748b;
    "
  >
    Sistema de Gestión de Reportes
    <br>
    Coordinación de Terapia Ocupacional
  </div>

</div>

`,

  });

}