import Navbar from "../components/nav-elvisa";
import Hero from "../components/hero-elvisa";
import TicketSection from "../components/tickets-elvisa";
import ContactForm from "../components/form-elvisa";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Navegación */}
      <Navbar />

      {/* Sección Principal (Hero) */}
      <Hero />

      {/* Sección de Entradas - Estilo Night Mode */}
      <section id="tickets" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
        {/* Línea decorativa superior */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
              Asegurá tu lugar
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Seleccioná tu pase para la experiencia Elvisa Eventos. Cupos estrictamente limitados.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <TicketSection 
              tipo="General Pass" 
              precio="15.000" 
              beneficios={[
                "Acceso al main stage", 
                "Consumisión de cortesía", 
                "Puntos de hidratación"
              ]}
              destacado={false}
            />
            <TicketSection 
              tipo="VIP Experience" 
              precio="35.000" 
              beneficios={[
                "Fast pass (Sin fila)", 
                "Open bar premium", 
                "Sector exclusivo elevado", 
                "Meet & Greet"
              ]}
              destacado={true}
            />
          </div>
        </div>

        {/* Círculo de luz tenue de fondo para dar profundidad */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full"></div>
      </section>
              {/* Importación arriba del todo */}
{/* Importación arriba del todo */}
<section id="contact" className="py-32 bg-black relative">
  <div className="container mx-auto px-4 max-w-4xl">
    <div className="text-center mb-16">
      <span className="text-blue-500 font-black uppercase tracking-[0.4em] text-xs">Contacto</span>
      <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mt-4">
        ¿Planeamos algo juntos?
      </h2>
      <p className="text-gray-500 mt-4">
        Si sos organizador o querés un evento personalizado con el sello de Elvisa, escribinos.
      </p>
    </div>
    
    <ContactForm />
  </div>
</section>
      {/* Footer simple para cerrar la estética */}
      <footer className="py-10 bg-black border-t border-white/5 text-center">
        <p className="text-gray-600 text-sm tracking-widest uppercase">
          © 2026 Elvisa Eventos — Diseñado para lo extraordinario
        </p>
      </footer>
    </main>
  );
}