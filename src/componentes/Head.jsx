import milogo from '../imagenes/Logo-con-fondo.png'
import { Phone } from 'lucide-react'
import { Menu } from 'lucide-react'
import { X } from 'lucide-react'
import Menudesplegado from './Menudesplegado';
import { useState } from 'react';

const Head = ({ className, children }) => {
  const [mostrarMenu, setMostrarMenu] = useState(false)

   const handleDespliegue = () => {
    setMostrarMenu(!mostrarMenu);
    console.log(mostrarMenu ? "Cerrando componente" : "Desplegando componente");
  };

  return (
    <div className={`flex w-full h-20 pl-4 pr-4 items-center justify-between shadow-lg shadow-black ${className}`}>
      {children}
      <img
        className=" py-2 w-16 h-18  "
        src={milogo}
        alt="Logo de la empresa"
      />
      <div className='flex flex-row gap-4 text-lg font-semibold'>

        <button onClick={handleDespliegue} className="cursor-pointer bg-black border-white border-2 text-white px-4 py-2 rounded hover:shadow-md shadow-white transition-colors duration-300">
          {mostrarMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
        
      </div>
      {mostrarMenu && (
        <div className="absolute top-full right-0 w-64 mt-2">
          <Menudesplegado className="block" />
        </div>
      )}
    </div>
  );
};
export default Head