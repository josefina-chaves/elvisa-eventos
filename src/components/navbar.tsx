"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Efecto para que el navbar se vuelva más oscuro al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? "bg-black/80 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-6"
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">
          Elvisa <span className="text-blue-500">.</span>
        </h1>

        {/* Links */}
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#" className="text-sm font-bold text-white/70 hover:text-white transition-colors uppercase tracking-widest">
            Inicio
          </a>
          <a href="#tickets" className="text-sm font-bold text-white/70 hover:text-white transition-colors uppercase tracking-widest">
            Entradas
          </a>
          <a href="#" className="text-sm font-bold text-white/70 hover:text-white transition-colors uppercase tracking-widest">
            Eventos
          </a>
          {/* Cambiá el botón de contacto por esto exactamente: */}
          <a 
          href="#contact" 
          className="bg-white text-black px-6 py-2 rounded-full text-xs font-black uppercase hover:bg-blue-500 hover:text-white transition-all inline-block cursor-pointer"
        >
        Contacto
        </a>
        </div>
      </div>
    </nav>
  );
}