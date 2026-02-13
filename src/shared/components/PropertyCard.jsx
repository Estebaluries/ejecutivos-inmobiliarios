export default function PropertyCard({ property }) {
  return (
        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
      <img
  src={property.image}
  alt={property.title}
  loading="lazy"
  className="h-56 w-full object-cover"
  />


      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {property.title}
        </h3>

        <p className="text-green-700 font-bold mt-2">
          {property.price}
        </p>

        <div className="text-gray-600 mt-3 text-sm">
          🛏 {property.beds} Recámaras • 🛁 {property.baths} Baños • 📐{" "}
          {property.area}
        </div>

        <button className="mt-5 w-full bg-green-700 hover:bg-green-800 text-white py-2 rounded-lg font-semibold transition">
          Ver Detalles
        </button>
      </div>
    </div>
  );
}
