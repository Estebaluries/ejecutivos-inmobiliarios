import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSending(true);
    setStatusMessage("");

    emailjs.send(
      import.meta.env.VITE_EMAIL_SERVICE_ID,
      import.meta.env.VITE_EMAIL_TEMPLATE_ID,
      formData,
      import.meta.env.VITE_EMAIL_PUBLIC_KEY
    )
    .then(() => {
      setStatusMessage("✅ Mensaje enviado correctamente");
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    })
    .catch(() => {
      setStatusMessage("❌ Error al enviar mensaje. Intenta nuevamente.");
    })
    .finally(() => {
      setIsSending(false);
    });
  };

  return (
    <section id="formulario" className="bg-gray-100 py-24">
      <div className="max-w-xl mx-auto px-6">

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg"
        >
          <h3 className="text-2xl font-bold text-center mb-6">
            Solicita información
          </h3>

          <div className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Nombre completo"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Teléfono"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <textarea
              name="message"
              placeholder="Mensaje"
              value={formData.message}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              rows="4"
              required
            ></textarea>

            <button
              type="submit"
              disabled={isSending}
              className={`w-full py-3 rounded-lg font-semibold transition
                ${isSending
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-700 hover:bg-green-800 text-white"
                }`}
            >
              {isSending ? "Enviando..." : "Enviar solicitud"}
            </button>

            {statusMessage && (
              <p className="text-center text-sm mt-3">
                {statusMessage}
              </p>
            )}

          </div>

        </form>

      </div>
    </section>
  );
}
