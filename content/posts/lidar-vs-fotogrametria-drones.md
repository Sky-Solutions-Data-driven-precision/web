---
title: "LiDAR vs. fotogrametría con drones: cuándo conviene cada uno"
excerpt: "Los dos generan nubes de puntos y modelos 3D, pero no son intercambiables. Cómo funciona cada tecnología, qué muestra la evidencia sobre su desempeño bajo vegetación y cómo elegir según el proyecto y el presupuesto."
category: "Topografía"
author: "Equipo Sky Solutions"
authorBio: "Especialistas en operaciones de drones con certificación ANAC. Más de 5 años de experiencia en relevamientos fotogramétricos, modelado 3D y consultoría normativa para operadores de RPAs en Argentina."
date: "2027-03-15"
readTime: "7 min"
tags: ["LiDAR", "Fotogrametría", "Nube de puntos", "Modelo digital del terreno", "Topografía con drone", "Forestal"]
image: "/images/blog/lidar-vs-fotogrametria-drones.jpg"
imageCredit: "Foto en Unsplash"
imageAlt: "Drone profesional sobrevolando un bosque"
---

# LiDAR vs. fotogrametría con drones: cuándo conviene cada uno

"¿Necesito LiDAR o me alcanza con fotogrametría?" Es una de las preguntas más frecuentes al planificar un relevamiento con drones. Las dos tecnologías generan nubes de puntos, modelos digitales y ortomosaicos, pero funcionan de manera muy distinta y tienen fortalezas diferentes. Elegir mal puede significar pagar de más o, peor, entregar un modelo que no sirve.

## Cómo funciona cada una

**Fotogrametría (SfM):** a partir de muchas fotos superpuestas, el software identifica los mismos puntos en distintas imágenes y reconstruye su posición en 3D. Es un método **pasivo**: depende de la luz y de la textura de lo que se fotografía. Su producto estrella es el **ortomosaico** de alta resolución, con color real. Colomina y Molina (2014) documentaron cómo esta técnica permite productos con precisión centimétrica incluso con cámaras de bajo costo.

**LiDAR:** un sensor láser emite cientos de miles de pulsos por segundo y mide el tiempo que tarda cada uno en volver. Combinado con un sistema de navegación inercial y GNSS de precisión, calcula la posición de cada retorno. Es un método **activo**: no depende de la luz, y un mismo pulso puede generar **varios retornos** al atravesar huecos de la vegetación.

## La diferencia clave: la vegetación

Wallace y colaboradores (2016) compararon ambas técnicas desde un mismo multirrotor en una parcela de bosque de eucaliptos con cobertura de copas variable. Encontraron que:

- las dos técnicas pueden describir el terreno y el dosel en zonas con **poca cobertura de copas**;
- pero la fotogrametría **rindió por debajo del LiDAR** al capturar el terreno **bajo coberturas más densas**, con menos de 1 punto de suelo por metro cuadrado y una diferencia media de 0,12 m respecto del terreno obtenido con láser;
- esos errores se propagaron a las estimaciones del dosel: la altura de árboles individuales tuvo un error (RMSE) de **0,92 m con LiDAR** y **1,30 m con fotogrametría**.

La explicación es física: la cámara solo ve lo que está iluminado y visible desde varias posiciones. Si el suelo está tapado por hojas, no hay fotos del suelo. El láser, en cambio, encuentra huecos entre las hojas.

## Tabla comparativa

| Criterio | Fotogrametría | LiDAR |
|---|---|---|
| Terreno bajo vegetación densa | Limitado | Muy bueno (múltiples retornos) |
| Ortomosaico en color real | Excelente | Requiere cámara adicional |
| Superficies sin textura (agua, chapa lisa, nieve) | Problemática | Mejor desempeño general |
| Estructuras finas (cables, ramas) | Difícil | Mejor |
| Dependencia de la luz | Alta | Baja |
| Costo del equipo | Bajo a medio | Alto |
| Procesamiento | Más pesado computacionalmente | Más directo, requiere calibración y trayectoria precisas |

## Cuándo conviene cada una

**Fotogrametría** suele ser la mejor opción para:

- terrenos abiertos, obras, canteras y acopios;
- catastro y relevamientos urbanos donde el **ortomosaico** es el producto principal;
- seguimiento de obra y documentación visual;
- presupuestos ajustados.

**LiDAR** suele justificarse en:

- **terreno bajo monte o forestaciones**, para modelos digitales del terreno;
- inventarios forestales y estructura del dosel;
- **corredores de líneas eléctricas**, por su capacidad de captar conductores (ver [inspección de líneas eléctricas](/blog/inspeccion-lineas-electricas-con-drones/));
- proyectos hidráulicos en zonas con vegetación, donde la cota del suelo es crítica.

**Ambas combinadas:** muchos sensores LiDAR para drones incluyen una cámara RGB para colorear la nube de puntos y generar ortomosaicos. En proyectos complejos, lo más eficiente es combinar las dos.

## Lo que no cambia: el control de calidad

Elegir LiDAR no exime del control. Tanto la fotogrametría como el LiDAR necesitan **georreferenciación de calidad** (RTK, PPK o puntos de control), vinculación al marco oficial **POSGAR 07** y **puntos de chequeo independientes** para validar la precisión. Lo desarrollamos en [relevamiento topográfico con drones](/blog/relevamiento-topografico-con-drones-rtk-ppk/).

## Aspectos operativos y normativos

Los sensores LiDAR son más pesados, lo que suele implicar drones más grandes. En zona rural, la categoría abierta no tiene límite de peso según la guía de la ANAC; fuera de zona rural, los equipos de más de 25 kg pasan a la **categoría específica**. Como con cualquier vuelo, rigen las limitaciones de la sección 100.17 de la RAAC 100 sobre aeródromos, infraestructuras críticas y líneas de alta tensión.

Hacemos [relevamientos topográficos](/servicios/topografia/) y te ayudamos a elegir la tecnología adecuada para cada proyecto.

## Preguntas frecuentes

### ¿El LiDAR es siempre más preciso?

No necesariamente. En terreno abierto, una fotogrametría bien hecha puede dar precisiones comparables. La ventaja del LiDAR aparece sobre todo bajo vegetación y en estructuras finas.

### ¿Puedo obtener un ortomosaico con LiDAR?

Solo si el sistema incluye una cámara. El láser genera puntos con intensidad, no una imagen en color.

### ¿Cuál es más barato?

En general, la fotogrametría, por el menor costo del equipo. Pero si el proyecto exige terreno bajo vegetación, una fotogrametría barata que no lo resuelve termina siendo más cara.

---

## Fuentes y referencias

**Normativa**
- Resolución ANAC 904/2026 (enmienda RAAC 100, 101 y 102) — [Boletín Oficial](https://www.boletinoficial.gob.ar/detalleAviso/primera/350676/20261124)
- ANAC, Nuevo marco normativo para la operación de drones (guía de preguntas) — [argentina.gob.ar](https://www.argentina.gob.ar/anac/nuevo-marco-normativo-para-la-operacion-de-drones)

**Bibliografía**
- Colomina, I., & Molina, P. (2014). Unmanned aerial systems for photogrammetry and remote sensing: A review. *ISPRS Journal of Photogrammetry and Remote Sensing, 92*, 79–97. [https://doi.org/10.1016/j.isprsjprs.2014.02.013](https://doi.org/10.1016/j.isprsjprs.2014.02.013)
- Wallace, L., Lucieer, A., Malenovský, Z., Turner, D., & Vopěnka, P. (2016). Assessment of Forest Structure Using Two UAV Techniques: A Comparison of Airborne Laser Scanning and Structure from Motion (SfM) Point Clouds. *Forests, 7*(3), 62. [https://doi.org/10.3390/f7030062](https://doi.org/10.3390/f7030062)
