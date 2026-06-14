"use client";

import { useEffect, useState } from "react";
import {
  saveReport,
} from "@/app/actions/reportActions";
import { formatDate } from "@/utils/formatDate";
import { useRouter } from "next/navigation";

export default function AdminPage() {

  const router = useRouter();

  const [search, setSearch] =
    useState("");

  const [reportes, setReportes] =
    useState<any[]>([]);

  const [
    reporteSeleccionado,
    setReporteSeleccionado,
  ] = useState<any>(null);

  const [observaciones,
    setObservaciones] =
    useState("");

  const [accionesRealizadas,
    setAccionesRealizadas] =
    useState("");

  const [resolucion,
    setResolucion] =
    useState("");

  useEffect(() => {

  const auth =
    sessionStorage.getItem(
      "admin-auth"
    );

  if (!auth) {

    router.push(
      "/login"
    );

  }

}, [router]);

function handleLogout() {

  sessionStorage.removeItem(
    "admin-auth"
  );

  router.push(
    "/login"
  );

}

  const pendientes =
  Array.isArray(reportes)
    ? reportes
        .filter(
          (r) =>
            r.estado !== "resuelto"
        )
        .filter(
          (r) =>
            r.folio
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
        )
    : [];

const resueltos =
  Array.isArray(reportes)
    ? reportes
        .filter(
          (r) =>
            r.estado === "resuelto"
        )
        .filter(
          (r) =>
            r.folio
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
        )
    : [];

  async function handleSave() {

  if (!reporteSeleccionado)
    return;

  await saveReport(
    reporteSeleccionado.$id,
    {
      estado:
        reporteSeleccionado.estado,
      observaciones,
      accionesRealizadas,
      resolucion,
    }
  );

  window.open(
    `/api/word/${reporteSeleccionado.$id}`,
    "_blank"
  );

  setModalAbierto(false);

  window.location.reload();

}

  const [
    modalAbierto,
    setModalAbierto,
  ] = useState(false);

  const [modalResumen,
  setModalResumen] =
  useState(false);

  useEffect(() => {

    async function loadReports() {

  try {

    const response =
      await fetch(
        "/api/admin/reportes"
      );

    const data =
      await response.json();

    if (
      Array.isArray(data)
    ) {
      setReportes(data);
    } else {
      setReportes([]);
    }

  } catch (error) {

    console.error(error);

    setReportes([]);

  }

}

    loadReports();

  }, []);

  return (

    <>
       <main
  className="
    p-4
    md:p-10
    min-h-screen
    text-slate-900
    bg-zinc-100
  "
>

    <div
  className="
    bg-white
    rounded-2xl
    shadow-sm
    border
    border-slate-200
    p-6
    mb-8
  "
>

  <div
    className="
      flex
      flex-col
      md:flex-row
      items-center
      justify-between
      gap-6
    "
  >

    {/* LOGO + FACULTAD */}

    <div
      className="
        flex
        items-center
        gap-4
      "
    >

      <img
        src="/logo-to.png"
        alt="Logo Terapia Ocupacional"
        className="h-16 md:h-20 w-auto"
      />

      <div>

        <h2
          className="
            text-lg
            font-bold
            text-slate-900
          "
        >
          Facultad de Medicina
        </h2>

        <p
          className="
            text-slate-600
          "
        >
          Coordinación de Terapia Ocupacional
        </p>

      </div>

    </div>

    {/* TITULO */}

    <div
      className="
        text-center
        flex-1
      "
    >

      <h1
        className="
          text-2xl md:text-4xl
          font-bold
          text-slate-900
        "
      >
        Buzón de Quejas y Sugerencias
      </h1>

      <p
        className="
          mt-2
          text-slate-500
        "
      >
        Panel de Coordinación
      </p>

    </div>

    {/* ESPACIADOR */}

    <div className="hidden md:block w-56" />

    <button
  onClick={handleLogout}
  className="
    px-4
    py-2
    rounded-lg
    bg-slate-700
    text-white
    hover:bg-slate-800
    transition
  "
>
  Cerrar sesión
</button>

  </div>

</div>

        <div className="mb-6">
  <input
    type="text"
    placeholder="Buscar folio..."
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
    className="
      w-full
      max-w-md
      px-4
      py-3
      rounded-lg
      border
      bg-white
text-slate-900
border-slate-300
      
    "
  />
</div>

<div
  className="
    grid
    md:grid-cols-3
    gap-4
    mb-8
  "
>

  <div
    className="
      bg-white
border
border-slate-200
shadow-sm
      p-5
      rounded-xl
      border
    "
  >
    <p className="text-slate-400">
      Total de reportes
    </p>

    <h2 className="text-4xl font-bold text-slate-800">
      {reportes.length}
    </h2>
  </div>

  <div
    className="
      bg-white
border
shadow-sm
      p-5
      rounded-xl
      border
      border-slate-200
    "
  >
    <p className="text-slate-400">
      Pendientes de atención
    </p>

    <h2 className="text-3xl font-bold text-amber-600">
      {pendientes.length}
    </h2>
  </div>

  <div
    className="
      bg-white
border
border-slate-200
shadow-sm
      p-5
      rounded-xl
      border
    "
  >
    <p className="text-slate-400">
      Casos resueltos
    </p>

    <h2 className="text-3xl font-bold text-emerald-600">
      {resueltos.length}
    </h2>
  </div>

</div>

        <h1 className="text-3xl font-bold mb-6">
          Reportes
        </h1>
      

        <div className="overflow-x-auto">

          <table
            className="
              w-full
              border
              border-slate-700
              rounded-xl
              overflow-hidden
            "
          >

            <thead>

              <tr className="bg-amber-50
border-slate-200">

                <th className="p-4 text-left">
                  Folio
                </th>

                <th className="p-4 text-left">
  Fecha
</th>

                <th className="p-4 text-left">
                  Estado
                </th>

                <th className="p-4 text-left">
                  Usuario
                </th>

                <th className="p-4 text-left">
                  Tipo
                </th>

                <th className="p-4 text-left">
                  Asunto
                </th>

                <th className="p-4 text-center">
                  Acción
                </th>

              </tr>

            </thead>

            <tbody>

              {pendientes.map((reporte) => (

                <tr
                  key={reporte.$id}
                  className="
                    border-t
                    border-slate-700
                    hover:bg-slate-50
                  "
                >

                  <td className="p-4">
                    {reporte.folio}
                  </td>

<td className="p-4">
  {formatDate(
    reporte.fechaRecepcion
  )}
</td>

                  <td className="p-4">

  <span
    className={`
      px-3
      py-1
      rounded-full
      text-sm
      font-medium

      ${
        reporte.estado ===
        "resuelto"
          ? `
            bg-green-500/20
            text-green-400
          `
          : `
            bg-yellow-500/20
            text-yellow-400
          `
      }
    `}
  >
    {reporte.estado}
  </span>

</td>

                  <td className="p-4">
                    {reporte.tipoUsuario}
                  </td>

                  <td className="p-4">
                    {reporte.tipoReporte}
                  </td>

                  <td className="p-4">
                    {reporte.asunto}
                  </td>

                  <td className="p-4 text-center">

                    <button
                      onClick={() => {

  setReporteSeleccionado(
    reporte
  );

  setObservaciones(
    reporte.observaciones || ""
  );

  setAccionesRealizadas(
    reporte.accionesRealizadas || ""
  );

  setResolucion(
    reporte.resolucion || ""
  );

  setModalAbierto(
    true
  );

}}
                      className="
  px-4
  py-2
  rounded-lg
  bg-teal-700
  hover:bg-teal-800
  text-white
  transition
"
                    >
                      Ver
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <h2
  className="
    text-2xl
    font-bold
    mt-10
    mb-4
  "
>
  Reportes Resueltos
</h2>

<table
            className="
              w-full
              border
              border-slate-700
              rounded-xl
              overflow-hidden
            "
          >

            <thead>

              <tr className="bg-emerald-50">

                <th className="p-4 text-left">
                  Folio
                </th>

                <th className="p-4 text-left">
  Fecha
</th>

                <th className="p-4 text-left">
                  Estado
                </th>

                <th className="p-4 text-left">
                  Usuario
                </th>

                <th className="p-4 text-left">
                  Tipo
                </th>

                <th className="p-4 text-left">
                  Asunto
                </th>

                <th className="p-4 text-center">
                  Acción
                </th>

              </tr>

            </thead>

            <tbody>

              {resueltos.map((reporte) => (

                <tr
                  key={reporte.$id}
                  className="
                    border-t
                    border-slate-700
                    hover:bg-slate-50
                  "
                >

                  <td className="p-4">
                    {reporte.folio}
                  </td>

                  <td className="p-4">
  {formatDate(
    reporte.fechaRecepcion
  )}
</td>

                 <td className="p-4">

  <span
    className={`
      px-3
      py-1
      rounded-full
      text-sm
      font-medium

      ${
        reporte.estado ===
        "resuelto"
          ? `
            bg-green-500/20
            text-green-400
          `
          : `
            bg-yellow-500/20
            text-yellow-400
          `
      }
    `}
  >
    {reporte.estado}
  </span>

</td>

                  <td className="p-4">
                    {reporte.tipoUsuario}
                  </td>

                  <td className="p-4">
                    {reporte.tipoReporte}
                  </td>

                  <td className="p-4">
                    {reporte.asunto}
                  </td>

                  <td className="px-4 py-3">

  <div
    className="
      flex
      items-center
      gap-2
      justify-end
    "
  >

    <button
      onClick={() =>
        openExpediente(
          reporte
        )
      }
      className="
        bg-teal-600
        hover:bg-teal-700
        text-white
        px-4
        py-2
        rounded-lg
        text-sm
      "
    >
      Ver
    </button>

    <a
      href={`/api/word/${reporte.$id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-4
        py-2
        rounded-lg
        text-sm
      "
    >
      Descargar
    </a>

  </div>

</td>

                </tr>

              ))}

            </tbody>

          </table>
        </div>


      </main>

      {modalAbierto &&
        reporteSeleccionado && (

        <div
          className="
            fixed
            inset-0
            bg-black/70
            flex
            items-center
            justify-center
            z-50
          "
        >

          <div
  className="
    bg-slate-900
    text-white
    p-4
    md:p-4 md:p-8
    rounded-2xl
    w-full
    max-w-5xl
    mx-4
    max-h-[90vh]
    overflow-y-auto
    shadow-2xl
  "
>

            <h2
              className="
                text-2xl
                font-bold
                mb-4
              "
            >
              Expediente
            </h2>

            <p className="text-slate-400 mt-1">
  Folio {reporteSeleccionado.folio}
</p>

<div
  className="
    grid
    md:grid-cols-3
    gap-4
    mt-6
    mb-6
  "
>

 <div
  className="
    bg-slate-800
    p-4
    rounded-xl
  "
>

  <p
    className="
      text-slate-400
      text-sm
      mb-2
    "
  >
    Estado
  </p>

  <select
    value={reporteSeleccionado.estado}
    onChange={(e) =>
      setReporteSeleccionado({
        ...reporteSeleccionado,
        estado: e.target.value,
      })
    }
    className="
      w-full
      bg-slate-700
      rounded-lg
      px-3
      py-2
      border
      border-slate-600
    "
  >
    <option value="recibido">
      Recibido
    </option>

    <option value="resuelto">
      Resuelto
    </option>

  </select>

</div>

  <div
    className="
      bg-slate-800
      p-4
      rounded-xl
    "
  >
    <p className="text-slate-400 text-sm">
      Correo
    </p>

    <p className="mt-1">
      {reporteSeleccionado.correo}
    </p>
  </div>

  <div
    className="
      bg-slate-800
      p-4
      rounded-xl
    "
  >
    <p className="text-slate-400 text-sm">
      Tipo
    </p>

    <p className="mt-1">
      {reporteSeleccionado.tipoReporte}
    </p>
  </div>

</div>

            <div className="mt-4">


  {reporteSeleccionado.estado ===
  "resuelto" && (

  <div className="mt-6">

    <h3 className="font-bold mb-4">
      Informe Final
    </h3>

    <textarea
  value={observaciones}
  onChange={(e) =>
    setObservaciones(
      e.target.value
    )
  }
  placeholder="Observaciones"
  className="
    w-full
    p-3
    rounded-lg
    bg-slate-800
    mb-3
  "
/>

  <textarea
  value={accionesRealizadas}
  onChange={(e) =>
    setAccionesRealizadas(
      e.target.value
    )
  }
  placeholder="Acciones realizadas"
  className="
    w-full
    p-3
    rounded-lg
    bg-slate-800
    mb-3
  "
/>

   <textarea
  value={resolucion}
  onChange={(e) =>
    setResolucion(
      e.target.value
    )
  }
  placeholder="Resolución"
  className="
    w-full
    p-3
    rounded-lg
    bg-slate-800
  "
/>

  </div>

  

)}

</div>

<hr className="border-slate-700 my-6" />

<h3
  className="
    text-lg
    font-semibold
    mb-4
  "
>
  Información del reporte
</h3>

            <div
  className="
    bg-slate-800
    p-4
    rounded-xl
    mb-4
  "
>
  <p className="text-slate-400 text-sm">
    Asunto
  </p>

  <p className="mt-2">
    {reporteSeleccionado.asunto}
  </p>
</div>


           <div
  className="
    bg-slate-800
    p-5
    rounded-xl
    mt-4
  "
>

  <p
    className="
      text-slate-400
      text-sm
      mb-3
    "
  >
    Descripción
  </p>

  <p className="leading-relaxed">
    {reporteSeleccionado.descripcion}
  </p>

</div>
<div
  className="
    flex
    justify-end
    gap-3
    mt-8
    pt-6
    border-t
    border-slate-700
  "
>

  <button
    onClick={() =>
      setModalAbierto(false)
    }
    className="
      px-5
      py-2
      rounded-lg
      bg-slate-700
      hover:bg-slate-600
      transition
    "
  >
    Cerrar
  </button>

  {reporteSeleccionado.estado ===
    "resuelto" && (

    <button
      onClick={handleSave}
      className="
        px-5
        py-2
        rounded-lg
        bg-emerald-600
        hover:bg-emerald-700
        transition
        font-medium
      "
    >
      Guardar cambios
    </button>

  )}

</div>
          </div>

        </div>

      
      )}

      {modalResumen &&
  reporteSeleccionado && (

  <div
  className="
    fixed
    inset-0
    bg-black/60
    backdrop-blur-sm
    flex
    items-center
    justify-center
    z-50
    p-4
  "
>

   <div
  className="
    bg-slate-900
    text-white
    p-4
    md:mx-4
    rounded-2xl
    w-full
    max-w-5xl
    mx-4
    max-h-[90vh]
    overflow-y-auto
    shadow-2xl
  "
>

     <h2
  className="
    text-3xl
    font-bold
  "
>
  Informe Final
</h2>

<p
  className="
    text-slate-400
    mt-2
    mb-6
  "
>
  Resumen completo del expediente
</p>

<hr className="my-6 border-slate-700" />

      <hr className="my-6" />


{/* DATOS GENERALES */}

<div className="mb-8">

  <h3 className="text-xl font-bold mb-4">
    Datos Generales
  </h3>

  <div
  className="
    grid
    md:grid-cols-3
    gap-4
  "
>

    <p>
      <strong>Folio:</strong>{" "}
      {reporteSeleccionado.folio}
    </p>

    <p>
      <strong>Estado:</strong>{" "}
      {reporteSeleccionado.estado}
    </p>

    <p>
      <strong>Prioridad:</strong>{" "}
      {reporteSeleccionado.prioridad}
    </p>

  </div>

</div>

<hr className="my-6" />

{/* FECHAS */}

<div className="mb-8">

  <h3 className="text-xl font-bold mb-4">
    Fechas
  </h3>

  <div className="space-y-2">

    <p>
      <strong>Recepción:</strong>{" "}
      {formatDate(
  reporteSeleccionado.fechaRecepcion
)}
    </p>

    <p>
      <strong>Cierre:</strong>{" "}
      {formatDate(
  reporteSeleccionado.fechaCierre
)}
    </p>

    <p>
      <strong>
        Última actualización:
      </strong>{" "}
      {formatDate(
  reporteSeleccionado
    .ultimaActualizacion
)}
    </p>

  </div>

</div>

<hr className="my-6" />

{/* REPORTANTE */}

<div className="mb-8">

  <h3 className="text-xl font-bold mb-4">
    Datos del Reportante
  </h3>

  <div className="space-y-2">

    <p>
      <strong>Nombre:</strong>{" "}
      {reporteSeleccionado.nombre}
    </p>

    <p>
      <strong>Correo:</strong>{" "}
      {reporteSeleccionado.correo}
    </p>

    <p>
      <strong>Teléfono:</strong>{" "}
      {reporteSeleccionado.telefono}
    </p>

    <p>
      <strong>
        Número de cuenta:
      </strong>{" "}
      {
        reporteSeleccionado
          .numeroCuenta
      }
    </p>

    <p>
      <strong>Semestre:</strong>{" "}
      {reporteSeleccionado.semestre}
    </p>

  </div>

</div>

<hr className="my-6" />

{/* REPORTE */}

<div className="mb-8">

  <h3 className="text-xl font-bold mb-4">
    Información del Reporte
  </h3>

  <div className="space-y-2">

    <p>
      <strong>Tipo usuario:</strong>{" "}
      {
        reporteSeleccionado
          .tipoUsuario
      }
    </p>

    <p>
      <strong>Tipo reporte:</strong>{" "}
      {
        reporteSeleccionado
          .tipoReporte
      }
    </p>

    <p>
      <strong>Asunto:</strong>{" "}
      {reporteSeleccionado.asunto}
    </p>

    <p>
      <strong>
        Lugar incidente:
      </strong>{" "}
      {
        reporteSeleccionado
          .lugarIncidente
      }
    </p>

    <p>
      <strong>
        Involucrados:
      </strong>{" "}
      {
        reporteSeleccionado
          .involucrados
      }
    </p>

  </div>

</div>

<div className="mb-8">

  <h3 className="text-xl font-bold mb-4">
    Descripción de los Hechos
  </h3>

  <div
    className="
      bg-slate-800
      p-4
      rounded-lg
    "
  >
    {reporteSeleccionado.descripcion}
  </div>

</div>

<div
  className="
    bg-slate-800
    p-4
    rounded-lg
    mb-4
  "
>
  <strong>
    Observaciones
  </strong>

  <p className="mt-2">
    {
      reporteSeleccionado
        .observaciones
    }
  </p>
</div>

<div
  className="
    bg-slate-800
    p-4
    rounded-lg
    mb-4
  "
>
  <strong>
    Acciones Realizadas
  </strong>

  <p className="mt-2">
    {
      reporteSeleccionado
        .accionesRealizadas
    }
  </p>
</div>

<div
  className="
    bg-slate-800
    p-4
    rounded-lg
    mb-4
  "
>
  <strong>
    Resolucion
  </strong>

  <p className="mt-2">
    {
      reporteSeleccionado
        .resolucion
    }
  </p>
</div>

      <div
  className="
    flex
flex-col
md:flex-row
justify-end
gap-3
    mt-8
    pt-6
    border-t
    border-slate-700
  "
>

  <button
    onClick={() =>
      setModalResumen(false)
    }
    className="
      px-5
      py-2
      rounded-lg
      bg-slate-700
      hover:bg-slate-600
      transition
    "
  >
    Cerrar
  </button>

</div>

    </div>
    

  </div>


)}

    </>

  );

}