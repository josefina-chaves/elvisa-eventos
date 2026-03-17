"use client";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-[#050505] text-white">
      {/* Efecto de luces de fondo */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] -right-[5%] w-[30%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6"
      >
        <span className="inline-block px-4 py-1 mb-4 text-xs font-bold tracking-[0.3em] uppercase bg-blue-600 rounded-full">
          Próximamente
        </span>
        <h1 className="text-6xl md:text-9xl font-black uppercase italic tracking-tighter leading-none mb-6">
          ELVISA <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
            EVENTOS
          </span>
        </h1>
        <p className="text-lg md:text-2xl font-light mb-10 text-gray-400 max-w-2xl mx-auto">
          No es solo una fiesta, es una experiencia sensorial diseñada para lo extraordinario.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a href="#tickets" className="bg-white text-black px-12 py-4 rounded-full font-black hover:scale-105 transition-transform">
            ADQUIRIR TICKETS
          </a>
          <a href="#" className="border border-white/20 backdrop-blur-md px-12 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
            VER GALERÍA
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;