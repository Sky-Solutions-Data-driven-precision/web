---
title: "Relevamiento topográfico con drones: precisión, RTK/PPK y puntos de control"
excerpt: "¿Qué precisión real se puede lograr con un drone? Cómo influyen los puntos de control, el RTK y el PPK, qué dice la evidencia científica y cómo vincular el trabajo al marco oficial POSGAR 07 del IGN."
category: "Topografía"
author: "Equipo Sky Solutions"
authorBio: "Especialistas en operaciones de drones con certificación ANAC. Más de 5 años de experiencia en relevamientos fotogramétricos, modelado 3D y consultoría normativa para operadores de RPAs en Argentina."
date: "2026-12-28"
readTime: "9 min"
tags: ["Topografía con drone", "Fotogrametría", "RTK", "PPK", "Puntos de control", "POSGAR 07", "IGN"]
image: "/images/blog/relevamiento-topografico-con-drones-rtk-ppk.jpg"
imageCredit: "Foto en Unsplash"
imageAlt: "Drone de mapeo sobrevolando un terreno con marcas de puntos de control"
---

# Relevamiento topográfico con drones: precisión, RTK/PPK y puntos de control

La fotogrametría con drones cambió la forma de relevar terrenos, obras y canteras: en pocas horas se obtienen ortomosaicos, modelos digitales de superficie y nubes de puntos que antes requerían días de trabajo de campo. Pero "volar y procesar" no garantiza precisión. La diferencia entre un mapa lindo y un relevamiento útil para ingeniería está en el **diseño del vuelo, la georreferenciación y el control de calidad**. En esta nota explicamos cada pieza con respaldo técnico.

## Cómo funciona: fotogrametría SfM

La mayoría de los relevamientos con drones usan la técnica **Structure from Motion (SfM)** combinada con estereoscopía multivista (MVS): a partir de cientos o miles de fotos superpuestas, el software reconstruye la geometría tridimensional del terreno. Westoby y colaboradores (2012) la describieron como una herramienta "de bajo costo y efectiva" para las geociencias, y James y Robson (2012) mostraron que permite obtener modelos 3D precisos con cámaras de consumo y pocas mediciones de control.

Colomina y Molina (2014), en una revisión de referencia sobre drones en fotogrametría y teledetección, resumen el cambio: hoy se generan productos con **resolución y precisión del orden del centímetro** incluso con cámaras de bajo costo. Esa precisión, sin embargo, depende de varias decisiones.

## Las variables que definen la precisión

### 1. GSD: el tamaño del píxel en el terreno

El **GSD** (*ground sample distance*) es cuánto terreno representa un píxel. Depende de la altura de vuelo, la distancia focal y el sensor. Sanz-Ablanedo y colaboradores (2018) mostraron que el GSD de un proyecto condiciona la precisión máxima que se puede alcanzar: no se puede pedir precisión milimétrica a un vuelo con píxeles de 5 cm.

### 2. Superposición y geometría del vuelo

Las fotos deben superponerse bien, tanto en el sentido del vuelo como entre pasadas. En terrenos con relieve, estructuras o vegetación, agregar fotos oblicuas o pasadas cruzadas mejora la reconstrucción.

### 3. Puntos de control en terreno (GCP)

Los **puntos de control** son marcas medidas con GNSS de precisión que se ven en las fotos y permiten "atar" el modelo al terreno. En un estudio con más de 1.200 hectáreas, más de 100 puntos de control y más de 2.500 fotos, Sanz-Ablanedo y colaboradores (2018) analizaron 3.465 combinaciones de puntos y demostraron:

- que la precisión **mejora a medida que aumenta la cantidad** de puntos de control;
- que la **distribución uniforme** de los puntos es tan importante como su cantidad;
- que la precisión se **sobreestima** si se calcula solo con los puntos de control, en lugar de usar **puntos de verificación independientes**.

Este último punto es clave para el cliente: pedí siempre que el informe de calidad incluya **puntos de chequeo** que no se usaron en el ajuste.

### 4. RTK y PPK: georreferenciación directa

Los drones con receptor GNSS de doble frecuencia pueden registrar la posición de cada foto con precisión centimétrica:

- **RTK** (*Real Time Kinematic*): recibe correcciones en tiempo real de una base o de una red.
- **PPK** (*Post-Processed Kinematic*): registra los datos crudos y los corrige después del vuelo con los datos de una base.

¿Reemplazan a los puntos de control? Parcialmente. Nota y colaboradores (2022) evaluaron 120 modelos generados con 24 flujos de trabajo distintos y encontraron que un vuelo RTK basta para una alta precisión **planimétrica** (x, y), pero que **siguen siendo necesarios puntos de control** en al menos un relevamiento para reducir el error **altimétrico** (z). Para trabajos donde la cota importa (movimiento de suelos, drenajes, volúmenes), lo recomendable es combinar RTK o PPK con algunos puntos de control y de chequeo.

## El marco de referencia: POSGAR 07

Un relevamiento útil tiene que poder integrarse con otros trabajos. En Argentina, el **Marco de Referencia Geodésico Nacional** es **POSGAR 07**, adoptado por el Instituto Geográfico Nacional (IGN) mediante la Disposición 20/2009, en reemplazo de POSGAR 94. Está materializado por la red de estaciones GNSS permanentes **RAMSAC**, que el IGN describe como la base sobre la que trabajan provincias, municipios, catastros y empresas.

Herramientas del IGN que conviene conocer:

- **RAMSAC:** datos de estaciones permanentes, útiles como base para PPK.
- **PPP-Ar:** servicio gratuito en línea que devuelve coordenadas vinculadas a POSGAR 07 a partir de archivos RINEX de receptores de doble frecuencia en modo estático. Sirve, por ejemplo, para determinar las coordenadas de una base propia.
- **GEOIDE-Ar16:** modelo de geoide para convertir alturas elipsoidales (las que da el GNSS) en alturas sobre el nivel del mar, necesarias para la mayoría de los proyectos de ingeniería.

Pedí que el entregable indique **marco, época, proyección y modelo de alturas**. Sin esos datos, un modelo con precisión centimétrica puede quedar desplazado respecto de los planos del proyecto.

## Qué entregables pedir

- **Ortomosaico** georreferenciado (GeoTIFF), con su GSD.
- **Modelo digital de superficie (MDS)** y, si hay vegetación o estructuras, **modelo digital del terreno (MDT)** filtrado.
- **Curvas de nivel** con la equidistancia acordada.
- **Nube de puntos** clasificada (LAS/LAZ).
- **Informe de calidad**: cantidad y ubicación de puntos de control y de chequeo, errores RMSE en x, y y z.

## Drone, estación total o GNSS: no compiten, se complementan

El drone es imbatible para cubrir superficies grandes con alta densidad de datos. La estación total y el GNSS siguen siendo indispensables para medir puntos de control, replantear y trabajar bajo vegetación densa. Donde la vegetación tapa el suelo, la fotogrametría tiene límites, y ahí puede convenir el LiDAR: lo comparamos en [LiDAR vs. fotogrametría](/blog/lidar-vs-fotogrametria-drones/).

Tené en cuenta además que los trabajos de **mensura con efectos legales** deben ser realizados y firmados por un profesional de la agrimensura habilitado según la normativa de cada provincia. El drone es una herramienta de medición; la responsabilidad profesional sigue siendo del agrimensor o ingeniero.

## Aspectos normativos del vuelo

Muchos relevamientos se hacen en zonas rurales y encuadran en la categoría abierta de la RAAC 101. Pero si el área está en una zona urbana, cerca de un aeródromo o requiere volar fuera del alcance visual, la operación pasa a la categoría específica, con certificado de explotador, piloto con licencia y, en zonas pobladas, seguro obligatorio (RAAC 102, según la Resolución ANAC 904/2026). Lo explicamos en [¿Necesito permiso para volar mi drone?](/blog/permiso-volar-drone-categoria-abierta-especifica/).

En Sky Solutions hacemos [relevamientos topográficos](/servicios/topografia/) con control de calidad y entregables listos para integrarse a tu proyecto.

## Preguntas frecuentes

### ¿Qué precisión tiene un relevamiento con drone?

Depende del GSD, del vuelo y de la georreferenciación. Con buen diseño, puntos de control bien distribuidos y RTK/PPK se alcanzan precisiones del orden del centímetro, como señala la literatura. La única forma de saberlo en cada proyecto es medir puntos de chequeo independientes.

### ¿Con RTK ya no necesito puntos de control?

Para la planimetría, un vuelo RTK puede alcanzar alta precisión. Para la altimetría, la evidencia (Nota et al., 2022) indica que conviene seguir usando algunos puntos de control.

### ¿Cuántos puntos de control hacen falta?

No hay un número único: depende de la superficie, el relieve y la precisión pedida. Lo que sí está demostrado es que más puntos y mejor distribuidos mejoran la precisión, y que hay que reservar puntos de chequeo para validar.

### ¿En qué sistema de coordenadas tiene que estar el trabajo?

En Argentina, el marco oficial es POSGAR 07. La proyección y el modelo de alturas dependen del proyecto; para alturas sobre el nivel del mar, el IGN ofrece el modelo GEOIDE-Ar16.

---

## Fuentes y referencias

**Instituciones**
- Instituto Geográfico Nacional, POSGAR 07 — [ign.gob.ar](https://www.ign.gob.ar/NuestrasActividades/Geodesia/Posgar07)
- Instituto Geográfico Nacional, RAMSAC — [ign.gob.ar](https://www.ign.gob.ar/NuestrasActividades/Geodesia/Ramsac)
- Instituto Geográfico Nacional, PPP-Ar — [ign.gob.ar](https://www.ign.gob.ar/NuestrasActividades/Geodesia/ppp)
- Instituto Geográfico Nacional, GEOIDE-Ar16 — [ign.gob.ar](https://www.ign.gob.ar/NuestrasActividades/Geodesia/Geoide-Ar16)

**Normativa**
- Resolución ANAC 904/2026 (enmienda RAAC 100, 101 y 102) — [Boletín Oficial](https://www.boletinoficial.gob.ar/detalleAviso/primera/350676/20261124)

**Bibliografía**
- Colomina, I., & Molina, P. (2014). Unmanned aerial systems for photogrammetry and remote sensing: A review. *ISPRS Journal of Photogrammetry and Remote Sensing, 92*, 79–97. [https://doi.org/10.1016/j.isprsjprs.2014.02.013](https://doi.org/10.1016/j.isprsjprs.2014.02.013)
- James, M. R., & Robson, S. (2012). Straightforward reconstruction of 3D surfaces and topography with a camera: Accuracy and geoscience application. *Journal of Geophysical Research: Earth Surface, 117*(F3), 2011JF002289. [https://doi.org/10.1029/2011jf002289](https://doi.org/10.1029/2011jf002289)
- Nota, E., Nijland, W., & de Haas, T. (2022). Improving UAV-SfM time-series accuracy by co-alignment and contributions of ground control or RTK positioning. *International Journal of Applied Earth Observation and Geoinformation, 109*, 102772. [https://doi.org/10.1016/j.jag.2022.102772](https://doi.org/10.1016/j.jag.2022.102772)
- Sanz-Ablanedo, E., Chandler, J. H., Rodríguez-Pérez, J. R., & Ordóñez, C. (2018). Accuracy of Unmanned Aerial Vehicle (UAV) and SfM Photogrammetry Survey as a Function of the Number and Location of Ground Control Points Used. *Remote Sensing, 10*(10), 1606. [https://doi.org/10.3390/rs10101606](https://doi.org/10.3390/rs10101606)
- Westoby, M., Brasington, J., Glasser, N., Hambrey, M., & Reynolds, J. (2012). 'Structure-from-Motion' photogrammetry: A low-cost, effective tool for geoscience applications. *Geomorphology, 179*, 300–314. [https://doi.org/10.1016/j.geomorph.2012.08.021](https://doi.org/10.1016/j.geomorph.2012.08.021)
