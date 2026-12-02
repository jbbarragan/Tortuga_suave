# Simulación de la secuencia

> **Actualización de configuración:** el equipo reporta que, al activar varios canales, la bomba original de **1.2 bar** perdía capacidad efectiva de inflado. Se agregó una **segunda bomba** y se aumentaron las dimensiones lineales de las aletas **30 % (escala 1.30)**, manteniendo el diseño, con el objetivo de soportar el peso del conjunto. No se adjuntaron mediciones de carga ni los archivos de esa fabricación. Los STL, el firmware de una bomba y las imágenes previas se conservan como antecedentes, no como evidencia de la versión modificada. [Ver configuración y validación](#/integracion-rubrica).


<p class="lead">Modelo 3D animado del robot completo (versión con una bomba, un sensor y un servo por aleta). Las aletas se mueven de forma continua en marcha diagonal; no requiere iniciar nada.</p>

Gira el modelo con el ratón o el dedo. **Quitar capa / Poner capa** desarma el robot por niveles, el deslizador *Vista explotada* separa las piezas y al tocar una pieza aparece su descripción.

<iframe class="sim-frame" src="simulacion_aletas.html" title="Simulación de la secuencia neumática de dos aletas" loading="lazy"></iframe>

[Abrir el modelo 3D en pantalla completa](simulacion_aletas.html)

## Cómo leerlo

- Las cámaras **D** y **P** de cada aleta se resaltan en naranja cuando se inflan; la cámara **T** queda libre.
- La etiqueta superior izquierda indica la fase de la marcha (qué aletas inflan o desinflan).
- La lista *Piezas* permite ocultar o mostrar cada componente (toper, tapa, batería, placas, reguladores, aletas).

Es un modelo conceptual: no incluye presión ni el comportamiento del material. Las dimensiones del toper y de los componentes son supuestas.
