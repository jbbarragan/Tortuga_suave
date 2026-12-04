# Geometría y fabricación

La aleta conserva tres vías internas. En el montaje actual trabajan la central y una lateral al mismo tiempo; la lateral restante queda sin uso. Hay cuatro servos en el robot, uno por aleta.

## Conjunto y materiales

| Elemento | Cantidad | Función |
|---|---|---|
| Aletas de Ecoflex | 4 | Tres vías geométricas; dos activas y una sin uso |
| Servos y coples dobles | 4 conjuntos | Un conjunto por aleta |
| Válvulas | 8 | Cuatro de alimentación y cuatro de alivio |
| Distribuidor | 1 función de reparto | Alimentar cuatro ramas desde una manguera |
| Molde e inserto | Archivos adjuntos | Fabricación de la geometría recibida |


## Modelo final de la aleta

La fotografía de la aleta sobre el molde naranja corresponde al modelo final. El inserto azul cilíndrico pertenece a la primera iteración, no al entregable: permitió observar movimientos en todos los ejes según la presión aplicada a cada vía. Su registro está en [Iteraciones](#/iteraciones).

## Archivos de moldes e insertos del desarrollo

<div data-stl-viewer="actuales"></div>

Los archivos v7 y v9 se conservan como antecedentes geométricos; su correspondencia exacta con el modelo final fotografiado no está confirmada. Permiten comparar la disposición de las varillas que forman los conductos. Los archivos se conservan sin escalar; las dimensiones de la pieza final deben verificarse sobre el modelo usado para imprimir y la aleta curada.

<figure><img src="assets/img/aleta_modelo_final.jpg" alt="Modelo final de la aleta de silicona sobre su molde naranja"><figcaption>Modelo final de la aleta, identificado por el equipo: pieza de silicona sobre el molde naranja. En el entregable se alimentan juntas la vía central y una lateral.</figcaption></figure>

La separación de los conductos cambia cómo se deforma el elastómero. La animación del reporte ilustra esa acción; no calcula la deformación a partir de la presión o las propiedades del material.

## Dos válvulas, un servo

El cople del montaje actual mueve juntas la válvula de entrada y la de alivio. Una derivación neumática conecta la salida con las dos vías activas. Se requieren cuatro conjuntos servo–cople, uno por aleta, y ocho válvulas en total.

<div data-stl-viewer="cople"></div>

<figure><img src="vista_cople.png" alt="Modelo anterior de acople"><figcaption>Modelo de acople incluido en el archivo original. Sirve como antecedente geométrico; no certifica el cople doble del montaje actual.</figcaption></figure>

El STL y el OpenSCAD recibidos representan el acople previo. No se ha adjuntado el CAD del cople doble indicado por el equipo. Antes de fabricarlo desde estos archivos deben comprobarse la geometría, las dos manetas y el recorrido útil.

[Ver el circuito neumático](#/neumatica).

<figure><img src="assets/img/cople_doble_final.webp" alt="Cople doble final"><figcaption>Arreglo final por pares: alimentación N/A y alivio N/C, accionadas por un servo. Cuatro mecanismos, ocho válvulas.</figcaption></figure>

## Registro de fabricación

Las [iteraciones](#/iteraciones) reúnen fotos de los moldes, insertos y aletas. Completar el [registro de fabricación](registros/fabricacion.csv) con material, parámetros, mezcla y curado del ensayo real.

## Ensamblaje

1. Comprobar molde e inserto, fabricar y desmoldar la aleta.
2. Identificar central, lateral activa y lateral sin uso.
3. Conectar las dos vías activas al circuito de alimentación y alivio.
4. Montar un servo y su cople doble por aleta; alinear los cuatro mecanismos.
5. Conectar distribuidor, manguera y cable; comprobar descarga antes de ensayar el ciclo.


La geometría y el ensamblaje definen el recorrido del aire. La siguiente sección explica cómo se conectan las válvulas y cómo se gobiernan las cuatro aletas.
