"use client";

interface TicketProps {
  tipo: string;
  precio: string;
  beneficios: string[];
  destacado: boolean;
}

export default function TicketSection({ tipo, precio, beneficios, destacado }: TicketProps) {
  return (
    <div className={`relative p-10 rounded-[30px] border transition-all duration-500 ${
      destacado 
        ? 'bg-black border-blue-500 shadow-[0_0_40px_rgba(37,99,235,0.2)] scale-105 z-10' 
        : 'bg-white/5 border-white/10 hover:border-white/30'
    } flex flex-col group`}>
      
      {destacado && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase">
          Más Popular
        </span>
      )}

      <h3 className={`text-3xl font-black mb-1 uppercase tracking-tight ${destacado ? 'text-white' : 'text-gray-300'}`}>
        {tipo}
      </h3>
      <div className="flex items-baseline gap-1 mb-8">
        <span className="text-5xl font-black text-blue-500">${precio}</span>
        <span className="text-gray-500 font-bold uppercase text-xs">ARS</span>
      </div>
      
      <ul className="mb-10 space-y-4 flex-grow">
        {beneficios.map((b, i) => (
          <li key={i} className="flex items-center text-gray-400 text-sm font-medium">
            <span className="mr-3 w-5 h-5 flex items-center justify-center bg-blue-500/10 rounded-full text-blue-500 text-[10px]">✔</span>
            {b}
          </li>
        ))}
      </ul>

      <button className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-all ${
        destacado 
          ? 'bg-blue-600 text-white hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]' 
          : 'bg-white text-black hover:bg-gray-200'
      }`}>
        Comprar con Pagos Virtuales
      </button>
    </div>
  );
}