// ── Marcos (alrededor del avatar) ──────────────────────────────────────────
// El dibujo está en components/cosmeticos/MarcoDibujo.jsx, por id. El id es lo
// que se guarda en la cuenta y en los rankings: NO cambiarlo ni quitarlo (hay
// gente que lo ha comprado). El 24-dic-2026 los aros de color pasaron a tener
// forma, cada uno con su color de siempre y al mismo precio.
// color: tono principal del marco.

export const FRAMES = [
  { id: 'default', name: { es: 'Violeta', en: 'Violet', ca: 'Violeta' }, emoji: '💜', price: 0, color: '#7c3aed' },
  { id: 'frame_dots', name: { es: 'Lunares', en: 'Polka dots', ca: 'Topos' }, emoji: '⚪', price: 100, color: '#14b8a6' },
  { id: 'frame_candy', name: { es: 'Caramelo', en: 'Candy cane', ca: 'Caramel' }, emoji: '🍬', price: 200, color: '#fb7185' },
  { id: 'frame_flags', name: { es: 'Banderines', en: 'Bunting', ca: 'Banderoles' }, emoji: '🎉', price: 300, color: '#facc15' },
  { id: 'frame_compass', name: { es: 'Brújula', en: 'Compass', ca: 'Brúixola' }, emoji: '🧭', price: 400, color: '#fbbf24' },
  { id: 'frame_stars', name: { es: 'Estrellitas', en: 'Little stars', ca: 'Estrelletes' }, emoji: '✨', price: 500, color: '#3b82f6' },
  { id: 'silver', name: { es: 'Engranaje de plata', en: 'Silver gear', ca: 'Engranatge de plata' }, emoji: '🥈', price: 1000, color: '#94a3b8' },
  { id: 'frame_pencils', name: { es: 'Lápices de colores', en: 'Colouring pencils', ca: 'Llapis de colors' }, emoji: '✏️', price: 3000, color: '#facc15' },
  { id: 'frame_rope', name: { es: 'Cuerda', en: 'Rope', ca: 'Corda' }, emoji: '🎀', price: 3000, color: '#d9a866' },
  { id: 'red', name: { es: 'Dragón rojo', en: 'Red dragon', ca: 'Drac vermell' }, emoji: '❤️', price: 7500, color: '#ef4444' },
  { id: 'blue', name: { es: 'Olas azules', en: 'Blue waves', ca: 'Onades blaves' }, emoji: '💙', price: 7500, color: '#3b82f6' },
  { id: 'green', name: { es: 'Enredadera verde', en: 'Green vine', ca: 'Enfiladissa verda' }, emoji: '💚', price: 7500, color: '#22c55e' },
  { id: 'gold', name: { es: 'Laurel dorado', en: 'Golden laurel', ca: 'Llorer daurat' }, emoji: '💛', price: 7500, color: '#f59e0b' },
  { id: 'pink', name: { es: 'Flores rosas', en: 'Pink flowers', ca: 'Flors roses' }, emoji: '💗', price: 7500, color: '#ec4899' },
  { id: 'cyan', name: { es: 'Hielo cian', en: 'Cyan ice', ca: 'Gel cian' }, emoji: '💠', price: 7500, color: '#06b6d4' },
  { id: 'orange', name: { es: 'Sol naranja', en: 'Orange sun', ca: 'Sol taronja' }, emoji: '🧡', price: 7500, color: '#f97316' },
  { id: 'rainbow', name: { es: 'Arcoíris', en: 'Rainbow', ca: 'Arc de Sant Martí' }, emoji: '🌈', price: 35000, color: '#a855f7' },
  { id: 'fire', name: { es: 'Llamas', en: 'Flames', ca: 'Flames' }, emoji: '🔥', price: 35000, color: '#f97316' },
  { id: 'galaxy', name: { es: 'Órbita', en: 'Orbit', ca: 'Òrbita' }, emoji: '🌌', price: 35000, color: '#a78bfa' },
  { id: 'neon', name: { es: 'Neón', en: 'Neon', ca: 'Neó' }, emoji: '⚡', price: 35000, color: '#22d3ee' },
]

export const FRAME_BY_ID = Object.fromEntries(FRAMES.map(f => [f.id, f]))

// ── Banners (fondo de la fila del ranking y del perfil) ────────────────────
// El paisaje está en components/cosmeticos/BannerDibujo.jsx, por id. Mismas
// reglas que los marcos. border: color del filo izquierdo.

export const BANNERS = [
  { id: 'banner_default', name: { es: 'Sin banner', en: 'No banner', ca: 'Sense banner' }, emoji: '⬜', price: 0, border: null },
  { id: 'banner_windmills', name: { es: 'Molinos', en: 'Windmills', ca: 'Molins' }, emoji: '🌾', price: 100, border: '#cf9f45' },
  { id: 'banner_balloons', name: { es: 'Globos', en: 'Balloons', ca: 'Globus' }, emoji: '🎈', price: 200, border: '#e2504a' },
  { id: 'banner_snow', name: { es: 'Nevada', en: 'Snow day', ca: 'Nevada' }, emoji: '⛄', price: 300, border: '#e4eef9' },
  { id: 'banner_farm', name: { es: 'Granja', en: 'Farm', ca: 'Granja' }, emoji: '🚜', price: 400, border: '#b3372f' },
  { id: 'banner_camp', name: { es: 'Acampada', en: 'Camping', ca: 'Acampada' }, emoji: '⛺', price: 500, border: '#e0793a' },
  { id: 'banner_notebook', name: { es: 'Cuaderno', en: 'Notebook', ca: 'Quadern' }, emoji: '📓', price: 3000, border: '#f59e0b' },
  { id: 'banner_chalk', name: { es: 'Pizarra', en: 'Blackboard', ca: 'Pissarra' }, emoji: '📐', price: 3000, border: '#e8f5ee' },
  { id: 'banner_crimson', name: { es: 'Volcán', en: 'Volcano', ca: 'Volcà' }, emoji: '🔴', price: 7500, border: '#dc2626' },
  { id: 'banner_ocean', name: { es: 'Fondo marino', en: 'Under the sea', ca: 'Fons marí' }, emoji: '🔵', price: 7500, border: '#2563eb' },
  { id: 'banner_forest', name: { es: 'Bosque', en: 'Forest', ca: 'Bosc' }, emoji: '🌲', price: 7500, border: '#16a34a' },
  { id: 'banner_amber', name: { es: 'Desierto', en: 'Desert', ca: 'Desert' }, emoji: '🍯', price: 7500, border: '#d97706' },
  { id: 'banner_dusk', name: { es: 'Castillo', en: 'Castle', ca: 'Castell' }, emoji: '🌆', price: 7500, border: '#7c3aed' },
  { id: 'banner_sunset', name: { es: 'Atardecer', en: 'Sunset', ca: 'Posta de sol' }, emoji: '🌅', price: 7500, border: '#f97316' },
  { id: 'banner_aurora', name: { es: 'Aurora', en: 'Aurora', ca: 'Aurora' }, emoji: '🌌', price: 7500, border: '#06b6d4' },
  { id: 'banner_fire', name: { es: 'Fuego', en: 'Fire', ca: 'Foc' }, emoji: '🔥', price: 35000, border: '#ff4400' },
  { id: 'banner_galaxy', name: { es: 'Galaxia', en: 'Galaxy', ca: 'Galàxia' }, emoji: '🌌', price: 35000, border: '#a78bfa' },
  { id: 'banner_neon', name: { es: 'Ciudad de neón', en: 'Neon city', ca: 'Ciutat de neó' }, emoji: '⚡', price: 35000, border: '#22d3ee' },
  { id: 'banner_rainbow', name: { es: 'Arcoíris', en: 'Rainbow', ca: 'Arc de Sant Martí' }, emoji: '🌈', price: 35000, border: '#ff8800' },
]

export const BANNER_BY_ID = Object.fromEntries(BANNERS.map(b => [b.id, b]))

// ── Avatares ──────────────────────────────────────────────────────────────────
// Se guarda el emoji (equippedAvatar / avatarEmoji en los rankings) y se pinta
// su dibujo de components/avatares/AvatarDibujo.jsx: avatar nuevo = entrada
// aquí + dibujo allí (un test lo exige).
// Visibles en rankings y perfil para usuarios sin foto de Google
export const DEFAULT_AVATAR_EMOJI = '🦉'

export const AVATARS = [
  { id: 'av_default', emoji: '🦉', name: { es: 'Búho',      en: 'Owl',      ca: 'Mussol'   }, price: 0 },
  { id: 'av_chick',   emoji: '🐥', name: { es: 'Pollito',   en: 'Chick',    ca: 'Pollet'   }, price: 100 },
  { id: 'av_pig',     emoji: '🐷', name: { es: 'Cerdito',   en: 'Piglet',   ca: 'Porquet'  }, price: 150 },
  { id: 'av_mouse',   emoji: '🐭', name: { es: 'Ratón',     en: 'Mouse',    ca: 'Ratolí'   }, price: 200 },
  { id: 'av_rabbit',  emoji: '🐰', name: { es: 'Conejo',    en: 'Rabbit',   ca: 'Conill'   }, price: 250 },
  { id: 'av_cow',     emoji: '🐮', name: { es: 'Vaca',      en: 'Cow',      ca: 'Vaca'     }, price: 300 },
  { id: 'av_monkey',  emoji: '🐵', name: { es: 'Mono',      en: 'Monkey',   ca: 'Mico'     }, price: 350 },
  { id: 'av_sheep',   emoji: '🐑', name: { es: 'Oveja',     en: 'Sheep',    ca: 'Ovella'   }, price: 400 },
  { id: 'av_hedgehog', emoji: '🦔', name: { es: 'Erizo',    en: 'Hedgehog', ca: 'Eriçó'    }, price: 500 },
  { id: 'av_cat',     emoji: '🐱', name: { es: 'Gato',      en: 'Cat',      ca: 'Gat'      }, price: 3000 },
  { id: 'av_dog',     emoji: '🐶', name: { es: 'Perro',     en: 'Dog',      ca: 'Gos'      }, price: 3000 },
  { id: 'av_fox',     emoji: '🦊', name: { es: 'Zorro',     en: 'Fox',      ca: 'Guineu'   }, price: 3000 },
  { id: 'av_bear',    emoji: '🐻', name: { es: 'Oso',       en: 'Bear',     ca: 'Ós'       }, price: 3000 },
  { id: 'av_panda',   emoji: '🐼', name: { es: 'Panda',     en: 'Panda',    ca: 'Panda'    }, price: 3000 },
  { id: 'av_lion',    emoji: '🦁', name: { es: 'León',      en: 'Lion',     ca: 'Lleó'     }, price: 3000 },
  { id: 'av_frog',    emoji: '🐸', name: { es: 'Rana',      en: 'Frog',     ca: 'Granota'  }, price: 3000 },
  { id: 'av_turtle',  emoji: '🐢', name: { es: 'Tortuga',   en: 'Turtle',   ca: 'Tortuga'  }, price: 3000 },
  { id: 'av_bee',     emoji: '🐝', name: { es: 'Abeja',     en: 'Bee',      ca: 'Abella'   }, price: 3000 },
  { id: 'av_koala',   emoji: '🐨', name: { es: 'Koala',     en: 'Koala',    ca: 'Coala'    }, price: 3000 },
  { id: 'av_penguin', emoji: '🐧', name: { es: 'Pingüino',  en: 'Penguin',  ca: 'Pingüí'   }, price: 7500 },
  { id: 'av_dragon',  emoji: '🐲', name: { es: 'Dragón',    en: 'Dragon',   ca: 'Drac'     }, price: 7500 },
  { id: 'av_uni',     emoji: '🦄', name: { es: 'Unicornio', en: 'Unicorn',  ca: 'Unicorn'  }, price: 7500 },
  { id: 'av_shark',   emoji: '🦈', name: { es: 'Tiburón',   en: 'Shark',    ca: 'Tauró'    }, price: 7500 },
  { id: 'av_tiger',   emoji: '🐯', name: { es: 'Tigre',     en: 'Tiger',    ca: 'Tigre'    }, price: 7500 },
  { id: 'av_octopus', emoji: '🐙', name: { es: 'Pulpo',     en: 'Octopus',  ca: 'Pop'      }, price: 7500 },
  { id: 'av_parrot',  emoji: '🦜', name: { es: 'Loro',      en: 'Parrot',   ca: 'Lloro'    }, price: 7500 },
  { id: 'av_robot',   emoji: '🤖', name: { es: 'Robot',     en: 'Robot',    ca: 'Robot'    }, price: 35000 },
  { id: 'av_ghost',   emoji: '👻', name: { es: 'Fantasma',  en: 'Ghost',    ca: 'Fantasma' }, price: 35000 },
  { id: 'av_alien',   emoji: '👽', name: { es: 'Alien',     en: 'Alien',    ca: 'Alien'    }, price: 35000 },
  { id: 'av_wizard',  emoji: '🧙', name: { es: 'Mago',      en: 'Wizard',   ca: 'Mag'      }, price: 35000 },
  { id: 'av_wolf',    emoji: '🐺', name: { es: 'Lobo',      en: 'Wolf',     ca: 'Llop'     }, price: 35000 },
  { id: 'av_fire',    emoji: '🔥', name: { es: 'Fuego',     en: 'Fire',     ca: 'Foc'      }, price: 35000 },
  { id: 'av_star',    emoji: '⭐', name: { es: 'Estrella',  en: 'Star',     ca: 'Estrella' }, price: 35000 },
  { id: 'av_diamond', emoji: '💎', name: { es: 'Diamante',  en: 'Diamond',  ca: 'Diamant'  }, price: 35000 },
  { id: 'av_trex',    emoji: '🦖', name: { es: 'T-Rex',     en: 'T-Rex',    ca: 'T-Rex'    }, price: 35000 },
  { id: 'av_astro',   emoji: '🚀', name: { es: 'Astronauta', en: 'Astronaut', ca: 'Astronauta' }, price: 35000 },
  // Tier Mítico: dibujos en components/avatares/Miticos.jsx
  { id: 'av_myth_wolf', emoji: '🐺✨', name: { es: 'Lobo lunar', en: 'Moon wolf', ca: 'Llop lunar' }, price: 50000 },
  { id: 'av_myth_lion', emoji: '🦁✨', name: { es: 'León coronado', en: 'Crowned lion', ca: 'Lleó coronat' }, price: 50000 },
  { id: 'av_myth_dragon', emoji: '🐲✨', name: { es: 'Dragón de fuego', en: 'Fire dragon', ca: 'Drac de foc' }, price: 50000 },
  { id: 'av_myth_owl', emoji: '🦉✨', name: { es: 'Búho sabio', en: 'Wise owl', ca: 'Mussol savi' }, price: 50000 },
  { id: 'av_myth_tiger', emoji: '🐯✨', name: { es: 'Tigre de la selva', en: 'Jungle tiger', ca: 'Tigre de la selva' }, price: 50000 },
  { id: 'av_myth_panther', emoji: '🐆✨', name: { es: 'Pantera negra', en: 'Dark panther', ca: 'Pantera negra' }, price: 50000 },
  { id: 'av_myth_fox', emoji: '🦊✨', name: { es: 'Zorro espíritu', en: 'Spirit fox', ca: 'Guineu esperit' }, price: 50000 },
  { id: 'av_myth_eagle', emoji: '🦅✨', name: { es: 'Águila real', en: 'Great eagle', ca: 'Àguila reial' }, price: 50000 },
  { id: 'av_myth_phoenix', emoji: '🔥✨', name: { es: 'Fénix', en: 'Phoenix', ca: 'Fènix' }, price: 50000 },
  { id: 'av_myth_shark', emoji: '🦈✨', name: { es: 'Tiburón feroz', en: 'Fierce shark', ca: 'Tauró ferotge' }, price: 50000 },
]

export const AVATAR_BY_ID = Object.fromEntries(AVATARS.map(a => [a.id, a]))

// ── Rarezas ───────────────────────────────────────────────────────────────────
// Salen del precio. Las usan la tienda (tramos de la rejilla) y la caja
// sorpresa (lib/caja.js). texto: clase del rótulo; color: el de los efectos.
// «Para empezar» es lo que se puede pagar el primer día: no sale en la caja.
export const RAREZAS = [
  { id: 'inicial',    max: 500,      uno: { es: 'Inicial',    en: 'Starter',   ca: 'Inicial' },   varios: { es: 'Para empezar', en: 'Starter',   ca: 'Per començar' }, texto: 'text-lime-300',   color: '#a3e635' },
  { id: 'basico',     max: 3000,     uno: { es: 'Básico',     en: 'Basic',     ca: 'Bàsic' },     varios: { es: 'Básicos',     en: 'Basic',     ca: 'Bàsics' },      texto: 'text-sky-300',    color: '#38bdf8' },
  { id: 'raro',       max: 7500,     uno: { es: 'Raro',       en: 'Rare',      ca: 'Rar' },       varios: { es: 'Raros',       en: 'Rare',      ca: 'Rars' },        texto: 'text-violet-300', color: '#a78bfa' },
  { id: 'legendario', max: 35000,    uno: { es: 'Legendario', en: 'Legendary', ca: 'Llegendari' }, varios: { es: 'Legendarios', en: 'Legendary', ca: 'Llegendaris' }, texto: 'text-amber-300',  color: '#fbbf24' },
  { id: 'mitico',     max: Infinity, uno: { es: 'Mítico',     en: 'Mythic',    ca: 'Mític' },     varios: { es: 'Míticos',     en: 'Mythic',    ca: 'Mítics' },      texto: 'text-rose-300',   color: '#fb7185' },
]
export const RAREZA_BY_ID = Object.fromEntries(RAREZAS.map(r => [r.id, r]))
export const rarezaDe = item => RAREZAS.find(r => item.price <= r.max)

// Las tres pestañas de la tienda y cómo se guarda cada una en la cuenta
// (users/{uid}/stats/global) y en los rankings.
export const CATEGORIAS = {
  avatares: { items: AVATARS, uno: { es: 'avatar', en: 'avatar', ca: 'avatar' }, tiene: 'ownedAvatars', lleva: 'equippedAvatar', enRanking: 'avatarEmoji', gratis: [],                 valor: it => it.emoji },
  marcos:   { items: FRAMES,  uno: { es: 'marco',  en: 'frame',  ca: 'marc' },   tiene: 'ownedFrames',  lleva: 'equippedFrame',  enRanking: 'frameId',     gratis: ['default'],        valor: it => it.id },
  banners:  { items: BANNERS, uno: { es: 'banner', en: 'banner', ca: 'banner' }, tiene: 'ownedBanners', lleva: 'equippedBanner', enRanking: 'bannerId',    gratis: ['banner_default'], valor: it => it.id },
}
