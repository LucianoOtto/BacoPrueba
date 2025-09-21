 const Menudesplegado = ({ className }) => {
    return (
      <div className={`bg-black/90 shadow-lg  shadow-black p-4 text-white rounded-lg transition-all duration-300 ${className}`}>
        <ul className="space-y-2">
          <li>Opción 1</li>
          <li>Opción 2</li>
          <li>Opción 3</li>
        </ul>
      </div>
    );
  };

  export default Menudesplegado;