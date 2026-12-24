// Tabla de una página de estudio. En el ordenador es una tabla normal. En el
// móvil, si sus palabras no caben (medido por la más larga de cada columna),
// cada fila se pinta como una ficha: el nombre y debajo «columna: valor», en
// vez de obligar a desplazarse de lado. El HTML es la misma <table>, así que
// el buscador la lee igual.
const palabraLarga = t => Math.max(...String(t).split(/[\s/–-]+/).map(w => w.length))
const cabe = (cols, filas) => cols.reduce((s, h, k) =>
  s + 12 + 7.2 * Math.max(palabraLarga(h), ...filas.map(f => palabraLarga(f[k] ?? ''))), 0) <= 312

export default function TablaTema({ columnas, filas }) {
  // Una cuadrícula de muchas columnas (romanos del 1 al 100) no son fichas
  const fichas = columnas.length <= 7 && !cabe(columnas, filas)
  // max-sm: solo en pantallas estrechas y solo si no cabe
  const f = clases => (fichas ? clases : '')
  return (
    <div className={`overflow-x-auto rounded-xl border border-white/10 mb-3 last:mb-0 ${f('max-sm:border-0 max-sm:rounded-none')}`}>
      <table className={`w-full text-left text-[13px] sm:text-sm border-collapse ${f('max-sm:block max-sm:text-sm')}`}>
        <thead className={f('max-sm:sr-only')}>
          <tr className="bg-white/[0.07]">{columnas.map((h, j) => <th key={j} scope="col" className="text-amber-300 font-bold px-1.5 sm:px-2.5 py-2 align-bottom">{h}</th>)}</tr>
        </thead>
        <tbody className={f('max-sm:block max-sm:space-y-2')}>
          {filas.map((fila, j) => (
            <tr key={j} className={`border-t border-white/[0.07] even:bg-white/[0.03] ${f('max-sm:block max-sm:rounded-xl max-sm:border max-sm:border-white/10 max-sm:bg-white/[0.04] max-sm:px-3 max-sm:py-2.5')}`}>
              {fila.map((x, k) => (k === 0
                ? <th key={k} scope="row" className={`px-1.5 sm:px-2.5 py-2 align-top text-white font-bold ${f('max-sm:block max-sm:p-0 max-sm:pb-1 max-sm:text-[15px]')}`}>{x}</th>
                : (
                  <td key={k} data-col={columnas[k]}
                    className={`px-1.5 sm:px-2.5 py-2 align-top text-white/80 leading-relaxed ${f(`max-sm:block max-sm:p-0 max-sm:py-0.5 max-sm:before:content-[attr(data-col)] max-sm:before:text-amber-300/90 max-sm:before:font-semibold max-sm:before:mr-2 ${x === '' || x === '—' ? 'max-sm:hidden' : ''}`)}`}>{x}</td>
                )))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
