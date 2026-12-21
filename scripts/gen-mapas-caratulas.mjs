// Siluetas reales (Natural Earth, dominio público) para las carátulas de
// geografía → src/components/arte/mapas.js. A mano, no va en el build:
//   node scripts/gen-mapas-caratulas.mjs
import fs from 'node:fs'
import { feature, merge } from 'topojson-client'
import { geoNaturalEarth1, geoConicConformal, geoPath } from 'd3-geo'

const topo = r => JSON.parse(fs.readFileSync(`node_modules/world-atlas/countries-${r}.json`, 'utf8'))
const M = topo('110m')
const paises = M.objects.countries.geometries

// Quita los puntos que caen a menos de `min` del anterior y los trozos enanos
function limpia(d, min) {
  return (d ?? '').split('M').filter(Boolean).map(t => {
    const pts = t.replace('Z', '').split('L').map(p => p.split(',').map(Number))
    const out = [pts[0]]
    for (const p of pts) { const u = out.at(-1); if (Math.hypot(p[0] - u[0], p[1] - u[1]) >= min) out.push(p) }
    return out.length < 4 ? '' : 'M' + out.map(p => p.map(n => +n.toFixed(1)).join(' ')).join(' ') + 'Z'
  }).join('')
}
const une = (lista) => merge(M, lista)

const AFRICA = ['Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cameroon', 'Central African Rep.', 'Chad', 'Congo', "Côte d'Ivoire", 'Dem. Rep. Congo', 'Djibouti', 'Egypt', 'Eq. Guinea', 'Eritrea', 'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea', 'Guinea-Bissau', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Malawi', 'Mali', 'Mauritania', 'Morocco', 'Mozambique', 'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'S. Sudan', 'Senegal', 'Sierra Leone', 'Somalia', 'Somaliland', 'South Africa', 'Sudan', 'Tanzania', 'Togo', 'Tunisia', 'Uganda', 'W. Sahara', 'Zambia', 'Zimbabwe', 'eSwatini']
const UE = ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden']
const de = n => paises.filter(g => n.includes(g.properties.name))
for (const n of [...AFRICA, ...UE]) if (!de([n]).length) console.warn('sin silueta a esta escala:', n)

const mundo = geoPath(geoNaturalEarth1().fitExtent([[6, 8], [234, 140]], { type: 'Sphere' }))
const sinAnt = paises.filter(g => g.properties.name !== 'Antarctica')
const eur = geoPath(geoConicConformal().parallels([40, 60]).rotate([-12, 0]).scale(205).translate([116, 280]).clipExtent([[-4, -4], [244, 139]]))
// Por país, sin las tierras de ultramar (polígonos que caen fuera del recorte)
const salida = {
  MUNDO: limpia(mundo(une(sinAnt)), 2.2),
  AFRICA: limpia(mundo(une(de(AFRICA))), 2),
  EUROPA: limpia(eur(une(sinAnt)), 2),
  UE: de(UE).map(g => limpia(eur(feature(M, g)), 1.9)).filter(Boolean),
}
fs.writeFileSync('src/components/arte/mapas.js', `// Generado por scripts/gen-mapas-caratulas.mjs (Natural Earth, dominio público)\n${Object.entries(salida).map(([k, v]) => `export const ${k} = ${JSON.stringify(v).replaceAll('"', "'")}`).join('\n')}\n`)
for (const [k, v] of Object.entries(salida)) console.log(k, JSON.stringify(v).length)
