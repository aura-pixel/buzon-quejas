import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-yellow-50">

      <section className="container mx-auto px-6 py-20">

        <div className="max-w-5xl mx-auto">

          <div className="backdrop-blur-2xl bg-white/60 border border-white/50 rounded-3xl shadow-2xl p-10 text-center">
            <div className="mb-8">

              <img
                src="/logo-to.png"
                alt="Terapia Ocupacional"
                className="h-36 mx-auto"
              />

            </div>

            <h1 className="text-5xl font-bold text-emerald-900 mb-4">
  Buzón de Quejas
</h1>

<div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mb-6" />

            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
              Sistema para el registro y seguimiento
              de reportes académicos y situaciones
              que requieran atención por parte de la
              coordinación.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">

              <Link
                href="/reportes"
                className="px-8 py-4 rounded-xl bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition"
              >
                Crear Reporte
              </Link>

              <Link
  href="/seguimiento"
  className="
    px-8 py-4
    rounded-xl
    border-2 border-emerald-700
    text-emerald-700
    font-semibold
    hover:bg-emerald-50
    transition
  "
>
  Consultar Folio
</Link>

            </div>

          </div>

        </div>
      </section>

<section className="max-w-6xl mx-auto px-6 pb-20">

  <h2 className="text-3xl font-bold text-center text-emerald-900 mb-12">
  ¿Cómo funciona?
</h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="font-bold text-slate-800 mb-2">
        📋 Realiza tu reporte
      </h3>

  
        <p className="text-slate-600">
        Describe la situación y proporciona la información necesaria.
      </p>
    </div>

    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="font-bold text-slate-800 mb-2">
        🔐 Obtén tu folio
      </h3>

        <p className="text-slate-600">
        El sistema generará un folio único para seguimiento.
      </p>
    </div>

    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="font-bold text-slate-800 mb-2">
        📬 Consulta avances
      </h3>

        <p className="text-slate-600">
        Consulta el estado de tu reporte usando tu folio.
      </p>
    </div>

  </div>

</section>

<section className="max-w-6xl mx-auto px-6 pb-20">

  <h2 className="text-3xl font-bold text-center text-emerald-900 mb-12">
    ¿Por qué utilizar este sistema?
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8">
      <h3 className="text-xl font-bold text-emerald-800 mb-3">
        🔒 Confidencialidad
      </h3>

      <p className="text-slate-600">
        Puedes realizar tu reporte de forma identificada o anónima.
        La información será tratada con responsabilidad y
        únicamente para fines de seguimiento institucional.
      </p>
    </div>

    <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8">
      <h3 className="text-xl font-bold text-emerald-800 mb-3">
        📬 Seguimiento
      </h3>

      <p className="text-slate-600">
        Cada reporte genera un folio único que te permitirá
        consultar el estado de atención de tu caso en cualquier momento.
      </p>
    </div>

    <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8">
      <h3 className="text-xl font-bold text-emerald-800 mb-3">
        🏫 Atención institucional
      </h3>

      <p className="text-slate-600">
        Los reportes son canalizados a la coordinación para su
        revisión, seguimiento y resolución conforme a los procedimientos establecidos.
      </p>
    </div>

  </div>

</section>

<section className="max-w-4xl mx-auto px-6 pb-24">

  <div className="
    bg-white/70
    backdrop-blur-md
    rounded-3xl
    shadow-lg
    p-10
    text-center
  ">

    <h2 className="text-3xl font-bold text-emerald-900 mb-6">
      ¿Necesitas ayuda?
    </h2>

    <p className="text-slate-600 mb-8">
      Si tienes dudas sobre el funcionamiento del sistema,
      puedes comunicarte con la coordinación de la Licenciatura
      en Terapia Ocupacional.
    </p>

    <div className="space-y-3">

      <p className="text-slate-700">
        📧 amartinezcos@uaemex.mx
      </p>

      <p className="text-slate-700">
        🏫 Facultad de Medicina - UAEMéx
      </p>

      <p className="text-slate-700">
        🕒 Lunes a Viernes
      </p>

    </div>

  </div>

</section>

    </main>
  );
}