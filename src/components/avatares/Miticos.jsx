// Los diez animales del tier Mítico: media cara dibujada y su espejo, con el
// lado derecho en sombra. Lienzo 128×128; el círculo lo recorta quien lo usa
// (AvatarFrame, casilla de la tienda). La clave (emoji + ✨) es lo que se
// guarda en la cuenta y en los rankings: no cambiarla. Si algún sitio no
// tuviera el dibujo, se vería ese emoji.

function Lienzo({ className, children }) {
  return <svg viewBox="0 0 128 128" className={className} aria-hidden="true">{children}</svg>
}

// children: la mitad derecha, con x desde el centro. sil: silueta en sombra.
function Cara({ sil, sombra, children }) {
  return (
    <>
      <g transform="translate(64 0) scale(-1 1)">{children}</g>
      <g transform="translate(64 0)">{children}<path d={sil} fill="#050817" opacity={sombra} /></g>
    </>
  )
}

const Lobo = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#16204a" />
    <circle cx="14" cy="40" r="1.2" fill="#fff" />
    <circle cx="24" cy="20" r="1.6" fill="#fff" />
    <circle cx="106" cy="22" r="1.6" fill="#fff" />
    <circle cx="116" cy="48" r="1.2" fill="#fff" />
    <circle cx="12" cy="72" r="1" fill="#fff" />
    <circle cx="64" cy="50" r="45" fill="#f4e7b4" />
    <circle cx="34" cy="38" r="6" fill="#e3d08c" />
    <circle cx="96" cy="62" r="5" fill="#e3d08c" />
    <path d="M0 128V92l14 -14 10 12 12 -18V128zM128 128V92l-14 -14 -10 12 -12 -18V128z" fill="#0d1433" />
    <Cara sil="M0 30L14 32L33 47L35 62L23 75L15 91L0 97z" sombra={0.16}>
    <path d="M0 128V84L22 82L38 94L34 102L50 112L54 128z" fill="#33426b" />
    <path d="M0 30L20 28L38 46L46 64L40 68L48 82L37 83L40 97L26 94L24 108L12 104L0 118z" fill="#50659a" />
    <path d="M0 96L14 90L18 100L8 108L0 122z" fill="#dbe6fa" />
    <path d="M8 38L29 4L38 48z" fill="#3d4f7e" />
    <path d="M17 36L28 15L33 45z" fill="#e59aa8" />
    <path d="M17 36L28 15L25 40z" fill="#b96f86" />
    <path d="M0 30L14 32L33 47L35 62L23 75L15 91L0 97z" fill="#8aa2d4" />
    <path d="M35 62L23 75L15 91L10 80L18 68z" fill="#e9f1ff" />
    <path d="M35 62L30 54L18 68z" fill="#b9caee" />
    <path d="M0 30L8 34L5 52L0 58z" fill="#50659a" />
    <path d="M0 54L7 60L12 78L9 91L0 96z" fill="#f6f9ff" />
    <path d="M0 54L5 60L6 76L0 78z" fill="#cfdcf5" />
    <path d="M5 56L30 47L32 54L15 60z" fill="#33426b" />
    <path d="M10 62L26 55L23 63L15 66z" fill="#ffc933" />
    <ellipse cx="18" cy="61.3" rx="2" ry="3" fill="#0b1020" />
    <circle cx="19" cy="59.8" r=".8" fill="#fff" />
    <path d="M0 77L8 77L5 84L0 87z" fill="#0b1020" />
    <path d="M0 78.5L4 78.5L2 80.5L0 80.5z" fill="#53618c" />
    <path d="M0 86V90Q5 92 9 88" stroke="#0b1020" strokeWidth="1.5" fill="none" />
    </Cara>
  </Lienzo>
)

const Leon = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#7a1f2b" />
    <path transform="rotate(0 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(30 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(60 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(90 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(120 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(150 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(180 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(210 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(240 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(270 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(300 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path transform="rotate(330 64 66)" d="M64 66L54 -30H74z" fill="#93293a" />
    <path d="M64.0 12.0L73.6 27.0L88.4 17.2L91.0 34.8L108.6 31.9L103.8 49.0L121.1 53.5L109.7 67.2L123.7 78.3L107.7 86.2L116.0 102.0L98.2 102.8L99.3 120.5L82.7 114.0L76.5 130.7L64.0 118.0L51.5 130.7L45.3 114.0L28.7 120.5L29.8 102.8L12.0 102.0L20.3 86.2L4.3 78.3L18.3 67.2L6.9 53.5L24.2 49.0L19.4 31.9L37.0 34.8L39.6 17.2L54.4 27.0z" fill="#8f3b12" />
    <path d="M64.0 19.0L72.9 32.0L86.6 24.1L88.9 39.7L104.7 38.6L100.0 53.6L114.7 59.4L104.0 71.0L114.7 82.6L100.0 88.4L104.7 103.4L88.9 102.3L86.6 117.9L72.9 110.0L64.0 123.0L55.1 110.0L41.4 117.9L39.1 102.3L23.3 103.4L28.0 88.4L13.3 82.6L24.0 71.0L13.3 59.4L28.0 53.6L23.3 38.6L39.1 39.7L41.4 24.1L55.1 32.0z" fill="#c9591a" />
    <path d="M64.0 26.0L72.1 37.0L84.4 31.0L86.5 44.6L100.2 45.0L95.8 57.9L107.7 64.7L97.8 74.1L105.1 85.6L92.0 89.3L93.2 102.9L79.8 100.1L74.5 112.7L64.0 104.0L53.5 112.7L48.2 100.1L34.8 102.9L36.0 89.3L22.9 85.6L30.2 74.1L20.3 64.7L32.2 57.9L27.8 45.0L41.5 44.6L43.6 31.0L55.9 37.0z" fill="#ef8a2b" />
    <Cara sil="M0 36L18 38L30 52L30 72L22 86L12 98L0 102z" sombra={0.16}>
    <circle cx="27" cy="44" r="8" fill="#e79a3c" />
    <circle cx="27" cy="45" r="4.5" fill="#8f3b12" />
    <path d="M0 36L18 38L30 52L30 72L22 86L12 98L0 102z" fill="#f8bd5b" />
    <path d="M30 58L30 72L22 86L16 76L24 66z" fill="#e39a3b" />
    <path d="M0 36L9 37L6 56L0 62z" fill="#ffd88a" />
    <path d="M0 58L8 64L10 72L18 78L16 90L8 97L0 99z" fill="#fff0d2" />
    <path d="M0 56L6 60L8 74L0 76z" fill="#f8c873" />
    <path d="M4 58L25 50L28 56L12 62z" fill="#8f3b12" />
    <path d="M9 64L23 58L21 65L14 68z" fill="#5ef0b0" />
    <ellipse cx="16" cy="63.6" rx="1.9" ry="2.9" fill="#0b1020" />
    <circle cx="17" cy="62.2" r=".8" fill="#fff" />
    <path d="M0 74L9 74L5 81L0 84z" fill="#6b2410" />
    <path d="M0 83V88Q7 92 13 86" stroke="#6b2410" strokeWidth="1.8" fill="none" />
    <circle cx="11" cy="82" r=".9" fill="#b0682e" />
    <circle cx="14" cy="85" r=".9" fill="#b0682e" />
    <path d="M0 99L6 97L4 108L0 114z" fill="#8f3b12" />
    </Cara>
    <path d="M40 38L35 12L50 24L64 5L78 24L93 12L88 38Q64 30 40 38z" fill="#ffd23f" />
    <path d="M64 5L78 24L93 12L88 38Q76 34 64 34z" fill="#e8a91c" />
    <path d="M40 38Q64 30 88 38L87 43Q64 35 41 43z" fill="#b87a0e" />
    <path d="M64 19l5 7 -5 7 -5 -7z" fill="#e63950" />
    <circle cx="48" cy="30.5" r="2.5" fill="#4cc3ff" />
    <circle cx="80" cy="30.5" r="2.5" fill="#4cc3ff" />
    <circle cx="35" cy="12" r="3" fill="#fff0b0" />
    <circle cx="64" cy="6" r="3" fill="#fff0b0" />
    <circle cx="93" cy="12" r="3" fill="#fff0b0" />
  </Lienzo>
)

const Dragon = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#2a0f3d" />
    <path d="M0 128V70Q10 82 14 62Q24 78 26 50Q38 72 46 60V128zM128 128V70Q118 82 114 62Q104 78 102 50Q90 72 82 60V128z" fill="#e4461f" />
    <path d="M0 128V90Q10 96 16 80Q24 94 30 74Q38 90 48 84V128zM128 128V90Q118 96 112 80Q104 94 98 74Q90 90 80 84V128z" fill="#ffb02e" />
    <Cara sil="M0 26L12 32L30 46L34 60L24 74L18 92L10 100L0 102z" sombra={0.16}>
    <path d="M0 128V80L24 82L34 100L40 128z" fill="#0d6b5c" />
    <path d="M0 98h12l3 8H0zM0 109h16l2 8H0zM0 120h19l2 8H0z" fill="#f3d98b" />
    <path d="M12 36Q22 24 26 2Q46 20 32 46z" fill="#f3e3b8" />
    <path d="M26 2Q46 20 32 46L26 42Q34 24 26 2z" fill="#c9a86a" />
    <path d="M18 28l12 5M22 18l12 3" stroke="#a58045" strokeWidth="1.5" />
    <path d="M28 50L52 40L44 54L54 62L42 66L46 76L28 74z" fill="#0d6b5c" />
    <path d="M28 54L46 46L40 57L30 60zM30 63L44 62L38 67z" fill="#ff7a3c" />
    <path d="M0 26L12 32L30 46L34 60L24 74L18 92L10 100L0 102z" fill="#1fae86" />
    <path d="M34 60L24 74L18 92L12 80L20 68z" fill="#0f8068" />
    <path d="M0 18L5 30L0 40zM0 34L6 44L0 54z" fill="#ff7a3c" />
    <path d="M8 36l6 4 -3 6 -6 -4zM17 42l6 4 -3 5 -6 -3z" fill="#5fe0b0" />
    <path d="M0 58L7 62L14 80L16 92L9 99L0 101z" fill="#5fe0b0" />
    <path d="M0 58L4 62L6 80L0 84z" fill="#a5f5cf" />
    <path d="M5 56L30 46L34 54L14 61z" fill="#0a4d47" />
    <path d="M9 63L28 54L25 63L14 67z" fill="#ffe14a" />
    <path d="M18.5 57.5L21 62L18 66L16.5 61.5z" fill="#1a0606" />
    <path d="M6 84q5 -3 6 3q-4 1 -6 -3z" fill="#0a4d47" />
    <path d="M0 95Q9 97 16 90" stroke="#0a4d47" strokeWidth="2" fill="none" />
    <path d="M10 94l5 -2 -1 7z" fill="#fff" />
    </Cara>
  </Lienzo>
)

const Buho = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#0f2f3f" />
    <circle cx="100" cy="26" r="13" fill="#fff3c4" />
    <circle cx="105" cy="22" r="12" fill="#0f2f3f" />
    <circle cx="20" cy="24" r="1.5" fill="#fff" />
    <circle cx="34" cy="12" r="1" fill="#fff" />
    <circle cx="14" cy="52" r="1" fill="#fff" />
    <circle cx="112" cy="60" r="1.3" fill="#fff" />
    <path d="M0 104q30 -10 64 -4t64 -4v32H0z" fill="#5b3a22" />
    <Cara sil="M4 34L20 26L42 4L41 36L46 56L36 76L16 86L0 88z" sombra={0.12}>
    <path d="M0 60L34 62L46 84L50 128H0z" fill="#6b4226" />
    <path d="M34 62L46 84L50 128H36L30 90z" fill="#4a2b19" />
    <path d="M0 84L20 82L26 100L24 128H0z" fill="#f0d3a0" />
    <path transform="translate(6 96) scale(0.75)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#a8672f" />
    <path transform="translate(17 94) scale(0.75)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#a8672f" />
    <path transform="translate(1 107) scale(0.75)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#a8672f" />
    <path transform="translate(12 107) scale(0.75)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#a8672f" />
    <path transform="translate(22 107) scale(0.75)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#a8672f" />
    <path transform="translate(6 119) scale(0.75)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#a8672f" />
    <path transform="translate(17 119) scale(0.75)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#a8672f" />
    <path d="M4 34L20 26L42 4L41 36L46 56L36 76L16 86L0 88z" fill="#8a5530" />
    <path d="M20 26L42 4L41 36L32 34z" fill="#5a331c" />
    <path d="M27 27L38 13L37 33z" fill="#d99a55" />
    <path d="M2 58Q4 36 22 36Q40 38 40 57Q38 76 20 78Q6 78 2 58z" fill="#f0d3a0" />
    <path transform="rotate(20 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <path transform="rotate(54 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <path transform="rotate(88 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <path transform="rotate(122 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <path transform="rotate(156 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <path transform="rotate(190 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <path transform="rotate(224 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <path transform="rotate(258 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <path transform="rotate(292 21 57)" d="M21 38.5v5" stroke="#b97b41" strokeWidth="2" strokeLinecap="round" />
    <circle cx="20" cy="57" r="13" fill="#5a331c" />
    <circle cx="20" cy="57" r="11" fill="#ffb11f" />
    <circle cx="20" cy="57" r="8.5" fill="#ffd75a" />
    <circle cx="19" cy="57" r="6" fill="#0b1020" />
    <circle cx="21.5" cy="54" r="2.2" fill="#fff" />
    <path d="M0 40L6 38L38 26L40 36L24 41L8 52L0 56z" fill="#4a2b19" />
    <path d="M0 28L6 33L4 44L0 48z" fill="#d99a55" />
    <path d="M0 60L7 64L5 74L0 82z" fill="#ffb11f" />
    <path d="M0 60L3 64L2 73L0 76z" fill="#ffe08a" />
    </Cara>
  </Lienzo>
)

const Tigre = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#0c3b3a" />
    <circle cx="64" cy="46" r="40" fill="#f3c65a" />
    <path d="M0 128V60Q20 70 26 96Q34 84 48 86Q40 104 44 128z" fill="#14614f" />
    <path d="M128 128V52Q106 66 102 94Q94 84 82 88Q90 106 84 128z" fill="#14614f" />
    <path d="M0 40Q22 40 34 62Q14 64 0 56zM128 30Q104 34 94 58Q116 58 128 48z" fill="#1f8a63" />
    <path d="M0 48Q18 50 34 62M128 39Q108 44 94 58" stroke="#14614f" strokeWidth="1.5" fill="none" />
    <Cara sil="M0 30L18 32L34 46L36 62L28 76L18 92L8 98L0 99z" sombra={0.16}>
    <path d="M0 128V84L30 84L46 102L52 128z" fill="#c9591a" />
    <path d="M0 98L14 98L22 110L20 128H0z" fill="#fff4e0" />
    <path d="M46 102L30 104L48 112zM52 124L34 118L36 126z" fill="#2a1410" />
    <circle cx="32" cy="33" r="12" fill="#c9591a" />
    <circle cx="32" cy="34" r="7.5" fill="#2a1410" />
    <path d="M29 38Q33 30 37 36L33 41z" fill="#fff4e0" />
    <path d="M0 32L24 32L43 50L50 68L44 72L47 84L36 86L34 97L20 98L0 106z" fill="#d96a1c" />
    <path d="M50 68L44 72L47 84L36 86L34 97L16 96L24 76L36 64z" fill="#fff4e0" />
    <path d="M0 30L18 32L34 46L36 62L28 76L18 92L8 98L0 99z" fill="#f58a2c" />
    <path d="M36 62L28 76L18 92L14 80L22 68z" fill="#ffe3bd" />
    <path d="M0 30L9 31L7 54L0 60z" fill="#ffb35c" />
    <path d="M8 51L27 41L31 49L13 57z" fill="#fff4e0" />
    <path d="M0 60L8 65L18 78L17 89L8 97L0 99z" fill="#fffaf0" />
    <path d="M0 56L6 61L8 75L0 77z" fill="#ffb35c" />
    <path d="M5 57L28 50L31 55L13 62z" fill="#2a1410" />
    <path d="M9 63L26 55.5L23 64L14 67z" fill="#8ff05a" />
    <ellipse cx="17.5" cy="61.8" rx="1.9" ry="2.9" fill="#0b1020" />
    <circle cx="18.5" cy="60.4" r=".8" fill="#fff" />
    <path d="M0 75L9 75L5 82L0 85z" fill="#e8607a" />
    <path d="M0 85V89Q6 93 12 87" stroke="#2a1410" strokeWidth="1.7" fill="none" />
    <path d="M0 30L4 30L2 40L0 42zM7 31L14 32L5 46zM18 32L25 38L12 42zM36 58L36 64L24 65zM33 68L29 74L19 71zM49 65L48 71L37 70zM47 83L42 85L33 78zM0 45L4 48L0 53z" fill="#2a1410" />
    <circle cx="11" cy="82" r=".9" fill="#b0682e" />
    <circle cx="14" cy="85" r=".9" fill="#b0682e" />
    </Cara>
  </Lienzo>
)

const Pantera = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#4a1550" />
    <circle cx="64" cy="44" r="42" fill="#c23a7a" />
    <circle cx="64" cy="44" r="33" fill="#e8628f" />
    <path d="M0 128V60Q20 70 26 96Q34 84 48 86Q40 104 44 128z" fill="#2b0f3d" />
    <path d="M128 128V52Q106 66 102 94Q94 84 82 88Q90 106 84 128z" fill="#2b0f3d" />
    <path d="M0 40Q22 40 34 62Q14 64 0 56zM128 30Q104 34 94 58Q116 58 128 48z" fill="#6b1f66" />
    <path d="M0 48Q18 50 34 62M128 39Q108 44 94 58" stroke="#2b0f3d" strokeWidth="1.5" fill="none" />
    <Cara sil="M0 30L18 32L34 46L36 62L28 76L18 92L8 98L0 99z" sombra={0.22}>
    <path d="M0 128V84L30 82L48 100L54 128z" fill="#15142b" />
    <path d="M0 98L26 94L34 100L28 110L0 118z" fill="#ffc933" />
    <path d="M0 98L26 94L27 97L0 102z" fill="#ffe58a" />
    <path d="M0 104l7 7 -7 9z" fill="#35e0a1" />
    <circle cx="31" cy="32" r="12" fill="#211f40" />
    <circle cx="31" cy="33" r="7" fill="#8a3f78" />
    <path d="M0 32L24 32L42 50L46 68L38 84L24 96L0 104z" fill="#211f40" />
    <path d="M0 30L18 32L34 46L36 62L28 76L18 92L8 98L0 99z" fill="#302e5c" />
    <path d="M36 62L28 76L18 92L14 80L22 68z" fill="#45427c" />
    <path d="M0 30L9 31L7 54L0 60z" fill="#5a56a0" />
    <path d="M18 32L34 46L20 47L9 40z" fill="#3d3a72" />
    <path d="M0 60L8 65L18 78L17 89L8 97L0 99z" fill="#45427c" />
    <path d="M0 56L6 61L8 75L0 77z" fill="#6b67b8" />
    <path d="M4 56L29 46L32 54L13 61z" fill="#100f22" />
    <path d="M8 63L28 54L25 64L14 68z" fill="#7dff6a" />
    <path d="M8 63L28 54L26.5 59L14 64z" fill="#c6ffb0" />
    <path d="M18.5 57.5L21 61.5L18 66L16.5 62z" fill="#0b1020" />
    <path d="M0 75L9 75L5 82L0 85z" fill="#0b0a18" />
    <path d="M0 85V89Q6 93 12 87" stroke="#0b0a18" strokeWidth="1.7" fill="none" />
    <path d="M9 91l4 -2 -1 7z" fill="#fff" />
    <path d="M14 82L40 78M14 85L40 87M13 88L36 95" stroke="#cfcdf5" strokeWidth=".9" />
    </Cara>
  </Lienzo>
)

const Zorro = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#3a0a24" />
    <circle cx="64" cy="56" r="48" fill="#d92b45" />
    <circle cx="64" cy="56" r="40" fill="#f0485a" />
    <path d="M64 128Q10 132 8 92Q6 70 20 60Q18 84 40 92zM64 128Q118 132 120 92Q122 70 108 60Q110 84 88 92z" fill="#dfe6f7" />
    <path d="M20 60Q18 76 28 86L14 90Q8 74 20 60zM108 60Q110 76 100 86L114 90Q120 74 108 60z" fill="#d8324a" />
    <Cara sil="M0 34L14 36L35 51L36 61L21 73L10 91L0 96z" sombra={0.1}>
    <path d="M0 128V88L24 86L36 106L42 128z" fill="#cdd7ee" />
    <path d="M0 96L16 90L22 108L12 104L8 118L0 124z" fill="#ffffff" />
    <path d="M0 38L26 38L38 52L48 66L38 68L42 80L30 80L28 92L16 90L0 104z" fill="#dfe6f7" />
    <path d="M7 40L33 2L41 50z" fill="#f3f6ff" />
    <path d="M17 39L31 14L36 46z" fill="#d8324a" />
    <path d="M17 39L31 14L28 42z" fill="#a81f38" />
    <path d="M0 34L14 36L35 51L36 61L21 73L10 91L0 96z" fill="#ffffff" />
    <path d="M36 61L21 73L10 91L8 78L18 67z" fill="#e3eafa" />
    <path d="M0 34L5 43L0 54zM8 38L14 38L9 47z" fill="#d8324a" />
    <path d="M38 59L21 65L23 68zM36 66L20 69.5L22 72z" fill="#d8324a" />
    <path d="M5 60L32 47L30 59L14 67z" fill="#d8324a" />
    <path d="M9 61L28 52L26 60L15 65z" fill="#ffc933" />
    <ellipse cx="19" cy="58.5" rx="1.9" ry="2.9" fill="#0b1020" />
    <circle cx="20" cy="57.1" r=".8" fill="#fff" />
    <path d="M0 58L5 64L8 80L5 92L0 96z" fill="#f3f6ff" />
    <path d="M0 80L7 80L4 86L0 88z" fill="#1a0a14" />
    <path d="M0 88Q5 92 9 88" stroke="#1a0a14" strokeWidth="1.5" fill="none" />
    </Cara>
    <g transform="translate(17 38) scale(1)">
    <path d="M0 12Q-11 8 -8 -4Q-6 1 -4 0Q-6 -12 4 -18Q2 -8 8 -4Q13 8 0 12z" fill="#3aa8ff" />
    <path d="M0 10Q-6 7 -3 0Q-1 3 0 -6Q7 3 0 10z" fill="#c8f4ff" />
    </g>
    <g transform="translate(111 38) scale(1)">
    <path d="M0 12Q-11 8 -8 -4Q-6 1 -4 0Q-6 -12 4 -18Q2 -8 8 -4Q13 8 0 12z" fill="#3aa8ff" />
    <path d="M0 10Q-6 7 -3 0Q-1 3 0 -6Q7 3 0 10z" fill="#c8f4ff" />
    </g>
    <g transform="translate(30 112) scale(0.8)">
    <path d="M0 12Q-11 8 -8 -4Q-6 1 -4 0Q-6 -12 4 -18Q2 -8 8 -4Q13 8 0 12z" fill="#3aa8ff" />
    <path d="M0 10Q-6 7 -3 0Q-1 3 0 -6Q7 3 0 10z" fill="#c8f4ff" />
    </g>
    <g transform="translate(98 112) scale(0.8)">
    <path d="M0 12Q-11 8 -8 -4Q-6 1 -4 0Q-6 -12 4 -18Q2 -8 8 -4Q13 8 0 12z" fill="#3aa8ff" />
    <path d="M0 10Q-6 7 -3 0Q-1 3 0 -6Q7 3 0 10z" fill="#c8f4ff" />
    </g>
  </Lienzo>
)

const Aguila = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#2b78bd" />
    <circle cx="98" cy="28" r="13" fill="#ffd75a" />
    <path d="M0 90L22 52L34 70L46 58L70 96L92 62L128 100V128H0z" fill="#245a8e" />
    <path d="M22 52l7 11 -6 -2 -4 5 -4 -2zM92 62l8 8 -6 -1 -4 5 -4 -4z" fill="#fff" />
    <Cara sil="M0 16L14 20L30 34L38 52L36 72L26 86L0 92z" sombra={0.13}>
    <path d="M0 128V80L34 82L52 98L60 128z" fill="#4a2c1a" />
    <path transform="translate(8 104) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(22 102) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(36 106) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(1 116) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(15 115) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(29 117) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(43 118) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(8 127) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(22 127) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path transform="translate(36 128) scale(1)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#7a4a28" />
    <path d="M0 14L10 8L13 18L26 18L26 28L38 34L36 44L46 54L39 60L46 72L36 76L38 90L26 88L24 102L12 96L0 110z" fill="#dbe5f2" />
    <path d="M0 16L14 20L30 34L38 52L36 72L26 86L0 92z" fill="#ffffff" />
    <path d="M38 52L36 72L26 86L18 84L16 68z" fill="#e6edf7" />
    <path d="M0 16L8 18L6 40L0 48z" fill="#e6edf7" />
    <path d="M3 50L35 37L37 47L13 58z" fill="#a9b9d1" />
    <path d="M9 58L29 49L27 59L15 63z" fill="#ffb51f" />
    <circle cx="20" cy="56" r="3.3" fill="#0b1020" />
    <circle cx="21.2" cy="54.6" r="1" fill="#fff" />
    <path d="M0 52L9 58L14 72L10 82L5 92L0 102z" fill="#ffb51f" />
    <path d="M0 52L5 57L7 74L3 90L0 98z" fill="#ffe07a" />
    <path d="M14 72L10 82L5 92L0 102L0 92L6 80z" fill="#d9860f" />
    <path d="M8 70l3 -3" stroke="#8a5208" strokeWidth="2" strokeLinecap="round" />
    </Cara>
  </Lienzo>
)

const Fenix = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#2d0b45" />
    <circle cx="64" cy="62" r="50" fill="#4a1466" />
    <circle cx="64" cy="62" r="38" fill="#6b1f86" />
    <circle cx="20" cy="18" r="1.5" fill="#ffd75a" />
    <circle cx="108" cy="16" r="1.5" fill="#ffd75a" />
    <circle cx="12" cy="50" r="1" fill="#ffd75a" />
    <circle cx="118" cy="44" r="1.2" fill="#ffd75a" />
    <Cara sil="M0 34L13 36L27 50L29 66L20 82L12 98L0 106z" sombra={0.16}>
    <path d="M6 124Q30 108 34 76Q42 60 62 26Q61 44 55 54L66 50Q64 66 54 74L66 74Q60 90 48 94L58 98Q48 114 34 116L38 128H0z" fill="#d92b2b" />
    <path d="M6 126Q34 108 38 80Q44 66 55 50Q54 62 47 71L57 70Q52 82 42 88L50 90Q42 106 28 110L30 128H0z" fill="#ff7a1f" />
    <path d="M6 128Q32 110 38 88Q42 80 46 76Q46 84 38 94Q34 108 20 116L20 128z" fill="#ffd23f" />
    <path d="M15 44Q24 24 43 20Q34 32 40 40Q30 40 22 52z" fill="#d92b2b" />
    <path d="M6 38Q8 14 26 4Q21 18 29 24Q19 28 15 42z" fill="#ff7a1f" />
    <path d="M0 -2Q12 12 6 24Q11 28 8 38L0 40z" fill="#ffd23f" />
    <path d="M0 76L26 74L30 96L22 128H0z" fill="#e5402a" />
    <path transform="translate(7 102) scale(0.95)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#ff9d2a" />
    <path transform="translate(19 100) scale(0.95)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#ffd23f" />
    <path transform="translate(1 113) scale(0.95)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#ff9d2a" />
    <path transform="translate(13 112) scale(0.95)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#ffd23f" />
    <path transform="translate(7 124) scale(0.95)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#ff9d2a" />
    <path transform="translate(19 122) scale(0.95)" d="M0 -7Q7 0 0 9Q-7 0 0 -7z" fill="#ffd23f" />
    <path d="M0 34L13 36L27 50L29 66L20 82L12 98L0 106z" fill="#ff8a2a" />
    <path d="M29 66L20 82L12 98L8 84L16 70z" fill="#ffc24a" />
    <path d="M0 34L7 35L6 52L0 60z" fill="#ffd23f" />
    <path d="M4 56L27 46L29 55L13 62z" fill="#a81f2a" />
    <path d="M8 63L26 55L24 64L14 67z" fill="#7af0ff" />
    <ellipse cx="17" cy="61.3" rx="1.9" ry="2.9" fill="#0b1020" />
    <circle cx="18" cy="59.9" r=".8" fill="#fff" />
    <path d="M0 60L7 65L10 74L5 86L0 94z" fill="#ffe58a" />
    <path d="M10 74L5 86L0 94V84L5 76z" fill="#e09a1a" />
    </Cara>
  </Lienzo>
)

const Tiburon = p => (
  <Lienzo {...p}>
    <rect width="128" height="128" fill="#08466e" />
    <path d="M20 0L-10 128H30L44 0zM84 0L98 128H132L104 0z" fill="#0f5f8f" />
    <path d="M0 116l16 -14 10 10 14 -16 12 32H0zM128 112l-14 -12 -10 12 -14 -14 -10 30h48z" fill="#052c48" />
    <circle cx="18" cy="34" r="3.5" fill="none" stroke="#a5e3ff" strokeWidth="1.3" />
    <circle cx="26" cy="22" r="2" fill="none" stroke="#a5e3ff" strokeWidth="1.3" />
    <circle cx="108" cy="46" r="3" fill="none" stroke="#a5e3ff" strokeWidth="1.3" />
    <circle cx="114" cy="30" r="2" fill="none" stroke="#a5e3ff" strokeWidth="1.3" />
    <circle cx="14" cy="58" r="1.6" fill="none" stroke="#a5e3ff" strokeWidth="1.3" />
    <Cara sil="M0 8L10 16L30 42L43 74L48 128H0z" sombra={0.13}>
    <path d="M40 82L64 104L62 120L44 112z" fill="#3b5672" />
    <path d="M0 8L10 16L30 42L43 74L48 128H0z" fill="#6d8fb0" />
    <path d="M0 8L8 14L8 40L0 46z" fill="#94b4d1" />
    <path d="M30 42L43 74L48 128H38L34 76z" fill="#4d6d8c" />
    <path d="M0 56L18 58L32 70L38 92L36 128H0z" fill="#eef5fa" />
    <path d="M0 64Q22 64 30 88Q24 114 0 116z" fill="#c23a55" />
    <path d="M0 69Q18 70 24 89Q19 108 0 110z" fill="#4a0d1f" />
    <path d="M0 98Q12 94 17 101Q10 109 0 110z" fill="#e8607a" />
    <path d="M0 67L4 78L8 68zM8 68L13 79L15 71zM15 71L20 83L22 76zM22 77L23 90L28 84zM0 113L4 102L8 112zM8 112L12 102L15 109zM15 109L18 100L21 104zM21 104L22 95L26 98z" fill="#ffffff" />
    <path d="M10 46L32 38L34 47L17 53z" fill="#33506c" />
    <path d="M14 53L31 46L29 55L19 58z" fill="#ffe14a" />
    <path d="M22.5 49.5L25 53L22.5 57L21 53.5z" fill="#0b1020" />
    <path d="M5 48l4 3" stroke="#33506c" strokeWidth="2" strokeLinecap="round" />
    <path d="M40 92l5 3M41 99l5 2M41 106l5 1" stroke="#33506c" strokeWidth="2" strokeLinecap="round" />
    </Cara>
  </Lienzo>
)

export const MITICO_SVG = {
  '🐺✨': Lobo, '🦁✨': Leon, '🐲✨': Dragon, '🦉✨': Buho, '🐯✨': Tigre, '🐆✨': Pantera, '🦊✨': Zorro, '🦅✨': Aguila, '🔥✨': Fenix, '🦈✨': Tiburon,
}
