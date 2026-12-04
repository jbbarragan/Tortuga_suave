# Geometría de la aleta

La aleta conserva tres vías internas. En el montaje actual trabajan la central y una lateral al mismo tiempo; la lateral restante queda sin uso. Hay cuatro servos en el robot, uno por aleta.

## Moldes e insertos disponibles

<div data-stl-viewer="actuales"></div>

Los modelos v7 y v9 permiten comparar la disposición de las varillas que forman los conductos. Los archivos se conservan sin escalar; las dimensiones de la pieza final deben verificarse sobre el modelo usado para imprimir y la aleta curada.

<figure><img src="assets/img/inserto_impreso_azul.jpg" alt="Inserto impreso con tres varillas"><figcaption>Inserto del proyecto: las tres varillas forman los conductos internos.</figcaption></figure>

La separación de los conductos cambia cómo se deforma el elastómero. La animación del reporte ilustra esa acción; no calcula la deformación a partir de la presión o las propiedades del material.

## Dos válvulas, un servo

El cople del montaje actual mueve juntas la válvula de entrada y la de alivio. Una derivación neumática conecta la salida con las dos vías activas. Se requieren cuatro conjuntos servo–cople, uno por aleta, y ocho válvulas en total.

<div data-stl-viewer="cople"></div>

<figure><img src="vista_cople.png" alt="Modelo anterior de acople"><figcaption>Modelo de acople incluido en el archivo original. Sirve como antecedente geométrico; no certifica el cople doble del montaje actual.</figcaption></figure>

El STL y el OpenSCAD recibidos representan el acople previo. No se ha adjuntado el CAD del cople doble indicado por el equipo. Antes de fabricarlo desde estos archivos deben comprobarse la geometría, las dos manetas y el recorrido útil.

[Ver el circuito neumático](#/neumatica).

<figure><img src="assets/img/cople_doble_final.webp" alt="Cople doble final"><figcaption>Arreglo final por pares: alimentación N/A y alivio N/C, accionadas por un servo. Cuatro mecanismos, ocho válvulas.</figcaption></figure>
