---
title: "Inspección de líneas eléctricas y torres con drones"
excerpt: "Aisladores, conductores, herrajes, puntos calientes y vegetación en la franja de servidumbre. Cómo se inspecciona una línea con drone, qué aporta la automatización según la literatura y qué autorizaciones exige la RAAC 100 para volar sobre alta tensión."
category: "Inspecciones"
author: "Equipo Sky Solutions"
authorBio: "Especialistas en operaciones de drones con certificación ANAC. Más de 5 años de experiencia en inspecciones industriales, energía y consultoría normativa para operadores de RPAs en Argentina."
date: "2027-03-29"
readTime: "7 min"
tags: ["Líneas eléctricas", "Alta tensión", "Inspección de torres", "Termografía", "Mantenimiento", "Distribución eléctrica"]
image: "/images/blog/inspeccion-lineas-electricas-con-drones.jpg"
imageCredit: "Foto en Unsplash"
imageAlt: "Torres y líneas de alta tensión atravesando un paisaje rural"
---

# Inspección de líneas eléctricas y torres con drones

Las redes de transmisión y distribución eléctrica recorren miles de kilómetros, muchas veces por zonas de acceso difícil. Su mantenimiento depende de inspecciones periódicas que tradicionalmente se hacen a pie, en vehículo, con helicóptero o trepando estructuras. El drone permite acercarse a cada torre y cada aislador con una cámara de alta resolución o térmica, sin cortar el servicio y sin exponer al personal al trabajo en altura.

## Qué se inspecciona

- **Aisladores:** roturas, contaminación, flameos.
- **Conductores y cables de guardia:** hilos cortados, corrosión, empalmes.
- **Herrajes y morsetería:** piezas flojas, faltantes o corroídas.
- **Estructuras:** corrosión, deformaciones, fundaciones, faltante de piezas.
- **Puntos calientes** en conexiones y empalmes, con termografía. Ver [inspección termográfica](/blog/inspeccion-termografica-con-drones/).
- **Vegetación** en la franja de servidumbre: árboles que se acercan a los conductores son una de las principales causas de fallas e incendios.

## Qué dice la investigación

Matikainen y colaboradores (2016) revisaron los métodos de teledetección para relevar corredores de líneas eléctricas: radar, imágenes satelitales y aéreas, termografía, láser aerotransportado, mapeo móvil terrestre y drones. Señalan que la mayoría de los estudios se concentró en mapear y analizar los componentes de la red, en particular la **extracción automática de conductores**, con precisiones **superiores al 90 %** a partir de datos láser o imágenes aéreas, aunque advierten que muchos trabajos usaron conjuntos de datos pequeños.

Nguyen, Jenssen y Roverso (2018) revisaron el estado de la **inspección autónoma basada en visión** y el papel potencial del aprendizaje profundo para automatizar la detección de componentes y fallas. La tendencia es clara: el drone captura y la inteligencia artificial preclasifica, con validación de un especialista.

## Cámara, térmica o LiDAR

- **Cámara de alta resolución con zoom:** para inspección de detalle de aisladores y herrajes.
- **Termografía:** para puntos calientes en conexiones, con la línea en carga.
- **LiDAR:** para medir distancias entre conductores y vegetación, flechas y gálibos a lo largo del corredor. Lo comparamos en [LiDAR vs. fotogrametría](/blog/lidar-vs-fotogrametria-drones/).

## Cómo se organiza una inspección

1. **Planificación con el operador de la red:** tramos, prioridades, accesos, permisos.
2. **Plan de vuelo por estructura**, con posiciones de cámara estandarizadas para cada tipo de torre.
3. **Vuelo** respetando distancias de seguridad a los conductores energizados.
4. **Procesamiento** y clasificación de hallazgos por criticidad.
5. **Informe georreferenciado** por estructura, integrable al sistema de gestión de activos del operador.

## Lo que exige la normativa

La RAAC 100, en su redacción de la **Resolución ANAC 904/2026**, es explícita:

- **No se puede volar sobre transformadores, estructuras o líneas de alta tensión sin autorización del operador o explotador de esas instalaciones** (sección 100.17, inciso j).
- Lo mismo vale para las **plantas de tratamiento y distribución de electricidad** y las centrales energéticas (inciso h).
- La norma recomienda como **buena práctica** operar a **no menos de 25 metros** de altura sobre la vertical y a no menos de **25 metros** del límite lateral de estas instalaciones. En una inspección de detalle autorizada por el operador, las distancias concretas surgen del análisis de riesgo y de los procedimientos de seguridad eléctrica acordados.

Además, las inspecciones de líneas largas suelen requerir **vuelos fuera del alcance visual (BVLOS)**, lo que encuadra la operación en la **categoría específica**, con certificado de explotador, análisis de riesgo y, según el caso, autorizaciones operacionales.

### Seguridad eléctrica

Los campos electromagnéticos de las líneas de alta tensión pueden **interferir con la brújula y los enlaces** del drone. La RAAC 102 incluye entre las verificaciones previas obligatorias la evaluación de **interferencias de radiofrecuencia** (sección 102.17) y exige procedimientos ante pérdida del enlace de mando y control. En inspecciones de líneas, esos procedimientos son críticos.

En Sky Solutions hacemos inspecciones de infraestructura eléctrica desde nuestro servicio de [seguridad y monitoreo de instalaciones críticas](/servicios/seguridad/).

## Preguntas frecuentes

### ¿Hay que cortar la energía para inspeccionar con drone?

No. La inspección visual y térmica se hace con la línea energizada; de hecho, la termografía necesita que circule corriente.

### ¿Puedo volar cerca de una línea de alta tensión con mi drone?

Sin autorización del operador de la línea, no sobre la instalación. La RAAC 100 lo prohíbe y recomienda mantener 25 metros de distancia.

### ¿El drone reemplaza a la recorrida a pie?

La complementa. El drone es más rápido y detallado en altura; la recorrida sigue siendo útil para fundaciones, accesos y tareas de mantenimiento.

---

## Fuentes y referencias

**Normativa**
- Resolución ANAC 904/2026 (enmienda RAAC 100 y 102), secciones 100.17 y 102.17 — [Boletín Oficial](https://www.boletinoficial.gob.ar/detalleAviso/primera/350676/20261124)

**Bibliografía**
- Matikainen, L., Lehtomäki, M., Ahokas, E., Hyyppä, J., Karjalainen, M., Jaakkola, A., Kukko, A., & Heinonen, T. (2016). Remote sensing methods for power line corridor surveys. *ISPRS Journal of Photogrammetry and Remote Sensing, 119*, 10–31. [https://doi.org/10.1016/j.isprsjprs.2016.04.011](https://doi.org/10.1016/j.isprsjprs.2016.04.011)
- Nguyen, V. N., Jenssen, R., & Roverso, D. (2018). Automatic autonomous vision-based power line inspection: A review of current status and the potential role of deep learning. *International Journal of Electrical Power & Energy Systems, 99*, 107–120. [https://doi.org/10.1016/j.ijepes.2017.12.016](https://doi.org/10.1016/j.ijepes.2017.12.016)
