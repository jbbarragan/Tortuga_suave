# Aire y movimiento

<p class="lead">Un servo por aleta acciona dos válvulas acopladas: alimentación y alivio.</p>

![Recorrido del aire](docs/arquitectura.svg)

## Un circuito que se repite cuatro veces

La manguera que entra al cuerpo alimenta un distribuidor de cuatro ramas. Cada rama llega a la válvula de alimentación de una aleta. Después de esa válvula, una derivación une la vía central y la lateral que genera el empuje. La válvula de alivio descarga este circuito. El cople hace que ambas válvulas se muevan con un solo servo.

La otra vía lateral queda sin uso, aislada del suministro. No se conecta al distribuidor ni se representa como una cámara activa. La elección de lateral debe corresponder al montaje de cada aleta.

## Secuencia común

| Fase | Posición nominal del servo | Alimentación | Alivio | Vías activas |
|---|---|---|---|---|
| Empuje | 0° | Abierta | Cerrado | Central y lateral se inflan juntas |
| Retorno | 45° | Cerrada | Abierto | Central y lateral descargan juntas |
| Reposo / paro por software | 45° | Cerrada | Abierto | Orden de descarga mantenida |

Las cuatro aletas reciben estas fases simultáneamente. La posición de 90° no se utiliza porque no se ha definido su función en este cople. Los estados de la tabla son la función requerida del montaje: hay que verificar que las manetas realmente corten la alimentación y abran el alivio en las posiciones indicadas.

El programa propone 2 s de empuje y 1.5 s de alivio. Son valores editables de puesta en marcha, no tiempos obtenidos experimentalmente. No hay retención de una vía mientras se descarga otra.

## Montaje y ajuste

Alinear los cuatro horns y acoples para que el mismo pulso produzca las mismas posiciones. Una salida común no permite corregir por software un servo invertido o un desfase mecánico individual. Comprobar primero sin presión y después registrar el inflado y la descarga con suministro controlado.

La bomba y su alimentación permanecen fuera. El firmware entregado gobierna únicamente los servos: no asigna un driver, una segunda bomba ni un escape solenoide que no estén definidos en esta configuración. La descarga real depende del mecanismo; perder alimentación no garantiza que una válvula quede abierta.
