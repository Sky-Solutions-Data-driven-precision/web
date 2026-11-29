---
title: "Mapas NDVI con drones: qué miden, cómo leerlos y cómo usarlos en el lote"
excerpt: "El NDVI es el índice de vegetación más usado en el agro, pero también el más malinterpretado. Qué mide realmente, qué ventajas tiene el drone frente al satélite y cómo pasar del mapa de colores a una decisión agronómica."
category: "Agricultura de Precisión"
author: "Equipo Sky Solutions"
authorBio: "Especialistas en operaciones de drones con certificación ANAC. Más de 5 años de experiencia en servicios comerciales, agricultura de precisión y consultoría normativa para operadores de RPAs en Argentina."
date: "2027-01-11"
readTime: "8 min"
tags: ["NDVI", "Índices de vegetación", "Sensores multiespectrales", "Agricultura de precisión", "Mapas de prescripción", "INTA"]
image: "/images/blog/mapas-ndvi-con-drones.jpg"
imageCredit: "Foto en Unsplash"
imageAlt: "Vista aérea de un cultivo con variaciones de vigor visibles entre zonas del lote"
---

# Mapas NDVI con drones: qué miden, cómo leerlos y cómo usarlos en el lote

Verde, amarillo, rojo. El mapa NDVI se volvió una imagen familiar en el campo argentino. Pero muchas veces termina en una carpeta sin generar una sola decisión. En esta nota explicamos qué mide el NDVI, por qué el drone aporta algo distinto al satélite y cómo convertir el mapa en acciones concretas.

## Qué es el NDVI

El **Índice de Vegetación de Diferencia Normalizada (NDVI)** compara cuánta luz refleja la vegetación en el **rojo** y en el **infrarrojo cercano**:

> NDVI = (IRc − Rojo) / (IRc + Rojo)

Las plantas sanas absorben mucha luz roja (la usan para la fotosíntesis) y reflejan mucho infrarrojo cercano (por la estructura interna de las hojas). Por eso, a mayor actividad fotosintética y biomasa verde, mayor NDVI. El índice va de −1 a 1: el suelo desnudo da valores bajos y un cultivo denso y activo da valores altos.

La base de este tipo de índices se remonta a trabajos clásicos como el de Tucker (1979), que estudió las combinaciones lineales del rojo y el infrarrojo fotográfico para monitorear vegetación.

## Qué NO es el NDVI

- **No es un diagnóstico.** Un valor bajo dice que hay menos vigor, no por qué: puede ser falta de agua, de nitrógeno, compactación, enfermedad, malezas, daño por granizo o un problema de siembra.
- **No es comparable entre fechas sin cuidado.** Cambia con la iluminación, el estado fenológico y la calibración del sensor.
- **Se satura** en cultivos con mucha cobertura: en canopeos cerrados, dos zonas con biomasa distinta pueden dar valores parecidos. Para esos casos existen otros índices, como el NDRE, que usa la banda del borde rojo.

## Drone o satélite: no compiten, se complementan

Las imágenes satelitales gratuitas tienen gran valor para seguir lotes durante toda la campaña. El drone aporta otra cosa. La revisión de Maes y Steppe (2019) sobre teledetección con drones en agricultura de precisión y la de Tsouros y colaboradores (2019) coinciden en las ventajas:

- **Resolución espacial mucho mayor:** centímetros por píxel en lugar de metros, lo que permite ver surcos, fallas de siembra, manchones de malezas o plantas individuales.
- **Flexibilidad temporal:** se vuela cuando se necesita, incluso con nubes altas que bloquean al satélite.
- **Sensores a medida:** multiespectral, térmico, RGB de alta resolución.

Tsouros y colaboradores (2019) señalan que estas tecnologías permiten tomar decisiones "en días en lugar de semanas" y aplicar los insumos en el lugar, el momento y la dosis correctos, aunque también advierten que su adopción no fue tan rápida como se esperaba, entre otras cosas por las dificultades para procesar e interpretar los datos.

La estrategia más eficiente suele ser **usar el satélite para detectar** zonas que cambian y **el drone para investigar** esas zonas con detalle.

## Cómo leer un mapa NDVI paso a paso

1. **Mirá la escala.** Un mapa con colores "relativos" exagera diferencias pequeñas. Pedí siempre la escala numérica.
2. **Buscá patrones, no píxeles.** Las franjas rectas suelen indicar problemas de maquinaria (sembradora, fertilizadora, pulverizadora). Las manchas con formas naturales suelen tener que ver con suelo, agua o relieve.
3. **Cruzá con otras capas.** Mapas de rendimiento, ambientes, altimetría, análisis de suelo, historial del lote.
4. **Andá al lote.** El recorrido dirigido a las zonas problema es lo que convierte el mapa en diagnóstico. Llevá el mapa en el celular con GPS.
5. **Documentá la causa** de cada zona para la próxima campaña.

## Del mapa a la acción: prescripciones

El paso más valioso es usar el índice para **aplicar diferente según la zona**:

- **Fertilización variable** de nitrógeno según el vigor.
- **Aplicación localizada** de herbicidas sobre manchones de malezas. Un análisis económico del Instituto de Ingeniería Rural del INTA (2024) calculó que, en un barbecho con 30 % de enmalezamiento, usar imágenes de drone para aplicar solo sobre los manchones costaba **US$ 11,6 por hectárea**, un **ahorro de US$ 13,6/ha** frente a la aplicación en cobertura total. En ese escenario, la tecnología convenía mientras el enmalezamiento fuera menor al 84 %.
- **Resiembra o replanteo** en zonas con fallas de implantación.
- **Muestreo dirigido** de suelo o de plagas.

El INTA publicó guías sobre la elaboración de **mapas de prescripción con drones** a partir de índices espectrales, que permiten definir zonas con tratamiento diferenciado. Lo profundizamos en [detección de malezas con drones e IA](/blog/deteccion-de-malezas-con-drones-ia/).

## Buenas prácticas de vuelo para NDVI

- **Sensor multiespectral calibrado**, con panel de reflectancia antes y después del vuelo y, si es posible, sensor de luz incidente.
- **Horario estable:** cerca del mediodía solar y con cielo homogéneo (todo despejado o todo nublado).
- **Misma altura y configuración** entre fechas para que los mapas sean comparables.
- **Superposición suficiente** para un buen ortomosaico.

En lotes rurales, estos vuelos suelen encuadrar en la categoría abierta de la RAAC 101, sin autorización previa. Si el lote linda con zonas urbanas o aeródromos, revisá [dónde se puede volar](/blog/donde-se-puede-volar-drone-argentina/).

En Sky Solutions ofrecemos [monitoreo de cultivos y agricultura de precisión](/servicios/agricultura/) con entrega de mapas interpretados, no solo imágenes.

## Preguntas frecuentes

### ¿Qué valor de NDVI es "bueno"?

No hay un valor universal: depende del cultivo, del estado fenológico y del sensor. Lo útil es comparar zonas dentro del mismo lote y la misma fecha, y seguir la evolución en el tiempo con el mismo método.

### ¿Sirve una cámara RGB común para hacer NDVI?

No para NDVI propiamente dicho, porque hace falta la banda del infrarrojo cercano. Con RGB se pueden calcular índices de verdor visibles, útiles para conteo de plantas o detección de fallas, pero no equivalentes al NDVI.

### ¿Cada cuánto conviene volar?

Depende del objetivo: para fertilización nitrogenada importan los momentos clave del cultivo; para seguimiento de problemas, puede convenir combinar el seguimiento satelital con vuelos puntuales cuando aparece una anomalía.

---

## Fuentes y referencias

**Instituciones**
- INTA, Moltoni, L., Moltoni, A., & Masiá, G. (2024). ¿Es conveniente económicamente el uso de drones para la generación de mapas de prescripción de malezas? Boletín, vol. 5, n.º 3 — [argentina.gob.ar](https://argentina.gob.ar/sites/default/files/2024/07/boletin_vol_5_nro_3_1.pdf)
- INTA, Mapas de prescripciones con drones — [argentina.gob.ar](https://argentina.gob.ar/sites/default/files/2024/11/mapas_de_prescripciones_con_drones.pdf)
- INTA, Monitoreo de cultivos mediante el uso de sensores remotos montados en drones — [argentina.gob.ar](https://www.argentina.gob.ar/inta/tecnologias/monitoreo-de-cultivos-mediante-el-uso-de-sensores-remotos-montados-en-drones)

**Bibliografía**
- Maes, W. H., & Steppe, K. (2019). Perspectives for Remote Sensing with Unmanned Aerial Vehicles in Precision Agriculture. *Trends in Plant Science, 24*(2), 152–164. [https://doi.org/10.1016/j.tplants.2018.11.007](https://doi.org/10.1016/j.tplants.2018.11.007)
- Tsouros, D. C., Bibi, S., & Sarigiannidis, P. G. (2019). A Review on UAV-Based Applications for Precision Agriculture. *Information, 10*(11), 349. [https://doi.org/10.3390/info10110349](https://doi.org/10.3390/info10110349)
- Tucker, C. J. (1979). Red and photographic infrared linear combinations for monitoring vegetation. *Remote Sensing of Environment, 8*(2), 127–150. [https://doi.org/10.1016/0034-4257(79)90013-0](https://doi.org/10.1016/0034-4257(79)90013-0)
- Sishodia, R. P., Ray, R. L., & Singh, S. K. (2020). Applications of Remote Sensing in Precision Agriculture: A Review. *Remote Sensing, 12*(19), 3136. [https://doi.org/10.3390/rs12193136](https://doi.org/10.3390/rs12193136)
