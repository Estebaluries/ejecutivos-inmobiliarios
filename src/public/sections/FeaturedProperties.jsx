import { properties } from "../../shared/data/properties";
import PropertyCard from "../../shared/components/PropertyCard";


export default function FeaturedProperties() {
  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Propiedades Destacadas
          </h2>

          <p className="mt-4 text-gray-600">
            Descubre algunas de nuestras mejores oportunidades disponibles.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

          {properties.map((property) => (
  <PropertyCard key={property.id} property={property} />
))}

        </div>

      </div>
    </section>
  );
}
