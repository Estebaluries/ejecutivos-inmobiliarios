import BenefitsSection from "../sections/BenefitsSection";
import FeaturedProperties from "../sections/FeaturedProperties";
import CTASection from "../sections/CTASection";
import ContactForm from "../components/ContactForm";


export default function Home() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center pt-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>

        <div className="relative text-center text-white px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight drop-shadow-lg">
  Casas en Venta en Ciudad Juárez
</h1>


          <p className="mt-6 text-lg md:text-xl text-gray-200">
            Asesoría inmobiliaria profesional para comprar, vender o invertir
            con confianza.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <button className="bg-green-700 hover:bg-green-800 transition px-6 py-3 rounded-lg font-semibold shadow-lg">
              Ver Propiedades
            </button>

            <button className="border border-white hover:bg-white hover:text-black transition px-6 py-3 rounded-lg font-semibold">
              Contactar Asesor
            </button>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <BenefitsSection />
      
      {/* PROPIEDADES DESTACADAS */}
      <FeaturedProperties />

      
      {/* CTA */}
      <CTASection />

      {/* FORMULARIO DE CONTACTO */}
      <ContactForm />


    </>
  );
}
