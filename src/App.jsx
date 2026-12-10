import { useState, useEffect, lazy, Suspense } from 'react'
import SobreExamenAuto from './components/SobreExamenAuto'
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import SeguimientoPasos from './components/SeguimientoPasos'
import { Analytics } from '@vercel/analytics/react'
import Particles from './components/Particles'
import { useFondo } from './lib/fondo'
import Navbar from './components/Navbar'
import SideNav, { useConBarraLateral } from './components/SideNav'
import AvisoRetoDirecto from './components/AvisoRetoDirecto'
import SideRails from './components/SideRails'
import AccessGate from './components/AccessGate'
import CookieBanner, { useCookieConsent } from './components/CookieBanner'
import ErrorBoundary from './components/ErrorBoundary'
import { LangProvider, useLang } from './context/LangContext'
import { applyConsent } from './lib/consent'
import { routableExams } from './lib/exams'
import { CURSOS_LANDING } from './data/landingsCurso'

// Lazy-loaded pages — only downloaded when the user navigates to them
const Landing            = lazy(() => import('./pages/Landing'))
const PagoGracias        = lazy(() => import('./pages/PagoGracias'))
const Home               = lazy(() => import('./pages/Home'))
const Estudiar           = lazy(() => import('./pages/Estudiar'))
const Temario            = lazy(() => import('./pages/Temario'))
const HistoriaIndex      = lazy(() => import('./pages/HistoriaIndex'))
const HistoriaTema       = lazy(() => import('./pages/HistoriaTema'))
const MatematicasIndex   = lazy(() => import('./pages/MatematicasIndex'))
const MatematicasTema    = lazy(() => import('./pages/MatematicasTema'))
const MatematicasPractica= lazy(() => import('./pages/MatematicasPractica'))
const ExamenMatematicas  = lazy(() => import('./pages/ExamenMatematicas'))
const Juegos             = lazy(() => import('./pages/Juegos'))
const JuegosCurso        = lazy(() => import('./pages/JuegosCurso'))
const PreguntaDiaria     = lazy(() => import('./pages/PreguntaDiaria'))
const ExamenJuego        = lazy(() => import('./pages/ExamenJuego'))
const TuthorTime         = lazy(() => import('./pages/TuthorTime'))
const TuthorTimeRoguelike= lazy(() => import('./pages/TuthorTimeRoguelike'))
const OrdenTemporal      = lazy(() => import('./pages/OrdenTemporal'))
const PorQuePaso         = lazy(() => import('./pages/PorQuePaso'))
const ExamenLineaTemporal= lazy(() => import('./pages/ExamenLineaTemporal'))
const MenorAMayor        = lazy(() => import('./pages/MenorAMayor'))
const RelojHoras         = lazy(() => import('./pages/RelojHoras'))
const ElCambio           = lazy(() => import('./pages/ElCambio'))
const NumerosRomanos     = lazy(() => import('./pages/NumerosRomanos'))
const EscaleraUnidades   = lazy(() => import('./pages/EscaleraUnidades'))
const Redondeo           = lazy(() => import('./pages/Redondeo'))
const TablasMultiplicar  = lazy(() => import('./pages/TablasMultiplicar'))
const ExamenTema         = lazy(() => import('./pages/ExamenTema'))
const CicloOrdenExamen   = lazy(() => import('./pages/CicloOrdenExamen'))
const Perfil             = lazy(() => import('./pages/Perfil'))
const Top                = lazy(() => import('./pages/Top'))
const Novedades          = lazy(() => import('./pages/Novedades'))
const Tienda             = lazy(() => import('./pages/Tienda'))
const MiPlan             = lazy(() => import('./pages/MiPlan'))
const QuienEsQuien       = lazy(() => import('./pages/QuienEsQuien'))
const Acercate           = lazy(() => import('./pages/Acercate'))
const AcercateRoguelike  = lazy(() => import('./pages/AcercateRoguelike'))
const Portadas           = lazy(() => import('./pages/Portadas'))
const PortadasExamen     = lazy(() => import('./pages/PortadasExamen'))
const EpocasHistoricas   = lazy(() => import('./pages/EpocasHistoricas'))
const GeoRush            = lazy(() => import('./pages/GeoRush'))
const GeoMapa            = lazy(() => import('./pages/GeoMapa'))
const NumPath            = lazy(() => import('./pages/NumPath'))
const RepartePastel      = lazy(() => import('./pages/RepartePastel'))
const Rebajas            = lazy(() => import('./pages/Rebajas'))
const PorcentajesTema    = lazy(() => import('./pages/PorcentajesTema'))
const BloquesPrimos      = lazy(() => import('./pages/BloquesPrimos'))
const DivisibilidadTema  = lazy(() => import('./pages/DivisibilidadTema'))
const AnguloRecto        = lazy(() => import('./pages/AnguloRecto'))
const TrigonometriaTema  = lazy(() => import('./pages/TrigonometriaTema'))
const EscalaUniverso     = lazy(() => import('./pages/EscalaUniverso'))
const PotenciasTema      = lazy(() => import('./pages/PotenciasTema'))
const SigueSerie         = lazy(() => import('./pages/SigueSerie'))
const SucesionesTema     = lazy(() => import('./pages/SucesionesTema'))
const SaltaRecta         = lazy(() => import('./pages/SaltaRecta'))
const EstadisticoExpres  = lazy(() => import('./pages/EstadisticoExpres'))
const LeeElGrafico       = lazy(() => import('./pages/LeeElGrafico'))
const Trayectoria        = lazy(() => import('./pages/Trayectoria'))
const TrayectoriaExamen  = lazy(() => import('./pages/TrayectoriaExamen'))
const Portero            = lazy(() => import('./pages/Portero'))
const InfoJuegosHub      = lazy(() => import('./pages/InfoJuegosHub'))
const InfoJuegoFicha     = lazy(() => import('./pages/InfoJuegoFicha'))
const GeografiaIndex     = lazy(() => import('./pages/GeografiaIndex'))
const GeografiaTema      = lazy(() => import('./pages/GeografiaTema'))
const GeoRushExamen      = lazy(() => import('./pages/GeoRushExamen'))
const GeoMapaExamen      = lazy(() => import('./pages/GeoMapaExamen'))
const InfoEstudiar       = lazy(() => import('./pages/InfoEstudiar'))
const InfoEstudiarFicha  = lazy(() => import('./pages/InfoEstudiarFicha'))
const InfoDiaria         = lazy(() => import('./pages/InfoDiaria'))
const Privacidad         = lazy(() => import('./pages/Privacidad'))
const Comunidad          = lazy(() => import('./pages/Comunidad'))
const Admin              = lazy(() => import('./pages/Admin'))
const Contacto           = lazy(() => import('./pages/Contacto'))
const Colaborar          = lazy(() => import('./pages/Colaborar'))
const Profesores         = lazy(() => import('./pages/Profesores'))
const LandingProfe       = lazy(() => import('./pages/LandingProfe'))
const Recursos           = lazy(() => import('./pages/Recursos'))
const RecursoFunciones   = lazy(() => import('./pages/RecursoFunciones'))
const RecursoEcuaciones  = lazy(() => import('./pages/RecursoEcuaciones'))
const RecursoEstadistica = lazy(() => import('./pages/RecursoEstadistica'))
const RecursoMcm         = lazy(() => import('./pages/RecursoMcm'))
const RecursoPorcentajes = lazy(() => import('./pages/RecursoPorcentajes'))
const RecursoFracciones  = lazy(() => import('./pages/RecursoFracciones'))
const RecursoSistemaSolar = lazy(() => import('./pages/RecursoSistemaSolar'))
const RecursoGlobo       = lazy(() => import('./pages/RecursoGlobo'))
const ProfesorPanel      = lazy(() => import('./pages/ProfesorPanel'))
const RankingClase       = lazy(() => import('./pages/RankingClase'))
const RedirigeRanking    = lazy(() => import('./pages/RankingClase').then(m => ({ default: m.RedirigeRanking })))
const RetoEntrada        = lazy(() => import('./pages/RetoEntrada'))
const ProfesorClase      = lazy(() => import('./pages/ProfesorClase'))
const Clase              = lazy(() => import('./pages/Clase'))
const TareaExamen        = lazy(() => import('./pages/TareaExamen'))
const EditorExamen       = lazy(() => import('./pages/EditorExamen'))
const ImprimirExamen     = lazy(() => import('./pages/ImprimirExamen'))
const ReportarBug        = lazy(() => import('./pages/ReportarBug'))
const PorteroExamen      = lazy(() => import('./pages/PorteroExamen'))
const FuncionesTema       = lazy(() => import('./pages/FuncionesTema'))
const GeoMapaEspanaExamen  = lazy(() => import('./pages/GeoMapaEspanaExamen'))
const GeoMapaEEUUExamen    = lazy(() => import('./pages/GeoMapaEEUUExamen'))
const QuimicaIndex           = lazy(() => import('./pages/QuimicaIndex'))
const EconomiaIndex          = lazy(() => import('./pages/EconomiaIndex'))
const MusicaIndex            = lazy(() => import('./pages/MusicaIndex'))
const VidaPracticaIndex      = lazy(() => import('./pages/VidaPracticaIndex'))
const PrimerosAuxiliosEscenario = lazy(() => import('./pages/PrimerosAuxiliosEscenario'))
const QuimicaTema            = lazy(() => import('./pages/QuimicaTema'))
const GeometriaTema          = lazy(() => import('./pages/GeometriaTema'))
const ElIntruso              = lazy(() => import('./pages/ElIntruso'))
const Spicy                  = lazy(() => import('./pages/Spicy'))
const OfertaDemanda          = lazy(() => import('./pages/OfertaDemanda'))
const PuntoMuerto            = lazy(() => import('./pages/PuntoMuerto'))
const CuentasClaras          = lazy(() => import('./pages/CuentasClaras'))
const PentagramaPath         = lazy(() => import('./pages/PentagramaPath'))
const CompasCompleto         = lazy(() => import('./pages/CompasCompleto'))
const LaOrquesta             = lazy(() => import('./pages/LaOrquesta'))
const EscalasAcordes         = lazy(() => import('./pages/EscalasAcordes'))
const TocaOrquesta           = lazy(() => import('./pages/TocaOrquesta'))
const RecursoEnsayo          = lazy(() => import('./pages/RecursoEnsayo'))
const QuienDesafina          = lazy(() => import('./pages/QuienDesafina'))
const QueHoraEs              = lazy(() => import('./pages/QueHoraEs'))
const ContinentesOceanos     = lazy(() => import('./pages/ContinentesOceanos'))
const PuzleMapa              = lazy(() => import('./pages/PuzleMapa'))
const MasLejos               = lazy(() => import('./pages/MasLejos'))
const MasOMenos              = lazy(() => import('./pages/MasOMenos'))
const Reaccion               = lazy(() => import('./pages/Reaccion'))
const SenalASenal            = lazy(() => import('./pages/SenalASenal'))
const OjoAlMensaje           = lazy(() => import('./pages/OjoAlMensaje'))
const FuerzaNeta             = lazy(() => import('./pages/FuerzaNeta'))
const Balanza                = lazy(() => import('./pages/Balanza'))
const BalanzaEcuaciones      = lazy(() => import('./pages/BalanzaEcuaciones'))
const FuncionesGrafica       = lazy(() => import('./pages/FuncionesGrafica'))
const BalanzaAlgebraica      = lazy(() => import('./pages/BalanzaAlgebraica'))
const CruceRectas            = lazy(() => import('./pages/CruceRectas'))
const LaFiesta               = lazy(() => import('./pages/LaFiesta'))
const CazaRaiz               = lazy(() => import('./pages/CazaRaiz'))
const CuantoCabe             = lazy(() => import('./pages/CuantoCabe'))
const ConstruyeFigura        = lazy(() => import('./pages/ConstruyeFigura'))
const MontaVerbo             = lazy(() => import('./pages/MontaVerbo'))
const AnalizaFrases          = lazy(() => import('./pages/AnalizaFrases'))
const OrdenaFrase            = lazy(() => import('./pages/OrdenaFrase'))
const QueVes                 = lazy(() => import('./pages/QueVes'))
const Genetica               = lazy(() => import('./pages/Genetica'))
const Orbita                 = lazy(() => import('./pages/Orbita'))
const ElTiempo               = lazy(() => import('./pages/ElTiempo'))
const CicloRocas             = lazy(() => import('./pages/CicloRocas'))
const ArbolVida              = lazy(() => import('./pages/ArbolVida'))
const Brote                  = lazy(() => import('./pages/Brote'))
const PlacasMovimiento       = lazy(() => import('./pages/PlacasMovimiento'))
const Engranajes             = lazy(() => import('./pages/Engranajes'))
const LeeElMovimiento        = lazy(() => import('./pages/LeeElMovimiento'))
const CadenaEnergia          = lazy(() => import('./pages/CadenaEnergia'))
const Termometro             = lazy(() => import('./pages/Termometro'))
const NewtonAccion           = lazy(() => import('./pages/NewtonAccion'))
const FlotaHunde             = lazy(() => import('./pages/FlotaHunde'))
const LeeLaEtiqueta          = lazy(() => import('./pages/LeeLaEtiqueta'))
const ClaveDicotomica        = lazy(() => import('./pages/ClaveDicotomica'))
const Coordenadas            = lazy(() => import('./pages/Coordenadas'))
const PiramidePoblacion      = lazy(() => import('./pages/PiramidePoblacion'))
const Europa27               = lazy(() => import('./pages/Europa27'))
const RiosMontanas           = lazy(() => import('./pages/RiosMontanas'))
const EscapeNavidad          = lazy(() => import('./pages/EscapeNavidad'))
const EscapeCodice           = lazy(() => import('./pages/EscapeCodice'))
const DiloEnIngles           = lazy(() => import('./pages/DiloEnIngles'))
const QuienDecide            = lazy(() => import('./pages/QuienDecide'))
const QuienLoPenso           = lazy(() => import('./pages/QuienLoPenso'))
const Climograma             = lazy(() => import('./pages/Climograma'))
const QueEstilo              = lazy(() => import('./pages/QueEstilo'))
const LaGaleria              = lazy(() => import('./pages/LaGaleria'))
const MideElVerso            = lazy(() => import('./pages/MideElVerso'))
const ArteIndex              = lazy(() => import('./pages/ArteIndex'))
const FilosofiaIndex         = lazy(() => import('./pages/FilosofiaIndex'))
const RayosX                 = lazy(() => import('./pages/RayosX'))
const OjoOido                = lazy(() => import('./pages/OjoOido'))
const CircuitoCerrado        = lazy(() => import('./pages/CircuitoCerrado'))
const RayoDeLuz              = lazy(() => import('./pages/RayoDeLuz'))
const EncuentraElemento      = lazy(() => import('./pages/EncuentraElemento'))
const CadenaAlimentaria      = lazy(() => import('./pages/CadenaAlimentaria'))
const Microscopio            = lazy(() => import('./pages/Microscopio'))
const PonLaTilde             = lazy(() => import('./pages/PonLaTilde'))
const QueLetra               = lazy(() => import('./pages/QueLetra'))
const FabricaPalabras        = lazy(() => import('./pages/FabricaPalabras'))
const ComaAComa              = lazy(() => import('./pages/ComaAComa'))
const Cazafiguras            = lazy(() => import('./pages/Cazafiguras'))
const DetectiveTextos        = lazy(() => import('./pages/DetectiveTextos'))
const LaBiblioteca           = lazy(() => import('./pages/LaBiblioteca'))
const CorrigeElTexto         = lazy(() => import('./pages/CorrigeElTexto'))
const CambioEstado           = lazy(() => import('./pages/CambioEstado'))
const MedidorPh              = lazy(() => import('./pages/MedidorPh'))
const PreparaDisolucion      = lazy(() => import('./pages/PreparaDisolucion'))
const QueEnlace              = lazy(() => import('./pages/QueEnlace'))
const RecetaQuimica          = lazy(() => import('./pages/RecetaQuimica'))
const ConstruyeAtomo         = lazy(() => import('./pages/ConstruyeAtomo'))
const BajoPresion            = lazy(() => import('./pages/BajoPresion'))
const CadenaCarbono          = lazy(() => import('./pages/CadenaCarbono'))
const NombraCompuesto        = lazy(() => import('./pages/NombraCompuesto'))
const ElLaboratorio          = lazy(() => import('./pages/ElLaboratorio'))
const Diagnostico            = lazy(() => import('./pages/Diagnostico'))
const FraccionesTema         = lazy(() => import('./pages/FraccionesTema'))
const EstadisticaTema        = lazy(() => import('./pages/EstadisticaTema'))
const EnterosRacionalesTema  = lazy(() => import('./pages/EnterosRacionalesTema'))
const AlgebraTema            = lazy(() => import('./pages/AlgebraTema'))
const IdiomasIndex           = lazy(() => import('./pages/IdiomasIndex'))
const EspanolIndex           = lazy(() => import('./pages/EspanolIndex'))
const EspanolGramaticaIndex  = lazy(() => import('./pages/EspanolGramaticaIndex'))
const EspanolGramaticaTema   = lazy(() => import('./pages/EspanolGramaticaTema'))
const EspanolOrtografiaIndex = lazy(() => import('./pages/EspanolOrtografiaIndex'))
const EspanolOrtografiaTema = lazy(() => import('./pages/EspanolOrtografiaTema'))
const InglesGrammarTema      = lazy(() => import('./pages/InglesGrammarTema'))
const MatematicasTemaExtra   = lazy(() => import('./pages/MatematicasTemaExtra'))
const TemaEstudioExtra       = lazy(() => import('./pages/TemaEstudioExtra'))
const InglesIndex            = lazy(() => import('./pages/InglesIndex'))
const InglesGrammarIndex     = lazy(() => import('./pages/InglesGrammarIndex'))
const PiezaQueFalta          = lazy(() => import('./pages/PiezaQueFalta'))
const VerbosIrregulares      = lazy(() => import('./pages/VerbosIrregulares'))
const ElMensajero            = lazy(() => import('./pages/ElMensajero'))
const TablaVerdad            = lazy(() => import('./pages/TablaVerdad'))

// Rutas de exámenes generadas desde el registro central (src/lib/exams.js).
// Añadir un examen allí crea su ruta automáticamente.
const EXAM_ROUTES = routableExams().map(e => ({ ...e, Component: lazy(e.page) }))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
      <div className="w-8 h-8 border-2 border-white/20 border-t-[#EDAE49] rounded-full animate-spin" />
    </div>
  )
}

function AppRoutes() {
  return (
    <>
      {/* La raíz ES el producto (Home). La landing de venta a familias vive en
          /para-familias. /app se conserva como redirección para enlaces y
          marcadores antiguos. Chrome distinto por ruta — ver CHROMELESS_PATHS. */}
      <Route index element={<Home />} />
      <Route path="para-familias" element={<Landing />} />
      <Route path="app" element={<Navigate to=".." relative="path" replace />} />
      <Route path="pago/gracias" element={<PagoGracias />} />

      {/* ── ESTUDIAR ── */}
      <Route path="estudiar" element={<Estudiar />} />
      {/* El mapa completo: materia → tema → actividad, derivado de los
          registros (lib/temario.js). Es la página que contesta "¿qué hay
          aquí?", que hasta ahora no tenía respuesta en ningún sitio. */}
      <Route path="temario" element={<Temario />} />
      <Route path="estudiar/historia" element={<HistoriaIndex />} />
      <Route path="estudiar/historia/:categoria" element={<HistoriaTema />} />
      <Route path="estudiar/economia" element={<EconomiaIndex />} />
      <Route path="estudiar/musica" element={<MusicaIndex />} />
      <Route path="estudiar/arte" element={<ArteIndex />} />
      <Route path="estudiar/filosofia" element={<FilosofiaIndex />} />
      <Route path="estudiar/vida-practica" element={<VidaPracticaIndex />} />
      <Route path="estudiar/vida-practica/:tema" element={<PrimerosAuxiliosEscenario />} />
      <Route path="estudiar/matematicas" element={<MatematicasIndex />} />
      <Route path="estudiar/matematicas/funciones" element={<FuncionesTema />} />
      <Route path="estudiar/matematicas/geometria" element={<GeometriaTema />} />
      <Route path="estudiar/matematicas/fracciones" element={<FraccionesTema />} />
      <Route path="estudiar/matematicas/estadistica" element={<EstadisticaTema />} />
      <Route path="estudiar/matematicas/enteros-racionales" element={<EnterosRacionalesTema />} />
      <Route path="estudiar/matematicas/algebra" element={<AlgebraTema />} />
      <Route path="estudiar/matematicas/numeros-romanos" element={<MatematicasTemaExtra slug="numeros-romanos" />} />
      <Route path="estudiar/matematicas/teorema-de-pitagoras" element={<MatematicasTemaExtra slug="teorema-de-pitagoras" />} />
      <Route path="estudiar/matematicas/sistemas-de-ecuaciones" element={<MatematicasTemaExtra slug="sistemas-de-ecuaciones" />} />
      <Route path="estudiar/matematicas/numeros-decimales" element={<MatematicasTemaExtra slug="numeros-decimales" />} />
      <Route path="estudiar/matematicas/cuerpos-geometricos" element={<MatematicasTemaExtra slug="cuerpos-geometricos" />} />
      <Route path="estudiar/matematicas/ecuaciones-de-segundo-grado" element={<MatematicasTemaExtra slug="ecuaciones-de-segundo-grado" />} />
      <Route path="estudiar/matematicas/proporcionalidad" element={<MatematicasTemaExtra slug="proporcionalidad" />} />
      <Route path="estudiar/matematicas/porcentajes" element={<PorcentajesTema />} />
      <Route path="estudiar/matematicas/divisibilidad" element={<DivisibilidadTema />} />
      <Route path="estudiar/matematicas/trigonometria" element={<TrigonometriaTema />} />
      <Route path="estudiar/matematicas/potencias" element={<PotenciasTema />} />
      <Route path="estudiar/matematicas/sucesiones" element={<SucesionesTema />} />
      <Route path="estudiar/matematicas/:modo" element={<MatematicasTema />} />
      <Route path="estudiar/matematicas/:modo/jugar" element={<MatematicasPractica />} />
      <Route path="estudiar/matematicas/:modo/examen" element={<ExamenMatematicas />} />

      {/* Exámenes */}
      <Route path="examen/historia" element={<ExamenJuego />} />
      <Route path="examen/linea-temporal" element={<ExamenLineaTemporal />} />
      <Route path="examen/ciclo/:categoria" element={<CicloOrdenExamen />} />
      <Route path="examen/diagnostico" element={<Diagnostico />} />
      <Route path="examen/diagnostico/:diagId" element={<Diagnostico />} />
      {/* Catálogo por tema (src/lib/topicCatalog.js): una ruta por materia */}
      <Route path="examen/historia/:tema/:formato" element={<ExamenTema materia="historia" />} />
      <Route path="examen/matematicas/:tema/:formato" element={<ExamenTema materia="matematicas" />} />
      <Route path="examen/lengua/:tema/:formato" element={<ExamenTema materia="lengua" />} />
      <Route path="examen/geografia/:tema/:formato" element={<ExamenTema materia="geografia" />} />
      <Route path="examen/fisica/:tema/:formato" element={<ExamenTema materia="fisica" />} />
      <Route path="examen/quimica/:tema/:formato" element={<ExamenTema materia="quimica" />} />
      <Route path="examen/biologia/:tema/:formato" element={<ExamenTema materia="biologia" />} />
      <Route path="examen/geologia/:tema/:formato" element={<ExamenTema materia="geologia" />} />
      <Route path="juegos/microscopio" element={<Microscopio />} />
      <Route path="juegos/pon-la-tilde" element={<PonLaTilde />} />
      <Route path="juegos/que-letra" element={<QueLetra />} />
      <Route path="juegos/fabrica-palabras" element={<FabricaPalabras />} />
      <Route path="juegos/coma-a-coma" element={<ComaAComa />} />
      <Route path="juegos/cazafiguras" element={<Cazafiguras />} />
      <Route path="juegos/detective-textos" element={<DetectiveTextos />} />
      <Route path="juegos/la-biblioteca" element={<LaBiblioteca />} />
      <Route path="juegos/corrige-el-texto" element={<CorrigeElTexto />} />
      <Route path="juegos/cambio-estado" element={<CambioEstado />} />
      <Route path="juegos/medidor-ph" element={<MedidorPh />} />
      <Route path="juegos/prepara-disolucion" element={<PreparaDisolucion />} />
      <Route path="juegos/que-enlace" element={<QueEnlace />} />
      <Route path="juegos/receta-quimica" element={<RecetaQuimica />} />
      <Route path="juegos/construye-atomo" element={<ConstruyeAtomo />} />
      <Route path="juegos/bajo-presion" element={<BajoPresion />} />
      <Route path="juegos/cadena-carbono" element={<CadenaCarbono />} />
      <Route path="juegos/nombra-compuesto" element={<NombraCompuesto />} />
      <Route path="juegos/el-laboratorio" element={<ElLaboratorio />} />
      <Route path="juegos/pieza-que-falta" element={<PiezaQueFalta />} />
      <Route path="juegos/verbos-irregulares" element={<VerbosIrregulares />} />
      <Route path="juegos/el-mensajero" element={<ElMensajero />} />
      <Route path="juegos/el-gancho" element={<Navigate to="/examen/el-gancho-tags-test" replace />} />
      <Route path="examen/ingles/:tema/:formato" element={<ExamenTema materia="ingles" />} />
      <Route path="examen/economia/:tema/:formato" element={<ExamenTema materia="economia" />} />
      <Route path="examen/musica/:tema/:formato" element={<ExamenTema materia="musica" />} />
      <Route path="examen/arte/:tema/:formato" element={<ExamenTema materia="arte" />} />
      <Route path="examen/filosofia/:tema/:formato" element={<ExamenTema materia="filosofia" />} />
      <Route path="examen/vida-practica/:tema/:formato" element={<ExamenTema materia="vida-practica" />} />

      {/* ── JUEGOS ── */}
      <Route path="juegos" element={<Juegos />} />
      {/* Páginas de entrada por curso (data/landingsCurso.js) */}
      {Object.keys(CURSOS_LANDING).flatMap(curso => [
        <Route key={curso} path={`juegos/${curso}`} element={<JuegosCurso curso={curso} />} />,
        <Route key={`${curso}-m`} path={`juegos/${curso}/:materia`} element={<JuegosCurso curso={curso} />} />,
      ])}
      <Route path="juegos/tuthor-time" element={<TuthorTimeRoguelike />} />
      <Route path="juegos/tuthor-time/clasico" element={<TuthorTime />} />
      <Route path="juegos/linea-temporal" element={<OrdenTemporal />} />
      <Route path="juegos/por-que-paso" element={<PorQuePaso />} />
      <Route path="juegos/menor-a-mayor" element={<MenorAMayor />} />
      <Route path="juegos/reloj-horas" element={<RelojHoras />} />
      <Route path="juegos/el-cambio" element={<ElCambio />} />
      <Route path="juegos/numeros-romanos" element={<NumerosRomanos />} />
      <Route path="juegos/escalera-unidades" element={<EscaleraUnidades />} />
      <Route path="juegos/redondeo" element={<Redondeo />} />
      <Route path="juegos/tablas-multiplicar" element={<TablasMultiplicar />} />
      <Route path="juegos/quien-es-quien" element={<QuienEsQuien />} />
      <Route path="juegos/acercate" element={<AcercateRoguelike />} />
      <Route path="juegos/acercate/clasico" element={<Acercate />} />
      <Route path="juegos/portadas" element={<Portadas />} />
      <Route path="examen/portadas" element={<PortadasExamen />} />
      <Route path="juegos/epocas-historicas" element={<EpocasHistoricas />} />

      {/* ── EXÁMENES (generados desde src/lib/exams.js) ── */}
      {EXAM_ROUTES.map(e => <Route key={e.id} path={e.path} element={<e.Component />} />)}

      {/* ── CIENCIAS (cuatro asignaturas: química, física, biología, geología) ── */}
      <Route path="estudiar/quimica" element={<QuimicaIndex disciplina="quimica" />} />
      <Route path="estudiar/quimica/:tema" element={<QuimicaTema />} />
      <Route path="estudiar/fisica" element={<QuimicaIndex disciplina="fisica" />} />
      <Route path="estudiar/fisica/:tema" element={<QuimicaTema />} />
      <Route path="estudiar/biologia" element={<QuimicaIndex disciplina="biologia" />} />
      <Route path="estudiar/biologia/los-sentidos" element={<TemaEstudioExtra slug="los-sentidos" />} />
      <Route path="estudiar/biologia/fotosintesis" element={<TemaEstudioExtra slug="fotosintesis" />} />
      <Route path="estudiar/quimica/reacciones-quimicas" element={<TemaEstudioExtra slug="reacciones-quimicas" />} />
      <Route path="estudiar/biologia/:tema" element={<QuimicaTema />} />
      <Route path="estudiar/geologia" element={<QuimicaIndex disciplina="geologia" />} />
      <Route path="estudiar/geologia/:tema" element={<QuimicaTema />} />

      {/* ── IDIOMAS ── */}
      <Route path="estudiar/idiomas"                          element={<IdiomasIndex />} />
      <Route path="estudiar/idiomas/espanol"                  element={<EspanolIndex />} />
      <Route path="estudiar/idiomas/espanol/gramatica"        element={<EspanolGramaticaIndex />} />
      <Route path="estudiar/idiomas/espanol/gramatica/:tema"  element={<EspanolGramaticaTema />} />
      <Route path="estudiar/idiomas/espanol/ortografia"       element={<EspanolOrtografiaIndex />} />
      <Route path="estudiar/idiomas/espanol/ortografia/:tema" element={<EspanolOrtografiaTema />} />
      <Route path="estudiar/idiomas/ingles"                   element={<InglesIndex />} />
      <Route path="estudiar/idiomas/ingles/grammar"           element={<InglesGrammarIndex />} />
      <Route path="estudiar/idiomas/ingles/grammar/:tema"     element={<InglesGrammarTema />} />

      {/* ── GEOGRAFÍA ── */}
      <Route path="estudiar/geografia" element={<GeografiaIndex />} />
      <Route path="estudiar/idiomas/espanol/literatura/generos-literarios" element={<TemaEstudioExtra slug="generos-literarios" />} />
      <Route path="estudiar/idiomas/espanol/literatura/figuras-literarias" element={<TemaEstudioExtra slug="figuras-literarias" />} />
      <Route path="estudiar/idiomas/espanol/literatura/la-descripcion" element={<TemaEstudioExtra slug="la-descripcion" />} />
      <Route path="estudiar/idiomas/espanol/literatura/texto-argumentativo" element={<TemaEstudioExtra slug="texto-argumentativo" />} />
      <Route path="estudiar/idiomas/espanol/literatura/tipos-de-texto" element={<TemaEstudioExtra slug="tipos-de-texto" />} />
      <Route path="estudiar/geografia/continentes-y-oceanos" element={<TemaEstudioExtra slug="continentes-y-oceanos" />} />
      <Route path="estudiar/geografia/ciclo-del-agua" element={<TemaEstudioExtra slug="ciclo-del-agua" />} />
      <Route path="estudiar/geografia/relieve-de-espana" element={<TemaEstudioExtra slug="relieve-de-espana" />} />
      <Route path="estudiar/geografia/clima-de-espana" element={<TemaEstudioExtra slug="clima-de-espana" />} />
      <Route path="estudiar/geografia/provincias-de-espana" element={<TemaEstudioExtra slug="provincias-de-espana" />} />
      <Route path="estudiar/geografia/:region" element={<GeografiaTema />} />
      <Route path="examen/geografia" element={<GeoRushExamen />} />
      <Route path="examen/geomapa" element={<GeoMapaExamen />} />
      <Route path="examen/geomapa-espana" element={<GeoMapaEspanaExamen />} />
      <Route path="examen/geomapa-eeuu"   element={<GeoMapaEEUUExamen />} />
      <Route path="juegos/georush" element={<GeoRush />} />
      <Route path="juegos/geomapa" element={<GeoMapa />} />
      <Route path="juegos/numpath" element={<NumPath />} />
      <Route path="juegos/reparte-pastel" element={<RepartePastel />} />
      <Route path="juegos/rebajas" element={<Rebajas />} />
      <Route path="juegos/bloques-primos" element={<BloquesPrimos />} />
      <Route path="juegos/angulo-recto" element={<AnguloRecto />} />
      <Route path="juegos/escala-universo" element={<EscalaUniverso />} />
      <Route path="juegos/sigue-serie" element={<SigueSerie />} />
      <Route path="juegos/salta-recta" element={<SaltaRecta />} />
      <Route path="juegos/lee-el-grafico" element={<LeeElGrafico />} />
      <Route path="juegos/estadistico-expres" element={<EstadisticoExpres />} />
      <Route path="juegos/trayectoria" element={<Trayectoria />} />
      <Route path="juegos/portero" element={<Portero />} />
      <Route path="juegos/intruso" element={<ElIntruso />} />
      <Route path="juegos/spicy" element={<Spicy />} />
      <Route path="juegos/oferta-demanda" element={<OfertaDemanda />} />
      <Route path="juegos/punto-muerto" element={<PuntoMuerto />} />
      <Route path="juegos/cuentas-claras" element={<CuentasClaras />} />
      <Route path="juegos/pentagrama-path" element={<PentagramaPath />} />
      <Route path="juegos/compas-completo" element={<CompasCompleto />} />
      <Route path="juegos/la-orquesta" element={<LaOrquesta />} />
      <Route path="juegos/escalas-acordes" element={<EscalasAcordes />} />
      <Route path="juegos/toca-con-la-orquesta" element={<TocaOrquesta />} />
      <Route path="juegos/quien-desafina" element={<QuienDesafina />} />
      <Route path="juegos/que-hora-es" element={<QueHoraEs />} />
      <Route path="juegos/continentes-oceanos" element={<ContinentesOceanos />} />
      <Route path="juegos/puzle-mapa" element={<PuzleMapa />} />
      <Route path="juegos/mas-lejos" element={<MasLejos />} />
      <Route path="juegos/mas-o-menos" element={<MasOMenos />} />
      <Route path="juegos/reaccion" element={<Reaccion />} />
      <Route path="juegos/senal-a-senal" element={<SenalASenal />} />
      <Route path="juegos/ojo-al-mensaje" element={<OjoAlMensaje />} />
      <Route path="juegos/fuerza-neta" element={<FuerzaNeta />} />
      <Route path="juegos/balanza" element={<Balanza />} />
      <Route path="juegos/balanza-ecuaciones" element={<BalanzaEcuaciones />} />
      <Route path="juegos/funciones-grafica" element={<FuncionesGrafica />} />
      <Route path="juegos/balanza-algebraica" element={<BalanzaAlgebraica />} />
      <Route path="juegos/cruce-rectas" element={<CruceRectas />} />
      <Route path="juegos/la-fiesta" element={<LaFiesta />} />
      <Route path="juegos/caza-la-raiz" element={<CazaRaiz />} />
      <Route path="juegos/cuanto-cabe" element={<CuantoCabe />} />
      <Route path="juegos/construye-figura" element={<ConstruyeFigura />} />
      <Route path="juegos/monta-el-verbo" element={<MontaVerbo />} />
      <Route path="juegos/analiza-frases" element={<AnalizaFrases />} />
      <Route path="juegos/ordena-frase" element={<OrdenaFrase />} />
      <Route path="juegos/que-ves" element={<QueVes />} />
      <Route path="juegos/genetica" element={<Genetica />} />
      <Route path="juegos/orbita" element={<Orbita />} />
      <Route path="juegos/el-tiempo" element={<ElTiempo />} />
      <Route path="juegos/ciclo-rocas" element={<CicloRocas />} />
      <Route path="juegos/arbol-vida" element={<ArbolVida />} />
      <Route path="juegos/brote" element={<Brote />} />
      <Route path="juegos/placas-movimiento" element={<PlacasMovimiento />} />
      <Route path="juegos/engranajes" element={<Engranajes />} />
      <Route path="juegos/lee-el-movimiento" element={<LeeElMovimiento />} />
      <Route path="juegos/cadena-energia" element={<CadenaEnergia />} />
      <Route path="juegos/termometro" element={<Termometro />} />
      <Route path="juegos/newton-accion" element={<NewtonAccion />} />
      <Route path="juegos/flota-o-se-hunde" element={<FlotaHunde />} />
      <Route path="juegos/lee-la-etiqueta" element={<LeeLaEtiqueta />} />
      <Route path="juegos/clave-dicotomica" element={<ClaveDicotomica />} />
      <Route path="juegos/coordenadas" element={<Coordenadas />} />
      <Route path="juegos/piramide-poblacion" element={<PiramidePoblacion />} />
      <Route path="juegos/europa-27" element={<Europa27 />} />
      <Route path="juegos/rios-montanas" element={<RiosMontanas />} />
      <Route path="juegos/taller-congelado" element={<EscapeNavidad />} />
      <Route path="juegos/codice-robado" element={<EscapeCodice />} />
      <Route path="juegos/dilo-en-ingles" element={<DiloEnIngles />} />
      <Route path="escape/codice-robado" element={<Navigate to="/juegos/codice-robado" replace />} />
      <Route path="juegos/quien-decide" element={<QuienDecide />} />
      <Route path="juegos/quien-lo-penso" element={<QuienLoPenso />} />
      <Route path="juegos/tabla-verdad" element={<TablaVerdad />} />
      <Route path="juegos/climograma" element={<Climograma />} />
      <Route path="juegos/que-estilo" element={<QueEstilo />} />
      <Route path="juegos/la-galeria" element={<LaGaleria />} />
      <Route path="juegos/mide-el-verso" element={<MideElVerso />} />
      <Route path="juegos/rayos-x" element={<RayosX />} />
      <Route path="juegos/ojo-y-oido" element={<OjoOido />} />
      <Route path="juegos/circuito-cerrado" element={<CircuitoCerrado />} />
      <Route path="juegos/rayo-de-luz" element={<RayoDeLuz />} />
      <Route path="juegos/encuentra-elemento" element={<EncuentraElemento />} />
      <Route path="juegos/cadena-alimentaria" element={<CadenaAlimentaria />} />
      <Route path="examen/portero" element={<PorteroExamen />} />
      <Route path="examen/trayectoria" element={<TrayectoriaExamen />} />

      {/* ── INFO / SEO ── */}
      <Route path="info/juegos" element={<InfoJuegosHub />} />
      <Route path="info/juegos/:slug" element={<InfoJuegoFicha />} />
      <Route path="info/estudiar" element={<InfoEstudiar />} />
      <Route path="info/estudiar/:slug" element={<InfoEstudiarFicha />} />
      <Route path="info/diaria" element={<InfoDiaria />} />

      {/* ── OTRAS ── */}
      <Route path="diaria" element={<PreguntaDiaria />} />
      <Route path="perfil" element={<Perfil />} />
      <Route path="top" element={<Top />} />
      <Route path="novedades" element={<Novedades />} />
      <Route path="tienda" element={<Tienda />} />
      <Route path="mi-plan" element={<MiPlan />} />
      <Route path="privacidad" element={<Privacidad />} />
      <Route path="comunidad" element={<Comunidad />} />
      <Route path="admin" element={<Admin />} />
      <Route path="contacto" element={<Contacto />} />
      <Route path="colaborar" element={<Colaborar />} />
      <Route path="reportar-bug" element={<ReportarBug />} />
      <Route path="profesores" element={<Profesores />} />
      <Route path="profesores/:slug" element={<LandingProfe />} />
      <Route path="recursos" element={<Recursos />} />
      <Route path="recursos/funciones" element={<RecursoFunciones />} />
      <Route path="recursos/ensayo-orquesta" element={<RecursoEnsayo />} />
      <Route path="recursos/funciones/:tipo" element={<RecursoFunciones />} />
      <Route path="recursos/ecuaciones" element={<RecursoEcuaciones />} />
      <Route path="recursos/ecuaciones/:tipo" element={<RecursoEcuaciones />} />
      <Route path="recursos/estadistica" element={<RecursoEstadistica />} />
      <Route path="recursos/estadistica/:tipo" element={<RecursoEstadistica />} />
      <Route path="recursos/mcm-mcd" element={<RecursoMcm />} />
      <Route path="recursos/mcm-mcd/:tipo" element={<RecursoMcm />} />
      <Route path="recursos/porcentajes" element={<RecursoPorcentajes />} />
      <Route path="recursos/porcentajes/:tipo" element={<RecursoPorcentajes />} />
      <Route path="recursos/fracciones" element={<RecursoFracciones />} />
      <Route path="recursos/fracciones/:tipo" element={<RecursoFracciones />} />
      <Route path="recursos/sistema-solar" element={<RecursoSistemaSolar />} />
      <Route path="recursos/globo-terraqueo" element={<RecursoGlobo />} />
      {/* Retos de clase: el alumno entra por /reto; el profe los gestiona en su zona */}
      <Route path="reto" element={<RetoEntrada />} />
      <Route path="reto/:codigo" element={<RetoEntrada />} />
      <Route path="reto/:codigo/clase" element={<RankingClase />} />
      <Route path="profesor/reto/:codigo" element={<RankingClase profe />} />
      <Route path="ranking" element={<RedirigeRanking />} />
      <Route path="ranking/:codigo" element={<RedirigeRanking />} />
      <Route path="profesor" element={<ProfesorPanel />} />
      <Route path="profesor/clase/:classId" element={<ProfesorClase />} />
      <Route path="profesor/examenes/:examId" element={<EditorExamen />} />
      <Route path="profesor/examenes/:examId/imprimir" element={<ImprimirExamen />} />
      <Route path="clase" element={<Clase />} />
      <Route path="clase/examen/:taskId" element={<TareaExamen />} />
    </>
  )
}

function NotFound() {
  const { tr, localPath } = useLang()
  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 text-center">
      <div className="text-6xl mb-4">🔍</div>
      <h1 className="text-3xl font-black text-white mb-2">
        {tr({ es: 'Página no encontrada', en: 'Page not found', ca: 'Pàgina no trobada' })}
      </h1>
      <p className="text-white/40 mb-6 text-sm">
        {tr({ es: 'Esta página no existe o fue eliminada.', en: 'This page does not exist or was removed.', ca: 'Aquesta pàgina no existeix o ha estat eliminada.' })}
      </p>
      <a href={localPath('/')} className="bg-[#EDAE49] text-black font-black px-6 py-3 rounded-2xl hover:bg-amber-400 transition-colors">
        {tr({ es: '← Volver al inicio', en: '← Back to home', ca: "← Tornar a l'inici" })}
      </a>
    </div>
  )
}

// Páginas que traen su propio encabezado y su propio fondo: la landing de
// venta y la vuelta del pago. Se les quita el chrome de la app (navbar, bosque
// de fondo, partículas) para que se lean como lo que son — páginas de producto,
// no producto. El path llega sin prefijo de idioma.
const CHROMELESS_PATHS = new Set(['/para-familias', '/pago/gracias'])

function useIsChromeless() {
  const { pathname } = useLocation()
  const neutral = pathname.replace(/^\/(en|ca)(?=\/|$)/, '') || '/'
  // Sin la barra final, /pago/gracias/ y /pago/gracias son la misma página.
  return CHROMELESS_PATHS.has(neutral.replace(/\/$/, '') || '/')
}

// Deja sitio a la barra lateral (SideNav) en las páginas que la llevan
function ConBarraLateral({ children }) {
  return <div className={useConBarraLateral() ? 'lg:pl-52' : ''}>{children}</div>
}

function Layout({ onConsent }) {
  const chromeless = useIsChromeless()
  const fondo = useFondo()

  // El muro envuelve TODAS las rutas y decide mirando la ruta actual
  // (requiresAccess en lib/paidRoutes.js). Envolver ruta por ruta obligaría a
  // reordenar las de juegos y exámenes, que están repartidas por todo el
  // fichero, para poder anidarlas.
  const routes = (
    <AccessGate>
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Rutas en español (por defecto) */}
        <Route path="/">{AppRoutes()}</Route>
        {/* Rutas en inglés (prefijo /en) */}
        <Route path="/en">{AppRoutes()}</Route>
        {/* Catalán — rutas activas pero selector oculto hasta completar traducción */}
        <Route path="/ca">{AppRoutes()}</Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SobreExamenAuto />
      <SeguimientoPasos />
    </Suspense>
    </AccessGate>
  )

  return (
    <ErrorBoundary>
    <LangProvider>
      {/* <SideRails/> va DENTRO de cada rama, y repetido, a propósito. Puesto
          una sola vez aquí fuera pasan las dos cosas malas a la vez: en la
          landing ('/', chromeless) no se veía, y en el resto se colaba por
          encima de los modales — el envoltorio `relative z-10` de abajo es un
          contexto de apilamiento, así que un raíl hermano suyo con z-20 gana
          al AuthModal (z-100) que vive DENTRO de él. Dentro del envoltorio,
          el orden sale solo: contenido < raíles(20) < navbar(50) < modal(100). */}
      {/* La landing NO lleva raíles: su columna es max-w-6xl (1152px) y a las
          anchuras donde los raíles aparecen (1400px+) le pisarían el
          contenido. Ahí la promoción va en el flujo de la propia página, con
          su sitio pensado. /pago/gracias tampoco: alguien que acaba de pagar
          es la última persona a la que enseñarle un anuncio. */}
      {chromeless ? (
        <div className="min-h-screen font-sans">{routes}</div>
      ) : (
        <div className="min-h-screen font-sans" style={{ position: 'relative' }}>
          {/* Fondo elegible (lib/fondo.js): liso y plano por defecto; el
              bosque pixel-art con luciérnagas, a un clic desde la navbar. */}
          {fondo === 'bosque' ? (
            <>
              <div
                className="fixed inset-0 z-0"
                style={{
                  backgroundImage: 'url(/fondo.webp)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'brightness(0.5)',
                }}
              />
              <Particles />
            </>
          ) : (
            <div className="fixed inset-0 z-0" style={{ background: 'linear-gradient(180deg, #0d1324 0%, #0a0f1d 100%)' }} />
          )}
          <div className="relative z-10">
            <Navbar />
            <AvisoRetoDirecto />
            <SideNav />
            <ConBarraLateral>{routes}</ConBarraLateral>
            <SideRails />
          </div>
        </div>
      )}
      <CookieBanner onConsent={onConsent} />
    </LangProvider>
    </ErrorBoundary>
  )
}

export default function App() {
  const saved = useCookieConsent()
  const [consent, setConsent] = useState(saved)
  const analyticsEnabled = consent?.analytics !== false

  // index.html deja Consent Mode en "denegado" para todo hasta que se sepa
  // qué eligió el usuario. Esto lo levanta: al arrancar con una decisión ya
  // guardada de otra visita (si no, quien aceptó ayer arrastraba el denegado
  // toda la sesión y no veía publicidad personalizada ni contaba en GA) y
  // cada vez que la cambia en el banner.
  useEffect(() => { applyConsent(consent) }, [consent])

  return (
    <BrowserRouter>
      <Layout onConsent={setConsent} />
      <Analytics disabled={!analyticsEnabled} />
    </BrowserRouter>
  )
}
