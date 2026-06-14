import {
  getReportById
} from "@/services/reportService";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function SeguimientoPage({
  params,
}: Props) {

  const { id } =
    await params;

    const reporte =
  await getReportById(id);

  console.log(reporte);

  return (

  <main className="p-4 md:p-10">

    <h1 className="text-2xl md:text-3xl font-bold mb-8">
      Expediente
    </h1>

    <div className="space-y-4">

      <p>
        <strong>Folio:</strong>
        {" "}
        {reporte.folio}
      </p>

      <p>
        <strong>Estado:</strong>
        {" "}
        {reporte.estado}
      </p>

      <p>
        <strong>Asunto:</strong>
        {" "}
        {reporte.asunto}
      </p>

      <p>
        <strong>Correo:</strong>
        {" "}
        {reporte.correo}
      </p>

      <p>
        <strong>Descripción:</strong>
      </p>

      <p className="break-words">
  {reporte.descripcion}
</p>

    </div>

  </main>

);

}