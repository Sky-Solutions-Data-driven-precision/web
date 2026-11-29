---
title: "Cálculo de volúmenes de acopios y canteras con drones"
excerpt: "Cómo se mide el volumen de una pila de áridos, granos, mineral o suelo con fotogrametría de drone, qué precisión se puede esperar según la evidencia y qué controlar para que el número sirva para auditorías e inventarios."
category: "Topografía"
author: "Equipo Sky Solutions"
authorBio: "Especialistas en operaciones de drones con certificación ANAC. Más de 5 años de experiencia en relevamientos fotogramétricos, modelado 3D y consultoría normativa para operadores de RPAs en Argentina."
date: "2027-01-25"
readTime: "7 min"
tags: ["Cálculo de volumen", "Acopios", "Canteras", "Fotogrametría", "Inventarios", "Minería", "Topografía con drone"]
image: "/images/blog/calculo-volumenes-acopios-con-drones.jpg"
imageCredit: "Foto en Unsplash"
imageAlt: "Vista aérea de pilas de áridos en una cantera"
---

# Cálculo de volúmenes de acopios y canteras con drones

¿Cuántos metros cúbicos de piedra quedan en la cantera? ¿Cuánto suelo se movió esta semana en la obra? ¿Cuánto mineral hay en el patio de acopio? Medir volúmenes es una tarea cotidiana en minería, construcción, agroindustria y logística, y el drone se volvió la herramienta más eficiente para hacerlo. Pero un volumen es tan bueno como el modelo del que sale. Acá explicamos el método y los controles que hacen falta.

## El método en cuatro pasos

1. **Vuelo fotogramétrico** sobre el acopio y su entorno, con superposición alta y, en pilas altas o con taludes empinados, fotos oblicuas.
2. **Georreferenciación** con puntos de control en terreno, RTK o PPK.
3. **Modelo digital de superficie (MDS)** generado por fotogrametría SfM.
4. **Cálculo de volumen** entre el MDS y una **superficie base**: el terreno antes del acopio, un plano ajustado al pie de la pila o un relevamiento anterior.

La elección de la **superficie base** es la decisión más crítica y la que más diferencias genera entre mediciones. Si dos proveedores usan bases distintas, van a dar volúmenes distintos para la misma pila, aunque los dos modelos sean precisos.

## ¿Qué tan preciso es?

Raeva y colaboradores (2016) compararon en una cantera a cielo abierto la medición de un acopio con GNSS terrestre y con fotogrametría de drone. El trabajo recuerda que la normativa minera de muchos países exige que los cálculos volumétricos tengan una precisión de **±3 % del total**, y contrasta una medición GNSS muy precisa pero que consume mucho tiempo con la fotogrametría con drone, que presenta como un método rápido y preciso para relevar canteras.

La gran ventaja del drone es la **densidad de datos**: en lugar de algunos cientos de puntos medidos a mano en la cresta y el pie de la pila, el modelo tiene millones de puntos que describen toda la superficie, incluyendo irregularidades que un relevamiento puntual no capta.

Como en cualquier relevamiento fotogramétrico, la precisión depende de la cantidad y la distribución de los puntos de control y de la resolución del vuelo (Sanz-Ablanedo et al., 2018). Lo explicamos en detalle en [relevamiento topográfico con drones](/blog/relevamiento-topografico-con-drones-rtk-ppk/).

## Qué controlar para que el número sea confiable

- **Superficie base documentada:** cómo se definió y con qué datos.
- **Puntos de chequeo independientes** para validar el modelo.
- **Mismo método en cada medición:** para inventarios periódicos, repetir altura, superposición, base y software.
- **Condiciones del material:** pilas cubiertas con lonas, con agua acumulada o con sombras fuertes pueden generar errores en la reconstrucción.
- **Densidad aparente:** para pasar de metros cúbicos a toneladas hace falta una densidad medida del material, no supuesta. La mayor parte del error en toneladas suele venir de ahí.

## Aplicaciones

- **Canteras y áridos:** inventarios mensuales, control de despacho y conciliación con la producción.
- **Minería:** control de pilas de mineral, estériles y lixiviación. Ren y colaboradores (2019) revisan el uso creciente de drones en el monitoreo de áreas mineras; lo contamos en [drones en minería](/blog/drones-en-mineria-litio/).
- **Construcción:** cómputo de movimiento de suelos para certificaciones de obra. Ver [seguimiento de obra con drones](/blog/seguimiento-de-obra-con-drones/).
- **Agroindustria y puertos:** acopios a granel (con las precauciones de acceso a cada predio).
- **Municipios:** control de basurales y rellenos sanitarios.

## Frecuencia y costos

La ventaja económica del drone crece con la frecuencia: un relevamiento mensual de varios acopios se hace en una sola salida, sin que el personal tenga que subir a las pilas. Eso también reduce un riesgo laboral concreto: caminar sobre material suelto o cerca de taludes inestables.

## Aspectos normativos

Las canteras y los predios industriales suelen estar en zonas rurales, donde muchas operaciones encuadran en la categoría abierta. Pero si el predio es una **planta de combustibles, química o una instalación de las mencionadas en la sección 100.17(h) de la RAAC 100**, se necesita autorización previa del propietario o explotador. Y si está cerca de un aeródromo o en zona urbana, la operación pasa a la categoría específica. Ver [dónde se puede volar un drone](/blog/donde-se-puede-volar-drone-argentina/).

Hacemos [relevamientos y cálculo de volúmenes](/servicios/topografia/) con informes de calidad que podés presentar en auditorías.

## Preguntas frecuentes

### ¿El drone reemplaza al topógrafo en el cálculo de volúmenes?

No: cambia la herramienta. Los puntos de control, la definición de la base y la validación siguen requiriendo criterio profesional.

### ¿Se puede medir una pila cubierta con lona?

Se mide la superficie de la lona, lo que puede sobreestimar el volumen si hay pliegues o aire debajo. Conviene descubrir o, al menos, documentar la condición.

### ¿Cada cuánto conviene medir?

Depende del ritmo de movimiento del material y del uso del dato: para conciliación contable, lo habitual es mensual o al cierre de cada período.

---

## Fuentes y referencias

**Normativa**
- Resolución ANAC 904/2026 (enmienda RAAC 100, sección 100.17) — [Boletín Oficial](https://www.boletinoficial.gob.ar/detalleAviso/primera/350676/20261124)

**Bibliografía**
- Raeva, P. L., Filipova, S. L., & Filipov, D. G. (2016). Volume computation of a stockpile – A study case comparing GPS and UAV measurements in an open pit quarry. *The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, XLI-B1*, 999–1004. [https://doi.org/10.5194/isprs-archives-XLI-B1-999-2016](https://doi.org/10.5194/isprs-archives-XLI-B1-999-2016)
- Sanz-Ablanedo, E., Chandler, J. H., Rodríguez-Pérez, J. R., & Ordóñez, C. (2018). Accuracy of Unmanned Aerial Vehicle (UAV) and SfM Photogrammetry Survey as a Function of the Number and Location of Ground Control Points Used. *Remote Sensing, 10*(10), 1606. [https://doi.org/10.3390/rs10101606](https://doi.org/10.3390/rs10101606)
- Ren, H., Zhao, Y., Xiao, W., & Hu, Z. (2019). A review of UAV monitoring in mining areas: current status and future perspectives. *International Journal of Coal Science & Technology, 6*(3), 320–333. [https://doi.org/10.1007/s40789-019-00264-5](https://doi.org/10.1007/s40789-019-00264-5)
- Westoby, M., Brasington, J., Glasser, N., Hambrey, M., & Reynolds, J. (2012). 'Structure-from-Motion' photogrammetry: A low-cost, effective tool for geoscience applications. *Geomorphology, 179*, 300–314. [https://doi.org/10.1016/j.geomorph.2012.08.021](https://doi.org/10.1016/j.geomorph.2012.08.021)
