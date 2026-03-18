"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Enviando...");
    // Aquí simularías el envío a un servicio como Formspree o tu propio backend
    setTimeout(() => setStatus("¡Mensaje enviado con éxito!"), 1500);
  };

  return (
    <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-[40px] backdrop-blur-sm shadow-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-2">Nombre</label>
            <input 
              type="text" 
              placeholder="Tu nombre"
              required
              className="bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-2">Email</label>
            <input 
              type="email" 
              placeholder="tu@email.com"
              required
              className="bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="flex flex-col space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-2">Tipo de Evento</label>
          <select className="bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all appearance-none">
            <option>Corporativo / Empresa</option>
            <option>Social / Fiesta Privada</option>
            <option>Consulta de Tickets</option>
            <option>Otro</option>
          </select>
        </div>

        <div className="flex flex-col space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-2">Mensaje</label>
          <textarea 
            rows={4} 
            placeholder="Contanos sobre tu evento..."
            className="bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all resize-none"
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black uppercase py-5 rounded-2xl transition-all tracking-widest shadow-lg shadow-blue-600/20"
        >
          {status || "Enviar Consulta"}
        </button>
      </form>
    </div>
  );
}