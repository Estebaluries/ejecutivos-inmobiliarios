export default function CTASection() {
  return (
    <section className="relative py-24 bg-green-700 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-bold">
          ¿Listo para encontrar tu nuevo hogar?
        </h2>

        <p className="mt-6 text-lg text-green-100">
          Nuestro equipo está listo para ayudarte a encontrar la propiedad ideal.
        </p>

        {/* BOTONES */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">

          {/* WhatsApp */}
          <a
            href="https://wa.me/526561970506"
            target="_blank"
            className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-gray-100 transition"
          >
            Hablar por WhatsApp
          </a>

          {/* Scroll al formulario */}
          <a
            href="#formulario"
            className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-700 transition"
          >
            Solicitar Información
          </a>

        </div>

      </div>
    </section>
  );
}
