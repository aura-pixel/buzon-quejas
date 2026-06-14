"use client";

import { useState } from "react";
import Image from "next/image";

export default function ReporteWizard() {

  const [step, setStep] = useState(1);
  const [tipoUsuario, setTipoUsuario] = useState("");
  const [tipoReporte, setTipoReporte] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [nombre, setNombre] = useState("");
  const [numeroCuenta, setNumeroCuenta] = useState("");
  const [semestre, setSemestre] = useState("");
  const [materia, setMateria] = useState("");
  const [asunto, setAsunto] = useState("");
const [descripcion, setDescripcion] = useState("");
const [lugarIncidente, setLugarIncidente] =
  useState("");
const [involucrados, setInvolucrados] =
  useState("");
const [enlaceDrive, setEnlaceDrive] =
  useState("");
const [error, setError] = useState("");

const [success, setSuccess] =
  useState(false);

const [folioGenerado, setFolioGenerado] =
  useState("");

  const enviarReporte = async () => {

  const reporte = {
    tipoUsuario,
    tipoReporte,
    correo,
    telefono,
    nombre,
    numeroCuenta,
    semestre,
    materia,
    asunto,
    descripcion,
    lugarIncidente,
    involucrados,
    enlaceDrive,
  };

  console.log("Enviando:", reporte);

  const response = await fetch(
  "/api/reportes",
  {
    method: "POST",

    headers: {
      "Content-Type":
        "application/json",
    },

    body: JSON.stringify(
      reporte
    ),
  }
);



const result =
  await response.json();

if (!response.ok) {

  console.log("ERROR COMPLETO:", result);

  const fieldErrors =
    result.errors?.fieldErrors;

  console.log("FIELD ERRORS:", fieldErrors);

  const firstError =
    Object.values(fieldErrors || {})
      .flat()[0];

  console.log("PRIMER ERROR:", firstError);

  setError(
    String(
      firstError ||
      "Verifica los datos del formulario."
    )
  );

  return;
}

setError("");

setFolioGenerado(
  result.folio
);

setSuccess(true);
  
};

if (success) {
  return (
    <main className="
      min-h-screen
      bg-gradient-to-br
      from-emerald-100
      via-white
      to-yellow-50
      flex
      items-center
      justify-center
      p-6
    ">

      <div className="
        max-w-2xl
        w-full
        bg-white
        rounded-3xl
        shadow-xl
        p-6 md:p-10
        text-center
      ">

        <div className="flex justify-center mb-6">
  <Image
    src="/logo-to.png"
    alt="Terapia Ocupacional"
    width={120}
    height={120}
    priority
  />
</div>

        <h1 className="
          text-3xl
          font-bold
          text-emerald-700
          mb-6
        ">
          Reporte enviado correctamente
        </h1>

        <p className="
          text-slate-700
          mb-4
        ">
          Tu reporte ha sido recibido por la
          Coordinación de Terapia Ocupacional.
        </p>

        <p className="
          text-slate-700
          mb-4
        ">
          En los próximos minutos recibirás
          un correo electrónico con tu número
          de folio para consultar el estado
          de tu reporte.
        </p>

        <p className="
          text-slate-700
          mb-6
        ">
          Todo el seguimiento del caso se
          realizará directamente por correo
          electrónico. Mantente atento(a)
          a las indicaciones enviadas por
          la Coordinación.
        </p>

        <div className="
          bg-emerald-50
          border
          border-emerald-200
          rounded-2xl
          text-black
          p-4
          mb-8
        ">
          <p className="font-semibold">
            Folio generado:
          </p>

          <p className="
            break-all
            font-bold
            text-emerald-700
            text-black
          ">
            {folioGenerado}
          </p>
        </div>

        <p className="
          text-sm
          text-slate-500
          mb-8
        ">
          Atentamente
          <br />
          Coordinación de Terapia Ocupacional
          <br />
          Universidad Autónoma del Estado de México
        </p>

        <div className="text-5xl mb-8">
          📩🤝
        </div>

        <button
          onClick={() => {
            window.location.href = "/";
          }}
          className="
            bg-emerald-700
            text-white
            px-8
            py-4
            rounded-2xl
            font-semibold
            hover:bg-emerald-800
            transition
          "
        >
          Volver al inicio
        </button>

      </div>

    </main>
  );
}

  return (
    <main className="
min-h-screen
bg-gradient-to-br
from-emerald-50
via-white
to-amber-50
">

      <div className="max-w-4xl mx-auto
      bg-white/70
backdrop-blur-xl
border border-white/30
rounded-3xl
shadow-2xl
p-4
md:p-10">

  <img
  src="/logo-to.png"
  alt="Terapia Ocupacional"
  className="h-16 md:h-24 mx-auto mb-6"
/>

        <h1
  className="
    text-3xl md:text-5xl
    font-bold
    text-emerald-900
    text-center
  "
>
  Nuevo Reporte
</h1>

        {/* Barra progreso */}

        <div className="mt-10 mb-10">

  <div className="flex justify-between mb-3">

    <span className="font-medium text-slate-600">
      Paso {step} de 6
    </span>

    <div
  className="
    flex
    flex-wrap
    gap-2
    mt-6
    text-xs
    md:text-sm
  "
>

  <span
    className={
      step >= 1
        ? "text-emerald-700 font-semibold"
        : "text-slate-400"
    }
  >
    👤 Usuario
  </span>

  <span
    className={
      step >= 2
        ? "text-emerald-700 font-semibold"
        : "text-slate-400"
    }
  >
    📋 Reporte
  </span>

  <span
    className={
      step >= 3
        ? "text-emerald-700 font-semibold"
        : "text-slate-400"
    }
  >
    📧 Contacto
  </span>

  <span
    className={
      step >= 4
        ? "text-emerald-700 font-semibold"
        : "text-slate-400"
    }
  >
    🎓 Académico
  </span>

  <span
    className={
      step >= 5
        ? "text-emerald-700 font-semibold"
        : "text-slate-400"
    }
  >
    📝 Situación
  </span>

  <span
    className={
      step >= 6
        ? "text-emerald-700 font-semibold"
        : "text-slate-400"
    }
  >
    ✅ Resumen
  </span>

</div>

    <span className="font-medium text-emerald-700">
      {Math.round((step / 6) * 100)}%
    </span>

  </div>

  <div className="w-full bg-slate-200 rounded-full h-4">

    <div
      className="
        bg-gradient-to-r
        from-emerald-600
        to-emerald-400
        h-4
        rounded-full
        transition-all
        duration-500
      "
      style={{
        width: `${(step / 6) * 100}%`
      }}
    />

  </div>

</div>

        {/* Paso 1 */}

        {step === 1 && (

          <div className="space-y-4">

            <h2 className="text-2xl font-semibold text-emerald-900">
  ¿Quién eres?
</h2>

            <button
  type="button"
  onClick={() =>
    setTipoUsuario("estudiante")
  }
  className={`
    border
    p-4
    rounded-lg
    w-full
    hover:scale-[1.02]
    hover:shadow-lg
    transition-all
    duration-300
    ${
      tipoUsuario === "estudiante"
        ? "bg-emerald-700 text-white"
        : "bg-white text-slate-700"
    }
  `}
>
  🎓 Estudiante
</button>

<button
  type="button"
  onClick={() =>
    setTipoUsuario("docente")
  }
  className={`
    border
    p-4
    rounded-lg
    w-full
    hover:scale-[1.02]
    hover:shadow-lg
    transition-all
    duration-300
    ${
      tipoUsuario === "docente"
        ? "bg-emerald-700 text-white"
        : "bg-white text-slate-700"
    }
  `}
>
  👨‍🏫 Docente
</button>

<p className="text-slate-600">
  Seleccionado: {tipoUsuario}
</p>


          </div>

        )}

        {/* Paso 2 */}

        {step === 2 && (

  <div className="space-y-6">

    <h2 className="text-2xl font-semibold text-emerald-900">
      ¿Cómo deseas realizar tu reporte?
    </h2>

    <button
      type="button"
      onClick={() =>
        setTipoReporte("confidencial")
      }
      className={`
        w-full
        p-6
        rounded-2xl
        border
        text-left
        transition-all
        duration-300
        hover:scale-[1.01]

        ${
          tipoReporte === "confidencial"
            ? "bg-emerald-700 text-white border-emerald-700"
            : "bg-white text-slate-700 border-slate-200"
        }
      `}
    >
      <h3 className="font-semibold text-lg">
        🔒 Identificado
      </h3>

      <p
        className={`
          mt-2
          text-sm
          ${
            tipoReporte === "confidencial"
              ? "text-white/80"
              : "text-slate-600"
          }
        `}
      >
        La coordinación podrá conocer
        tu identidad para dar seguimiento.
      </p>

    </button>

    <button
      type="button"
      onClick={() =>
        setTipoReporte("anonimo")
      }
      className={`
        w-full
        p-6
        rounded-2xl
        border
        text-left
        transition-all
        duration-300
        hover:scale-[1.01]

        ${
          tipoReporte === "anonimo"
            ? "bg-emerald-700 text-white border-emerald-700"
            : "bg-white text-slate-700 border-slate-200"
        }
      `}
    >
      <h3 className="font-semibold text-lg">
        🕶️ Anónimo
      </h3>

      <p
        className={`
          mt-2
          text-sm
          ${
            tipoReporte === "anonimo"
              ? "text-white/80"
              : "text-slate-600"
          }
        `}
      >
        Tu identidad no será mostrada,
        pero se solicitará un correo para seguimiento.
      </p>

    </button>

    {tipoReporte && (
      <p className="text-slate-600">
        Seleccionado: {tipoReporte}
      </p>
    )}

  </div>

)}

        {/* Paso 3 */}

        {step === 3 && (

  <div className="space-y-6">

    <h2 className="text-2xl font-semibold text-emerald-900">
      Información de contacto
    </h2>

    <div
      className="
        bg-emerald-50
        border
        border-emerald-100
        rounded-2xl
        p-4
      "
    >
      <p className="text-slate-700">
        📧 Necesitamos un correo para dar seguimiento
        a tu reporte y mantener comunicación contigo.
      </p>
    </div>

    <div>

      <label className="block mb-2 font-medium text-slate-700">
        Correo electrónico
      </label>

      <input
        type="email"
        value={correo}
        onChange={(e) =>
          setCorreo(e.target.value)
        }
        placeholder="ejemplo@correo.com"
        className="
          w-full
          border
          border-slate-300
          rounded-xl
          p-4
          bg-white
          text-slate-700
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
      />

    </div>

    <div>

      <label className="block mb-2 font-medium text-slate-700">
        Teléfono (opcional)
      </label>

      <input
        type="text"
        value={telefono}
        inputMode="tel"
        onChange={(e) =>
          setTelefono(e.target.value)
        }
        placeholder="7221234567"
        className="
          w-full
          border
          border-slate-300
          rounded-xl
          p-4
          bg-white
          text-slate-700
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
      />

    </div>

  </div>

)}

        {/* Paso 4 */}

        {step === 4 && (

  <div className="space-y-6">

    <h2 className="text-2xl font-semibold text-emerald-900">
      Información académica
    </h2>

    <div
      className="
        bg-emerald-50
        border
        border-emerald-100
        rounded-2xl
        p-4
      "
    >
      <p className="text-slate-700">
        🎓 Esta información nos ayuda a identificar el
        contexto académico relacionado con la situación.
        En reportes anónimos, tu identidad no será utilizada
        para el seguimiento.
      </p>
    </div>

    {tipoReporte === "confidencial" && (

      <div>

        <label className="block mb-2 font-medium text-slate-700">
          Nombre completo
        </label>

        <input
          type="text"
          value={nombre}
          onChange={(e) =>
            setNombre(e.target.value)
          }
          placeholder="Ingresa tu nombre completo"
          className="
            w-full
            border
            border-slate-300
            rounded-xl
            p-4
            bg-white
            text-slate-700
            focus:outline-none
            focus:ring-2
            focus:ring-emerald-500
          "
        />

      </div>

    )}

    {tipoUsuario === "estudiante" && (

      <>

        <div>

  <label className="block mb-2 font-medium text-slate-700">
    Número de cuenta
  </label>

  <input
    type="text"
    value={numeroCuenta}
    maxLength={7}
    inputMode="numeric"
    onChange={(e) =>
      setNumeroCuenta(
        e.target.value.replace(/\D/g, "")
      )
    }
    placeholder="1234567"
    className="
      w-full
      border
      border-slate-300
      rounded-xl
      p-4
      bg-white
      text-slate-700
      focus:outline-none
      focus:ring-2
      focus:ring-emerald-500
    "
  />
  {
  numeroCuenta &&
  numeroCuenta.length !== 7 && (
    <p className="text-red-500 text-sm mt-2">
      El número de cuenta debe contener 7 dígitos.
    </p>
  )
}

</div>

        <div>

  <label className="block mb-2 font-medium text-slate-700">
    Semestre
  </label>

  <select
    value={semestre}
    onChange={(e) =>
      setSemestre(e.target.value)
    }
    className="
      w-full
      border
      border-slate-300
      rounded-xl
      p-4
      bg-white
      text-slate-700
      focus:outline-none
      focus:ring-2
      focus:ring-emerald-500
    "
  >

    <option value="">
      Selecciona un semestre
    </option>

    <option value="1">1° Semestre</option>
    <option value="2">2° Semestre</option>
    <option value="3">3° Semestre</option>
    <option value="4">4° Semestre</option>
    <option value="5">5° Semestre</option>
    <option value="6">6° Semestre</option>
    <option value="7">7° Semestre</option>
    <option value="8">8° Semestre</option>

  </select>

</div>

      </>

    )}

    {tipoUsuario === "docente" && (

      <div>

        <label className="block mb-2 font-medium text-slate-700">
          Materia relacionada
        </label>

        <input
          type="text"
          value={materia}
          onChange={(e) =>
            setMateria(
              e.target.value
            )
          }
          placeholder="Nombre de la materia"
          className="
            w-full
            border
            border-slate-300
            rounded-xl
            p-4
            bg-white
            text-slate-700
            focus:outline-none
            focus:ring-2
            focus:ring-emerald-500
          "
        />

      </div>

    )}

  </div>

)}
        {/* Paso 5 */}

   {step === 5 && (

  <div className="space-y-6">

    <h2 className="text-2xl font-semibold text-emerald-900">
      Describe la situación
    </h2>

    <div
      className="
        bg-emerald-50
        border
        border-emerald-100
        rounded-2xl
        p-4
      "
    >
      <p className="text-slate-700">
        📝 Describe lo ocurrido con la mayor claridad posible.
        Mientras más detalles proporciones, más sencillo será
        analizar y dar seguimiento a la situación reportada.
      </p>
    </div>

    <div>

      <label className="block mb-2 font-medium text-slate-700">
        Asunto
      </label>

      <input
        type="text"
        value={asunto}
        onChange={(e) =>
          setAsunto(e.target.value)
        }
        placeholder="Ejemplo: Situación ocurrida durante una clase"
        className="
          w-full
          border
          border-slate-300
          rounded-xl
          p-4
          bg-white
          text-slate-700
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
      />

    </div>

    <div>

      <label className="block mb-2 font-medium text-slate-700">
        Descripción
      </label>

      <textarea
        rows={8}
        value={descripcion}
        onChange={(e) =>
          setDescripcion(
            e.target.value
          )
        }
        placeholder="Describe detalladamente lo sucedido..."
        className="
          w-full
          border
          border-slate-300
          rounded-xl
          p-4
          bg-white
          text-slate-700
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
      />

    </div>

    <div>

      <label className="block mb-2 font-medium text-slate-700">
        Lugar del incidente
      </label>

      <input
        type="text"
        value={lugarIncidente}
        onChange={(e) =>
          setLugarIncidente(
            e.target.value
          )
        }
        placeholder="Aula, laboratorio, clínica, etc."
        className="
          w-full
          border
          border-slate-300
          rounded-xl
          p-4
          bg-white
          text-slate-700
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
      />

    </div>

    <div>

      <label className="block mb-2 font-medium text-slate-700">
        Personas involucradas
      </label>

      <input
        type="text"
        value={involucrados}
        onChange={(e) =>
          setInvolucrados(
            e.target.value
          )
        }
        placeholder="Opcional"
        className="
          w-full
          border
          border-slate-300
          rounded-xl
          p-4
          bg-white
          text-slate-700
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
      />

    </div>

    <div>

      <label className="block mb-2 font-medium text-slate-700">
        Evidencia (Google Drive)
      </label>

      <input
        type="text"
        value={enlaceDrive}
        onChange={(e) =>
          setEnlaceDrive(
            e.target.value
          )
        }
        placeholder="https://drive.google.com/..."
        className="
          w-full
          border
          border-slate-300
          rounded-xl
          p-4
          bg-white
          text-slate-700
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
      />

      <p className="text-sm text-slate-500 mt-2">
        Puedes compartir evidencias mediante un enlace de Google Drive.
      </p>

    </div>

  </div>

)}     

{step === 6 && (

  <div className="space-y-6">

    <h2 className="text-2xl font-semibold text-emerald-900">
      📋 Resumen del reporte
    </h2>

    <div
      className="
        bg-emerald-50
        border
        border-emerald-100
        rounded-2xl
        p-4
      "
    >
      <p className="text-slate-700">
        Revisa la información antes de enviar tu reporte.
        Si necesitas corregir algún dato, puedes regresar
        a los pasos anteriores.
      </p>
    </div>

    {/* Usuario */}

    <div
      className="
        bg-white
        border
        border-slate-200
        rounded-2xl
        p-6
        shadow-sm
        text-slate-700
      "
    >

      <h3 className="font-semibold text-emerald-800 mb-4">
        👤 Información del usuario
      </h3>

      <p>
        <strong>Tipo de usuario:</strong> {tipoUsuario}
      </p>

      <p>
        <strong>Tipo de reporte:</strong> {tipoReporte}
      </p>

    </div>

    {/* Contacto */}

    <div
      className="
        bg-white
        border
        border-slate-200
        rounded-2xl
        p-6
        shadow-sm
        text-slate-700
      "
    >

      <h3 className="font-semibold text-emerald-800 mb-4">
        📧 Información de contacto
      </h3>

      <p>
        <strong>Correo:</strong> {correo}
      </p>

      <p>
        <strong>Teléfono:</strong>{" "}
        {telefono || "No proporcionado"}
      </p>

    </div>

    {/* Académica */}

    <div
      className="
        bg-white
        border
        border-slate-200
        rounded-2xl
        p-6
        shadow-sm
        text-slate-700
      "
    >

      <h3 className="font-semibold text-emerald-800 mb-4">
        🎓 Información académica
      </h3>

      {nombre && (
        <p>
          <strong>Nombre:</strong> {nombre}
        </p>
      )}

      {numeroCuenta && (
        <p>
          <strong>Número de cuenta:</strong>{" "}
          {numeroCuenta}
        </p>
      )}

      {semestre && (
        <p>
          <strong>Semestre:</strong> {semestre}
        </p>
      )}

      {materia && (
        <p>
          <strong>Materia:</strong> {materia}
        </p>
      )}

    </div>

    {/* Reporte */}

    <div
      className="
        bg-white
        border
        border-slate-200
        rounded-2xl
        p-6
        shadow-sm
        text-slate-700
      "
    >

      <h3 className="font-semibold text-emerald-800 mb-4">
        📝 Situación reportada
      </h3>

      <p>
        <strong>Asunto:</strong> {asunto}
      </p>

      <div className="mt-4">

        <p className="font-semibold">
          Descripción:
        </p>

        <div
          className="
            mt-2
            bg-slate-50
            rounded-xl
            p-4
            border
            border-slate-100
            text-slate-700
          "
        >
          {descripcion}
        </div>

      </div>

      {lugarIncidente && (
        <p className="mt-4">
          <strong>Lugar:</strong>{" "}
          {lugarIncidente}
        </p>
      )}

      {involucrados && (
        <p className="mt-2">
          <strong>Involucrados:</strong>{" "}
          {involucrados}
        </p>
      )}

      {enlaceDrive && (
        <p className="mt-2 break-all">
          <strong>Evidencia:</strong>{" "}
          {enlaceDrive}
        </p>
      )}

    </div>

  </div>

)}

{error && (
  <div
    className="
      mt-6
      mb-4
      rounded-xl
      border
      border-red-300
      bg-red-50
      p-4
      text-red-700
    "
  >
    {error}
  </div>
)}

        {/* Navegación */}

        <div
  className="
    flex
    flex-col
    md:flex-row
    gap-3
    justify-between
    mt-10
  "
>

 <button
  type="button"
  onClick={() => setStep(step - 1)}
  disabled={step === 1}
  className={`
    px-6
    py-3
    rounded-2xl
    border
    transition-all
    duration-300
    w-full md:w-auto

    ${
      step === 1
        ? "opacity-50 cursor-not-allowed"
        : `
          bg-white
          text-slate-700
          border-slate-300
          hover:bg-slate-50
          hover:shadow-md
        `
    }
  `}
>
  ← Atrás
</button>

  {step < 6 ? (

    <button
      type="button"
      onClick={() => setStep(step + 1)}
      className="
        px-8
        py-3
        rounded-2xl
        bg-gradient-to-r
        from-emerald-700
        to-emerald-500
        text-white
        font-semibold
        shadow-lg
        hover:scale-105
        transition-all
        duration-300
      "
    >
      Siguiente →
    </button>

  ) : (

    <button
  type="button"
  onClick={enviarReporte}
  className="
    px-8
    py-4
    rounded-2xl
    bg-gradient-to-r
    from-emerald-700
    to-emerald-500
    text-white
    font-semibold
    shadow-lg
    hover:scale-105
    transition-all
    duration-300
  "
>
  🚀 Enviar reporte
</button>

  )}

</div>

      </div>

    </main>
  );
  
}
