# Simulación de la secuencia

> **Actualización de configuración:** el equipo reporta que, al activar varios canales, la bomba original de **1.2 bar** perdía capacidad efectiva de inflado. Se agregó una **segunda bomba** y se aumentaron las dimensiones lineales de las aletas **30 % (escala 1.30)**, manteniendo el diseño, con el objetivo de soportar el peso del conjunto. No se adjuntaron mediciones de carga ni los archivos de esa fabricación. Los STL, el firmware de una bomba y las imágenes previas se conservan como antecedentes, no como evidencia de la versión modificada. [Ver configuración y validación](#/integracion-rubrica).


<p class="lead">Simulación interactiva (HTML) de las dos aletas ejecutando el mismo ciclo de cinco estados, con el estado de la bomba, el escape y cada válvula.</p>

Usa **Iniciar** para correr el ciclo, **Siguiente estado** para avanzar paso a paso y el selector de velocidad (0.5×, 1×, 2×).

<iframe class="sim-frame" src="simulacion_aletas.html" title="Simulación de la secuencia neumática de dos aletas" loading="lazy"></iframe>

[Abrir la simulación en pantalla completa](simulacion_aletas.html)

## Cómo leerla

- Cada aleta muestra sus tres vías **D, P, T** con un color: verde inflando, azul desinflando, amarillo aire retenido, gris vacío o cerrado.
- Entre estados aparecen las dos pausas de 250 ms: cerrar las seis vías y posicionar las válvulas.
- La vista lateral muestra la elevación producida por la vía P.

Es una simulación conceptual de las **órdenes** del firmware. No incluye modelo de presión ni del material, y el 50 % de apertura de la válvula es una orden angular, no un 50 % de caudal. El escape común a la atmósfera es indispensable si la bomba impide el retorno del aire.
