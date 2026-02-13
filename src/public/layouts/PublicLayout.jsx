import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      
      {/* Navbar */}
      <header className="absolute top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20">
  <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center text-white">
    <h1 className="text-xl font-semibold tracking-wide">
      Ejecutivos Inmobiliarios
    </h1>

    <nav className="space-x-8 font-medium">
      <a href="#" className="hover:text-green-400 transition">Inicio</a>
      <a href="#" className="hover:text-green-400 transition">Propiedades</a>
      <a href="#" className="hover:text-green-400 transition">Contacto</a>
    </nav>
  </div>
</header>




      {/* Contenido dinámico */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-4">
        © {new Date().getFullYear()} Ejecutivos Inmobiliarios
      </footer>

    </div>
  );
}
