# 2. Mecánica y fabricación

## 5. Arquitectura y dimensiones mecánicas

El conjunto combina aletas de Ecoflex, moldes, insertos formadores de vías, mangueras, acoples servo–válvula y fijaciones al cuerpo. La geometría disponible es la base histórica. Las dimensiones son envolventes de piezas, no cotas de la cavidad ni medidas de la aleta curada.

| Pieza de referencia | Base (mm) | Envolvente teórica al multiplicar por 1.30 (mm) |
|---|---|---|
| Molde v7 | 176 × 72 × 31 | 228.8 × 93.6 × 40.3 |
| Inserto v9 | 80 × 32 × 182.8 | 104 × 41.6 × 237.64 |
| Acople | 32.8 × 13.8 × 14 | No escalar: depende del servo y la válvula |

La escala lineal 1.30 implica área 1.69 y volumen 2.197 veces el original bajo semejanza geométrica uniforme. No implica 30 % más fuerza ni garantiza capacidad de carga; también aumenta la cantidad de silicona y el volumen neumático. No se generan STL de fabricación nuevos a partir de esta tabla: deben confirmarse puertos, tolerancias, paredes y compatibilidad de molde e inserto. Una conexión de manguera no debe aumentarse automáticamente si conserva el mismo diámetro comercial.

## 6. Lista de materiales mecánicos

| Componente | Cantidad de diseño | Material / dimensiones | Adquisición / estado |
|---|---|---|---|
| Aletas anteriores | 2 | Ecoflex, 3 vías; escala reportada 1.30 | Grado, lote, masa y medidas finales pendientes |
| Aletas posteriores | 2 previstas | Ecoflex, 2 vías | Diseño final no adjunto |
| Molde e inserto anterior | 1 juego reutilizable | PLA/PETG; ver STL base | Impresión; material efectivo por versión pendiente |
| Válvulas de paso | 6 implementadas / 10 previstas | Aperturas 0°, 45°, 90° | Modelo, dimensiones y proveedor pendientes |
| Acoples de servo | 6 / 10 previstos | Modelo OpenSCAD, agujeros 2.2 mm, separación 14 mm | Verificar maneta antes de imprimir |
| Tornillo y tuerca de apriete | 1 par por acople | M3 | Longitud y proveedor pendientes |
| Manguera y conectores | Según recorrido | Diámetro nominal previsto 4 mm; confirmar interior/exterior | Longitudes y número de derivaciones pendientes |
| Cuerpo y soportes | 1 conjunto | Material y cotas no adjuntos | Pendiente |

Descargar y completar el [registro de materiales](registros/materiales.csv).

## 7. Archivos editables y de fabricación

| Elemento | Archivos disponibles | Alcance |
|---|---|---|
| Acople | [OpenSCAD](cople_parametrico.scad), [STL](cople_prototipo.stl) | Editable paramétrico y malla |
| Molde base | [STL v7](STL/Molde_junta_triangular_v7.stl), [3MF](Molde_aleta.3mf) | Malla / proyecto de impresión; no CAD paramétrico original |
| Inserto base | [v7](STL/Inserto_junta_triangular_v7.stl), [v9](STL/Inserto_junta_triangular_v9.stl) | Mallas; fuente paramétrica no adjunta |
| Aletas 1.30 | No adjuntos | Incorporar CAD y archivos realmente fabricados |

## 8. Planos de fabricación

Las vistas del reporte y las envolventes anteriores ayudan a identificar las piezas, pero **no sustituyen planos de fabricación completos**. Para cada pieza faltante se debe entregar dibujo con vistas, cotas de vías y paredes, tolerancias, material, escala, revisión y especificación de acabado. El acople conserva sus parámetros en OpenSCAD. No se inventaron cotas internas ni tolerancias de los modelos faltantes.

## 9. Registro de fabricación por versión

| Versión | Proceso y evidencia | Ajustes | Datos por cerrar |
|---|---|---|---|
| V1: cubos / dos vaciados | Molde impreso, colada de silicona, fotografías y video inicial | Se observan problemas de unión y deformación local | Impresora, material, capas, mezcla, curado y presión |
| V2: vías / v7–v9 | STL y fotografía de inserto | Desfase triangular y separación de vías | Vincular cada foto a revisión y registrar parámetros |
| V3: escala 1.30 y dos bombas | Modificación informada por el equipo | Aumento de tamaño y suministro neumático | CAD real, máquina, parámetros, fecha, fotografías y carga |

[Bitácora editable por versión](registros/fabricacion.csv). Registrar archivo y hash, máquina, boquilla, altura de capa, paredes, relleno, orientación, temperaturas, soportes, material, lote, proporción de mezcla indicada por fabricante y curado real. Los campos vacíos significan no registrado.

## 10. Secuencia de construcción y ensamblaje

![Orden de montaje](docs/ensamblaje.svg)

1. Identificar revisión de molde e inserto; comprobar dimensiones, ajuste y desmoldeo en seco.
2. Imprimir las piezas con parámetros registrados; retirar rebabas y comprobar continuidad de varillas.
3. Fijar el inserto y preparar Ecoflex según el grado utilizado; registrar mezcla, desgasificado y curado.
4. Colar, curar, desmoldar y extraer el inserto sin rasgar las vías.
5. Etiquetar T/P/D, conectar tuberías y comprobar estanqueidad individual antes del ciclo.
6. Montar servo, horn, acople y válvula; calibrar aperturas sin forzar topes.
7. Fijar aletas y tuberías al cuerpo; montar suministro y cableado; pesar el conjunto y realizar las pruebas de integración.

## 11. Evidencia de las versiones ensambladas

[Fotografías y video V1](#/iteraciones), [fotografía de inserto y modelos V2](#/prototipo). No hay fotografías de todos los ensamblajes terminados ni del robot V3. Se deben añadir vistas general, lateral y conexiones, con rótulos de aletas, bombas, válvulas, alimentación y controlador; una imagen de simulación no cubre este criterio.

**Fotografías disponibles de las versiones:**

<div class="grid3">
<figure><img src="assets/img/molde_intento2_cubos.jpg" alt="Molde del intento 2"><figcaption>V1/Intento 2: molde con cubos.</figcaption></figure><figure><img src="assets/img/molde_intento3_insertos_diagonales.jpg" alt="Molde del intento 3 con insertos azules"><figcaption>Intento 3: insertos diagonales.</figcaption></figure><figure><img src="assets/img/aleta_inflado_central.jpg" alt="Aleta curvada al inflar"><figcaption>Aleta inflada por la vía central.</figcaption></figure>
</div>

## 12. Pruebas mecánicas

Ensayos requeridos: fuga por vía, deformación individual, D+P simultáneos, ciclos repetidos y carga útil. Medir presión, desplazamiento o ángulo, masa aplicada, tiempo de inflado y daños, con al menos tres repeticiones como protocolo propuesto. La evidencia inicial documenta dificultades, pero no contiene resultados numéricos. Usar [registro de pruebas](registros/pruebas.csv) sin completar valores por estimación.
