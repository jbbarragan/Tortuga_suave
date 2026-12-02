# 5. Integración y pruebas

## Cambio de ingeniería: dos bombas y aletas +30 %

Durante la activación simultánea de varios canales, el equipo observó una pérdida de potencia efectiva de inflado con la bomba original de **1.2 bar**. Para abordar esta limitación se recurrió a **agregar una segunda bomba** y a **fabricar las aletas a una escala lineal 30 % mayor**, manteniendo el diseño, con la finalidad de que pudieran soportar el peso del sistema.

Esta descripción procede del reporte del equipo. La capacidad de carga lograda, la presión en cada cámara y el tiempo de inflado no se proporcionaron. El fenómeno se describe como una caída de presión disponible o de respuesta bajo demanda multicanal; no debe expresarse como “1.2 bar divididos entre el número de canales”, ni afirmarse que dos bombas duplican la presión. Falta documentar si trabajan en ramas independientes o comparten colector, así como la referencia de la segunda bomba.

| Configuración | Suministro | Geometría | Evidencia disponible |
|---|---|---|---|
| V1 | Banco de laboratorio | Cubos y dos vaciados | Fotos y video inicial |
| V2 | Una bomba; 1.2 bar según el equipo | Vías triangulares, escala base | Mallas y firmware de referencia |
| V3 reportada | Dos bombas | Misma concepción, escala lineal 1.30 | Descripción del equipo; faltan archivos y mediciones |

## 25. Integración física de subsistemas

Identificar en una fotografía general y otra de conexiones: cuerpo, fijaciones de aletas, T/P/D, bomba 1 y 2, drivers, fuente, reguladores, escape y ESP32-S3. Registrar masa por subconjunto, recorrido de mangueras, sujeciones, distribución de alimentación y separación entre zonas húmedas y eléctricas. Las ubicaciones del boceto son conceptuales; el montaje real no fue adjuntado.

**Evidencia fotográfica de la integración neumática.**

<div class="grid2">
<figure><img src="assets/img/banco_dos_aletas_acumulador.jpg" alt="Banco con bomba, botella acumuladora, múltiple de válvulas y dos aletas"><figcaption>Banco de pruebas: bomba, botella como acumulador, múltiple con válvulas y dos aletas conectadas con mangueras azules.</figcaption></figure><figure><img src="assets/img/multiple_neumatico_v1.jpg" alt="Múltiple neumático negro con conectores rápidos azules y válvulas giratorias"><figcaption>Múltiple neumático v1: conectores rápidos, válvulas giratorias y salidas en Y hacia las aletas.</figcaption></figure>
</div>

La integración física muestra la cadena bomba → acumulador → válvulas → aletas. Falta fotografiar el robot completo con cableado, alimentación y sujeciones.

## 26. Integración entre electrónica y software

Verificar primero sin presión la correspondencia GPIO–servo–válvula, después la apertura real y finalmente la respuesta de cada vía. Registrar posición solicitada, posición observada, corriente y presión. Los mismos comandos en ambos lados no prueban movimiento en espejo. La prueba debe usar el mismo firmware y cableado que la demostración.

## 27. Pruebas de modos de operación

| Prueba | Acceso/configuración | Verificación requerida | Estado |
|---|---|---|---|
| Reposo | Encendido / reinicio | No hay arranque automático | Previsto en código, sin evidencia física |
| Ciclo automático | START o `s` | E1→E2→E3→E4→E5, repetición nominal 9.5 s | Implementado para una bomba |
| Paro físico | STOP abierto | Cese de mando de bomba y descarga verificada | Pendiente de ensayo |
| Paro serie | `x`, incluso junto con `s` | Prioridad del paro | Implementado; prueba real pendiente |
| Falla PWM | Ensayo controlado en banco | FAULT inhibe arranque | Pendiente |
| Multicanal con dos bombas | Configuración V3 por registrar | Inflado D+P con carga | Cambio reportado, mediciones pendientes |

No hay modos manuales por canal o Wi-Fi en el firmware actual; no se presentan como implementados.

## 28. Prueba funcional completa

Protocolo propuesto: identificar archivos y revisión; pesar el sistema; registrar alimentación y conexiones; filmar arranque, al menos tres ciclos y paro; mantener visibles aletas y manómetro; medir desplazamiento, presión por vía, tiempo y corriente. Repetir con carga representativa y documentar fugas, reinicios o deformación residual. Fijar antes del ensayo la carga objetivo y el movimiento mínimo aceptable. No se declara aprobación sin esos valores y evidencia.

La prueba inicial disponible es de una aleta y no demuestra locomoción completa, flotabilidad o soporte del robot V3. [Descargar registro de pruebas](registros/pruebas.csv).

## 29. Comparación de versiones fabricadas

| Criterio común | V1 | V2 | V3 |
|---|---|---|---|
| Fabricación | Dos vaciados, unión problemática | Inserto para vías continuas | Escala 1.30 reportada |
| Ensamblaje | Banco externo | Acoples y control propuestos | Dos bombas añadidas; montaje por documentar |
| Geometría | Celdas cúbicas | Vías desfasadas | Diseño conservado, dimensiones mayores |
| Inflado simultáneo | Sin medida comparable | Pérdida de capacidad reportada | Mejora buscada; no cuantificada |
| Masa y carga soportada (g) | No registradas | No registradas | No registradas |
| Presión por vía (bar) | No registrada | No registrada | No registrada |
| Ángulo / desplazamiento | Deformación local observada en reporte previo | Sin ensayo cuantitativo | Sin ensayo cuantitativo |
| Ciclos y fugas | Sin conteo | Sin conteo | Sin conteo |

Usar el mismo método, carga, geometría de medición y criterios de aceptación para comparar. Un dato ausente no es cero y no equivale a prueba aprobada.
