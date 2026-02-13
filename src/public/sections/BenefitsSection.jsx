export default function BenefitsSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold text-gray-900">
          ¿Por qué elegirnos?
        </h2>

        <p className="mt-4 text-gray-600">
          Experiencia, confianza y resultados comprobados en el mercado inmobiliario.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-14">

          <div className="p-6 rounded-xl shadow-sm border hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-green-700">
              Experiencia Local
            </h3>
            <p className="mt-3 text-gray-600">
              Conocemos el mercado de Ciudad Juárez y sus mejores oportunidades.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow-sm border hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-green-700">
              Asesoría Personalizada
            </h3>
            <p className="mt-3 text-gray-600">
              Te acompañamos durante todo el proceso de compra o venta.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow-sm border hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-green-700">
              Seguridad y Transparencia
            </h3>
            <p className="mt-3 text-gray-600">
              Operaciones claras, legales y sin riesgos.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
