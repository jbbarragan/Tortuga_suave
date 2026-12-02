# Mecánica y fabricación

## 5–6. Conjunto y materiales

| Elemento | Cantidad | Función |
|---|---|---|
| Aletas de Ecoflex | 4 | Tres vías geométricas; dos activas y una sin uso |
| Servos y coples dobles | 4 conjuntos | Un conjunto por aleta |
| Válvulas | 8 | Cuatro de alimentación y cuatro de alivio |
| Distribuidor | 1 función de reparto | Alimentar cuatro ramas desde una manguera |
| Molde e inserto | Archivos adjuntos | Fabricación de la geometría recibida |

## 7–8. Archivos de fabricación

[Molde STL](STL/Molde_junta_triangular_v7.stl), [inserto v9](STL/Inserto_junta_triangular_v9.stl), [inserto v7](STL/Inserto_junta_triangular_v7.stl) y [proyecto 3MF](Molde_aleta.3mf).

El [OpenSCAD del acople anterior](cople_parametrico.scad) y su [STL](cople_prototipo.stl) se conservan como antecedentes. Falta incorporar el archivo del cople doble actual y sus cotas. No se ha aplicado una escala a los modelos ni se ha supuesto un aumento de tamaño de las aletas.

## 9. Registro de fabricación

Las [iteraciones](#/iteraciones) reúnen fotos de los moldes, insertos y aletas. Completar el [registro de fabricación](registros/fabricacion.csv) con material, parámetros, mezcla y curado del ensayo real.

## 10. Ensamblaje

1. Comprobar molde e inserto, fabricar y desmoldar la aleta.
2. Identificar central, lateral activa y lateral sin uso.
3. Conectar las dos vías activas al circuito de alimentación y alivio.
4. Montar un servo y su cople doble por aleta; alinear los cuatro mecanismos.
5. Conectar distribuidor, manguera y cable; comprobar descarga antes de ensayar el ciclo.

## 11–12. Evidencia y pruebas

Las fotos disponibles documentan el desarrollo de piezas, el banco y el [prototipo final ensamblado](#/integracion-rubrica). La fotografía del conjunto no sustituye una prueba de movimiento. Registrar fugas, deformación de las cuatro aletas, respuesta simultánea, retorno y sujeción del cable y la manguera. Anotar mediciones en el [registro de pruebas](registros/pruebas.csv), sin sustituirlas por valores de la animación.
