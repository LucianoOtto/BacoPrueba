const Contenedor= ({className, children})=> {
  return (
      <div className={` object-contain i rounded-lg shadow-lg shadow-black  ${className}`}>{children}</div>
  )
}

export default Contenedor