# Aire y movimiento

El entregable tiene **4 servos y 8 válvulas manuales**, en cuatro pares accionados mecánicamente. Una única señal PWM hace que las cuatro aletas reciban la misma orden, sin desfases.

![Circuito neumático del entregable](docs/arquitectura.svg)

## Arreglo de pares N/A y N/C

Cada servo mueve una válvula de alimentación, dispuesta como normalmente abierta (N/A), y una de alivio, dispuesta como normalmente cerrada (N/C). Aquí N/A y N/C describen la referencia mecánica del par a 0°: entrada abierta y alivio cerrado. No implican un retorno automático por resorte al cortar energía.

| Conjunto | Servo | Válvulas acopladas | Destino |
|---|---|---|---|
| Aleta 1 | S1 | V1 alimentación N/A + V2 alivio N/C | Central + lateral activa |
| Aleta 2 | S2 | V3 alimentación N/A + V4 alivio N/C | Central + lateral activa |
| Aleta 3 | S3 | V5 alimentación N/A + V6 alivio N/C | Central + lateral activa |
| Aleta 4 | S4 | V7 alimentación N/A + V8 alivio N/C | Central + lateral activa |

Una manguera llega al distribuidor de cuatro ramas. En cada rama la alimentación se divide hacia la vía central y la lateral que produce el empuje. El alivio descarga las dos vías. La otra lateral queda aislada y sin uso.

## Ciclo final temporizado

| Etapa | Servo / pulso | Bomba | Alimentación | Alivio | Duración |
|---|---|---|---|---|---|
| Arranque | 90° / 1500 µs | Encendida continuamente | Cerrada | Abierto por el cople | 5 s, una vez |
| Inflado | 0° / 500 µs | Encendida continuamente | Abierta | Cerrado | 1 s |
| Cierre y descarga | 90° / 1500 µs | Encendida continuamente | Cerrada | Abierto por el cople | 5 s |

La bomba permanece activa en todas las etapas; el DRV8833 se descartó por el retardo observado en las pruebas. El ciclo solo abre y cierra las válvulas.

Después del arranque, las últimas dos etapas se repiten automáticamente: periodo de 6 s. El programa manda posiciones, pero no mide la apertura efectiva de las válvulas. La alineación del cople debe producir esta inversión complementaria en los cuatro pares.

## Resultado a 1.2 bar

El equipo reporta pérdidas considerables en las válvulas manuales accionadas por servo a la presión utilizada de **1.2 bar**. Esto impide que, en todos los ciclos, se inflen correctamente los dos canales en paralelo. Compartir el mando no garantiza una deformación idéntica si hay fugas o diferencias mecánicas.

El cople de manguera, aun reforzado, tiende a abombarse antes que la aleta. El equipo atribuye este comportamiento a la distribución de presiones; no se dispone de una medición local de presión o de una simulación de flujo que cuantifique el efecto.
