# Imágenes de microscopio — procedencia y licencias

Fotos reales para el juego "Bajo el Microscopio". **Todas son de dominio
público o CC0**: se eligieron así a propósito para no arrastrar obligaciones
de atribución ni de compartir-igual. Aun así se acredita al autor en el juego,
porque es lo honesto aunque la licencia no lo exija.

Descargadas de Wikimedia Commons a 960 px (no los originales, de 1–4 MB).

| Fichero | Qué es | Licencia | Autor | Ficha en Commons |
|---|---|---|---|---|
| `piojo.jpg` | Piojo humano (*Pediculus humanus*), ejemplar entero | Dominio público | Janice Harney Carr, CDC | [Body lice.jpg](https://commons.wikimedia.org/wiki/File:Body_lice.jpg) |
| `pulga.jpg` | Pulga, microscopio electrónico de barrido en falso color | Dominio público | Janice Haney Carr, CDC | [Flea Scanning Electron Micrograph False Color.jpg](https://commons.wikimedia.org/wiki/File:Flea_Scanning_Electron_Micrograph_False_Color.jpg) |
| `hoja.jpg` | Epidermis de hoja de ortiga: estomas y tricomas (MEB) | Dominio público | Louisa Howard, Dartmouth Electron Microscope Facility | [Leaf epidermis.jpg](https://commons.wikimedia.org/wiki/File:Leaf_epidermis.jpg) |
| `sangre.jpg` | Frotis de sangre: glóbulos rojos y parásitos de malaria | Dominio público | MichaelZahniser | [Plasmodium falciparum (malaria) parasite in blood.jpg](https://commons.wikimedia.org/wiki/File:Plasmodium_falciparum_(malaria)_parasite_in_blood.jpg) |
| `mejilla.jpg` | Célula epitelial de mejilla humana: núcleo y citoplasma | CC0 | Kyreb | [Human cheek cells from science class.jpg](https://commons.wikimedia.org/wiki/File:Human_cheek_cells_from_science_class.jpg) |
| `cebolla.jpg` | Epidermis de cebolla: núcleo y pared celular | CC0 | Berkshire Community College | [Nucleus of living onion epidermis cell](https://commons.wikimedia.org/wiki/File:Nucleus_of_living_onion_epidermis_cell_(33605022824).jpg) |
| `sal.jpg` | Cristales cúbicos de sal vistos por el ocular | CC0 | McSquare1337 | [Salt Cubes.jpg](https://commons.wikimedia.org/wiki/File:Salt_Cubes.jpg) |
| `polen.jpg` | Granos de polen de varias plantas (MEB) | Dominio público | Dartmouth Electron Microscope Facility | [Misc pollen.jpg](https://commons.wikimedia.org/wiki/File:Misc_pollen.jpg) |
| `diatomeas.jpg` | Diatomeas del hielo marino, luz transmitida | Dominio público | Gordon T. Taylor, Stony Brook University | [Diatoms through the microscope.jpg](https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg) |
| `ojo-mosca.jpg` | Ojo compuesto de un dípero: facetas y pelos (MEB) | Dominio público | — (Wikimedia Commons) | [Drosophilidae compound eye edit1.jpg](https://commons.wikimedia.org/wiki/File:Drosophilidae_compound_eye_edit1.jpg) |
| `cabello.jpg` | Cabello humano: escamas de la cutícula (MEB) | CC0 | Arlo James Barnes | [Hair micrograph 1.jpg](https://commons.wikimedia.org/wiki/File:Hair_micrograph_1.jpg) |
| `nieve.jpg` | Copo de nieve nº 890, fotografiado hacia 1902 | Dominio público | Wilson Bentley | [Bentley Snowflake 890.jpg](https://commons.wikimedia.org/wiki/File:Bentley_Snowflake_890.jpg) |

## Al añadir una imagen nueva

1. **Licencia**: dominio público o CC0. Si es CC BY hay que acreditar de forma
   visible; **evitar CC BY-SA** si se piensa modificar la imagen, porque
   obliga a publicar el derivado con la misma licencia.
2. **No modificar el fichero**. Las marcas de color van como capa SVG encima,
   y el recorte y el ajuste de luz, con CSS (`FotoPreparacion.jsx`), en
   tiempo de ejecución: así la foto original se queda intacta y no se crea
   una obra derivada.
3. **Mirarla antes de usarla.** De las primeras cinco hubo que descartar una
   (un piojo desenfocado en el que no se distinguía nada): que el pie de foto
   diga lo correcto no garantiza que la imagen sirva para enseñar.
4. Wikimedia solo sirve ciertos anchos de miniatura. 960 px funciona; 800 px
   devuelve un HTML de error, no la imagen — comprobar que el fichero empieza
   por los bytes `ff d8 ff` (JPEG) y no por `<!D`.

## Descartadas (y por qué)

Se miraron y no entraron, que es el paso 3 de la lista de arriba:

- **Paramecio** (*Paramecium bursaria*): el organismo se distingue, pero está
  entre restos y a esa calidad un alumno no puede separarlo de un grumo. Una
  preparación tiene que dejar identificar lo que se señala.
- **Copo de nieve del MET**: la foto es del objeto de museo, con su montura y
  su carta de color al lado. Se buscó la placa de Bentley suelta.
- **Segundo ojo de mosca** (Musca, CC0): menos contraste que el elegido y con
  la fecha y la escala del microscopio quemadas encima. Redundante.
- **Arena de Bali**: preciosa, pero lo que se ve son fragmentos de coral y
  concha sin nombre claro; no hay forma de preguntar por una zona concreta.
