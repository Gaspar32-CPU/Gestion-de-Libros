import { useEffect, useEffectEvent } from 'react'
import { Link } from 'react-router-dom'

// Segundos que queda visible el aviso antes de ocultarse solo.
const SEGUNDOS_VISIBLE = 8

// Notificación in-app que llega en la respuesta del préstamo cuando el
// lector alcanza el límite de libros. Enlaza al libro que lo hizo llegar.
export default function AvisoLimite({ notificacion, limite, onCerrar }) {
  // onCerrar llega como función nueva en cada render del padre: si fuera una
  // dependencia del efecto, el temporizador se reiniciaría y el aviso podría
  // no cerrarse nunca. Con useEffectEvent el temporizador se arma una sola
  // vez y igual llama a la última versión de onCerrar.
  const cerrar = useEffectEvent(onCerrar)

  useEffect(() => {
    const timer = setTimeout(cerrar, SEGUNDOS_VISIBLE * 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      role="alert"
      className="fixed top-4 right-4 left-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-lg sm:left-auto"
    >
      <div className="flex-1 text-sm text-slate-800">
        <div className="font-extrabold">
          {limite.activos}/{limite.maximo} libros pedidos
        </div>
        <p className="mt-1">{notificacion.mensaje}</p>
        {notificacion.enlace && (
          <Link
            to={notificacion.enlace}
            className="mt-2 inline-block font-bold text-[#092e40] underline"
          >
            Ver el libro
          </Link>
        )}
      </div>
      <button
        type="button"
        onClick={onCerrar}
        aria-label="Cerrar aviso"
        className="cursor-pointer border-none bg-transparent text-lg leading-none text-slate-500"
      >
        ×
      </button>
    </div>
  )
}
