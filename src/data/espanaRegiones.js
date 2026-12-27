// Las comunidades autónomas del examen del mapa.
//   id       su pieza en data/puzleMapa/comunidades.js (código del INE)
//   tambien  otras formas que valen al escribirla
const T = (es, en = es, ca = es) => ({ es, en, ca })
const C = (id, nombre, capital, mas) => ({ id, nombre, capital, tambien: [], ...mas })

export const COMUNIDADES = [
  C('01', T('Andalucía', 'Andalusia', 'Andalusia'), T('Sevilla', 'Seville')),
  C('02', T('Aragón', 'Aragon', 'Aragó'), T('Zaragoza', 'Zaragoza', 'Saragossa')),
  C('03', T('Asturias', 'Asturias', 'Astúries'), T('Oviedo')),
  C('04', T('Illes Balears', 'Balearic Islands'), T('Palma'), { tambien: ['Islas Baleares', 'Baleares', 'Balears'] }),
  C('05', T('Canarias', 'Canary Islands', 'Canàries'),
    T('Las Palmas de Gran Canaria y Santa Cruz de Tenerife', 'Las Palmas de Gran Canaria and Santa Cruz de Tenerife', 'Las Palmas de Gran Canaria i Santa Cruz de Tenerife'),
    { dosCapitales: true, tambien: ['Islas Canarias', 'Illes Canàries'] }),
  C('06', T('Cantabria', 'Cantabria', 'Cantàbria'), T('Santander')),
  C('07', T('Castilla y León', 'Castile and León', 'Castella i Lleó'), T('Valladolid')),
  C('08', T('Castilla-La Mancha', 'Castilla-La Mancha', 'Castella-la Manxa'), T('Toledo')),
  C('09', T('Cataluña', 'Catalonia', 'Catalunya'), T('Barcelona')),
  C('10', T('Comunidad Valenciana', 'Valencian Community', 'Comunitat Valenciana'), T('Valencia', 'Valencia', 'València'), { tambien: ['Valencia', 'País Valenciano', 'País Valencià'] }),
  C('11', T('Extremadura'), T('Mérida', 'Mérida', 'Mèrida')),
  C('12', T('Galicia', 'Galicia', 'Galícia'), T('Santiago de Compostela', 'Santiago de Compostela', 'Santiago de Compostel·la')),
  C('13', T('Madrid'), T('Madrid'), { tambien: ['Comunidad de Madrid', 'Community of Madrid', 'Comunitat de Madrid'] }),
  C('14', T('Murcia', 'Murcia', 'Múrcia'), T('Murcia', 'Murcia', 'Múrcia'), { tambien: ['Región de Murcia', 'Region of Murcia', 'Regió de Múrcia'] }),
  C('15', T('Navarra', 'Navarre'), T('Pamplona')),
  C('16', T('País Vasco', 'Basque Country', 'País Basc'), T('Vitoria-Gasteiz', 'Vitoria-Gasteiz', 'Vitòria-Gasteiz'), { tambien: ['Euskadi'] }),
  C('17', T('La Rioja'), T('Logroño', 'Logroño', 'Logronyo')),
]
