// "5/6 libros pedidos": cuántos libros tiene pedidos el lector. El máximo
// lo define cada organización (no está fijo).
export default function ContadorLimite({ activos, maximo }) {
  const alcanzado = activos >= maximo

  return (
    <span
      role="status"
      className={`shrink-0 text-sm font-bold ${alcanzado ? 'text-amber-600' : 'text-slate-700'}`}
    >
      {activos}/{maximo} libros pedidos
    </span>
  )
}
