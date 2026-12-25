import { useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { destinoDeTema } from '../lib/destinoTema'

// Página puente del modelo uniforme materia → tema → formato → nivel
// (ver src/lib/topicCatalog.js). La URL /examen/<materia>/<tema>/<formato>?nivel=
// es estable (sobrevive a recargar y se puede asignar como tarea); aquí se
// traduce al location.state que ya espera cada página de destino, sin tocarlas.
//
// Materia nueva con temas = su <Route> en App.jsx y, solo si su página espera el
// tema con otro nombre, un caso más en src/lib/destinoTema.js.
export default function ExamenTema({ materia }) {
  const { tema, formato } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { lang, localPath } = useLang()

  useEffect(() => {
    // Un enlace viejo a algo que ya no existe va al temario, en vez de quedarse
    // en «Cargando…». /clase redirige solo: alumnos a sus tareas, profesores a
    // /profesor.
    const { ruta, state } = destinoDeTema(materia, tema, formato, { nivel: params.get('nivel'), lang }) ?? { ruta: '/temario' }
    navigate(localPath(ruta), { replace: true, state: { backPath: '/clase', ...state } })
  }, [materia, tema, formato])

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
      <p className="text-white/30 text-sm">Cargando…</p>
    </div>
  )
}
