---
title: "Detección de malezas con drones e inteligencia artificial: hacia la aplicación selectiva"
excerpt: "Mapear los manchones de malezas para aplicar solo donde hace falta. Qué precisión logra la inteligencia artificial, cuánto se puede ahorrar según un análisis económico del INTA y cómo se pasa del mapa a la prescripción."
category: "Agricultura de Precisión"
author: "Equipo Sky Solutions"
authorBio: "Especialistas en operaciones de drones con certificación ANAC. Más de 5 años de experiencia en servicios comerciales, agricultura de precisión y consultoría normativa para operadores de RPAs en Argentina."
date: "2027-04-19"
readTime: "8 min"
tags: ["Detección de malezas", "Inteligencia artificial", "Aplicación selectiva", "Mapas de prescripción", "Herbicidas", "Barbecho", "INTA"]
image: "/images/blog/deteccion-de-malezas-con-drones-ia.jpg"
imageCredit: "Foto en Unsplash"
imageAlt: "Vista aérea de un lote en barbecho con manchones de malezas"
---

# Detección de malezas con drones e inteligencia artificial: hacia la aplicación selectiva

Las malezas resistentes son uno de los grandes problemas de la agricultura argentina, y el herbicida es uno de los costos más pesados de la campaña. Sin embargo, en muchos lotes las malezas no están distribuidas en forma pareja, sino en **manchones**. Aplicar en cobertura total implica pulverizar producto donde no hace falta. La combinación de drones, inteligencia artificial y aplicación sitio-específica apunta justamente a eso: **aplicar solo donde hay malezas**.

## El punto de partida: la distribución en manchones

El Instituto de Ingeniería Rural del INTA lo planteó con claridad en un análisis económico de 2024 firmado por Luciana Moltoni, Andrés Moltoni y Gerardo Masiá: la presencia de malezas en un lote puede ir desde el 80 % hasta un porcentaje casi ínfimo de la superficie, y la aplicación en cobertura total provoca un uso poco eficiente del fitosanitario. Delimitar los manchones durante el barbecho para aplicar en forma selectiva implica un **doble impacto, económico y ambiental**.

## ¿Cuánto se ahorra? El análisis del INTA

El mismo trabajo comparó dos situaciones en barbecho: usar un servicio de imágenes tomadas con drone para hacer una aplicación selectiva, o aplicar en todo el lote. Con los precios de 2024 de su primer escenario:

- Con un **30 % de enmalezamiento**, el costo por hectárea usando las imágenes de drone fue de **US$ 11,6**, con un **ahorro de US$ 13,6/ha** frente a la aplicación total.
- Con un **70 %**, el ahorro bajó a **US$ 3,6/ha**.
- El **punto de indiferencia** se ubicó en un **84 %** de enmalezamiento: por debajo de ese valor, la tecnología convenía.
- Con un **glifosato premium**, más caro, la conveniencia fue aún mayor, porque cada litro ahorrado vale más.

La conclusión práctica es intuitiva: **cuanto menos enmalezado está el lote y más caro es el producto, más conviene la aplicación selectiva**.

## Cómo detecta las malezas la inteligencia artificial

La detección se basa en imágenes RGB o multiespectrales de alta resolución procesadas con algoritmos de visión por computadora. López-Granados (2011) revisó los sistemas de detección remota y terrestre para el manejo sitio-específico de malezas y señaló que las imágenes aéreas multiespectrales pueden generar mapas precisos, sobre todo en **estados fenológicos avanzados** de las malezas, y que el gran desafío era lograr un clasificador potente y flexible que distinga suelo, malezas y cultivo en distintas situaciones.

El aprendizaje profundo avanzó mucho sobre ese desafío. Huang y colaboradores (2018) aplicaron una **red totalmente convolucional (FCN)** sobre imágenes RGB de drone en un arrozal para generar mapas de cobertura de malezas, y su método superó a otros enfoques basados en redes convolucionales tanto en precisión como en eficiencia.

### Barbecho vs. cultivo en pie

- **En barbecho**, el problema es más simple: todo lo verde es maleza. Por eso es el escenario donde la tecnología está más madura, tanto con drones como con sensores terrestres. El INTA desarrolló, por ejemplo, un **detector de malezas** con sensor óptico activo para la aplicación precisa de herbicidas en barbecho, que detecta plantas verdes pero no distingue entre maleza y cultivo.
- **En cultivo en pie**, hay que separar la maleza del cultivo, lo que requiere más resolución, más entrenamiento de los modelos y, muchas veces, imágenes en momentos tempranos.

## Del mapa a la máquina: la prescripción

1. **Vuelo** con resolución suficiente para el tamaño de las malezas objetivo.
2. **Procesamiento:** ortomosaico e índices espectrales o clasificación con IA.
3. **Mapa de malezas** georreferenciado.
4. **Prescripción:** zonas a aplicar con un margen de seguridad alrededor de cada manchón.
5. **Aplicación** con pulverizadora con corte por sección o por pico, o con drone pulverizador. Ver [pulverización con drones](/blog/pulverizacion-con-drones-costos-por-hectarea/).

El INTA publicó guías para elaborar **mapas de prescripción con drones** a partir de índices espectrales, que definen zonas con tratamiento diferenciado. La base de esos índices la explicamos en [mapas NDVI con drones](/blog/mapas-ndvi-con-drones/).

## Factores que definen el resultado

- **Tamaño de la maleza** y resolución del vuelo: las malezas chicas requieren píxeles chicos.
- **Momento del vuelo:** muy cerca de la aplicación, para que el mapa siga siendo válido.
- **Margen de seguridad** alrededor de los manchones.
- **Precisión del posicionamiento** de la máquina que aplica.
- **Validación a campo** en las primeras campañas.

## Aspectos normativos

Los vuelos de relevamiento en lotes rurales suelen encuadrar en la **categoría abierta** de la RAAC 101. Si la aplicación posterior se hace con drone, rigen las reglas de la RAAC 137 (Resolución ANAC 313/2026) y las normas provinciales de fitosanitarios; en Córdoba, por ejemplo, el registro y la figura del Operario de Fitosanitarios con RPA. Lo explicamos en [esta nota](/blog/cordoba-regula-drones-agropecuarios-2026/).

Ofrecemos mapeo de malezas y prescripciones desde nuestro servicio de [agricultura de precisión](/servicios/agricultura/).

## Preguntas frecuentes

### ¿Siempre conviene la aplicación selectiva?

No. Según el análisis del INTA, en su primer escenario dejaba de convenir con más del 84 % del lote enmalezado. Con lotes muy sucios, la aplicación total puede ser más simple y económica.

### ¿La IA distingue especies de malezas?

Con imágenes de muy alta resolución y modelos bien entrenados, es posible en muchos casos. Pero la mayor parte de las aplicaciones prácticas hoy distinguen "maleza / no maleza", especialmente en barbecho.

### ¿Qué resolución hace falta?

Depende del tamaño de las malezas que se quiere detectar. Para malezas chicas se necesitan pocos centímetros por píxel, lo que implica vuelos más bajos y más tiempo por hectárea.

---

## Fuentes y referencias

**Instituciones**
- Moltoni, L., Moltoni, A., & Masiá, G. (2024). Análisis económico del uso de drones para la generación de mapas de prescripción de malezas. *Economía y Desarrollo Agroindustrial, 5*(3). INTA, Instituto de Ingeniería Rural — [argentina.gob.ar](https://argentina.gob.ar/sites/default/files/2024/07/boletin_vol_5_nro_3_1.pdf)
- INTA, Mapas de prescripciones con drones — [argentina.gob.ar](https://argentina.gob.ar/sites/default/files/2024/11/mapas_de_prescripciones_con_drones.pdf)
- INTA, Detector de malezas para la aplicación precisa de herbicidas — [argentina.gob.ar](https://www.argentina.gob.ar/inta/detector-de-malezas-para-la-aplicacion-precisa-de-herbicidas)

**Normativa**
- Resolución ANAC 313/2026 (RAAC Parte 137) — [Boletín Oficial](https://www.boletinoficial.gob.ar/detalleAviso/primera/342276/20260522)

**Bibliografía**
- Huang, H., Deng, J., Lan, Y., Yang, A., Deng, X., & Zhang, L. (2018). A fully convolutional network for weed mapping of unmanned aerial vehicle (UAV) imagery. *PLOS ONE, 13*(4), e0196302. [https://doi.org/10.1371/journal.pone.0196302](https://doi.org/10.1371/journal.pone.0196302)
- López‐Granados, F. (2011). Weed detection for site‐specific weed management: mapping and real‐time approaches. *Weed Research, 51*(1), 1–11. [https://doi.org/10.1111/j.1365-3180.2010.00829.x](https://doi.org/10.1111/j.1365-3180.2010.00829.x)
