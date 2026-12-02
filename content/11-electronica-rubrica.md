# Electrónica fuera del cuerpo

## 13. Diagrama de alimentación y control

![Conexión de cuatro servos con un PWM](docs/electronica.svg)

La ESP32 y la electrónica de alimentación se ubican fuera de la tortuga. En el cuerpo permanecen los cuatro servos y sus mecanismos. Un solo cable reúne tres conductores funcionales: señal PWM, positivo de alimentación de servos y GND común. Una manguera independiente lleva aire al distribuidor.

**Una señal PWM no alimenta los servos.** Sus cables positivos se conectan a una fuente regulada adecuada a su modelo y los retornos a GND. La fuente y la ESP32 comparten la referencia de tierra. No alimentar los cuatro motores desde el pin de 3.3 V de la placa.

| Conexión propuesta | Destino |
|---|---|
| GPIO4 de ESP32 | Señal común a S1, S2, S3 y S4 |
| Fuente de servos, positivo | V+ de los cuatro servos, en paralelo |
| Fuente de servos, GND | GND de los cuatro servos y GND de ESP32 |
| Manguera de entrada | Distribuidor neumático de cuatro ramas |

GPIO4 es un pin propuesto y configurable, no una lectura de un pinout adjunto. Comprobar su disponibilidad en la placa mini concreta. Verificar también que el servo reconozca la señal de 3.3 V; si no, usar un adaptador de nivel en el módulo externo. El tendido y la capacidad de accionamiento de la señal se deben comprobar con los cuatro servos conectados.

## 14. Componentes

| Componente | Cantidad | Por definir / comprobar |
|---|---|---|
| ESP32 | 1, externa | Modelo exacto de placa y GPIO expuesto |
| Servos | 4, uno por aleta | Modelo, tensión, corriente y recorrido |
| Fuente regulada para servos | 1 rama externa | Capacidad para la corriente simultánea de los cuatro |
| Cable al cuerpo | 1, multiconductor | Sección, longitud, caída de tensión y conectores |
| Válvulas | 8 | Dos por servo, alimentación y alivio |

## 15–16. Alcance del esquema

El SVG es editable y representa la lógica de conexiones. No sustituye un esquemático de fabricación con componentes, protecciones, conectores y valores dimensionados. No se adjuntó un diseño de PCB ni se asignan modelos de drivers o sensores no confirmados.

## 17. Fotografías de desarrollo

<figure><img src="assets/img/electronica_placa_2pisos.jpg" alt="Placa electrónica del desarrollo"><figcaption>Placa de una etapa previa del proyecto. La fotografía no documenta la ubicación final de la electrónica externa.</figcaption></figure>
<figure><img src="assets/img/electronica_potencia_perfboard.jpg" alt="Montaje de electrónica y suministro en banco"><figcaption>Montaje de banco conservado como registro del desarrollo.</figcaption></figure>

## 18. Pruebas por realizar

Medir tensión en el extremo del cable durante movimiento simultáneo, comprobar pulsos de 50 Hz, verificar calentamiento y registrar la respuesta de cada servo. Dimensionar fuente y cable con la corriente del modelo real; no se dispone de ese dato en el material recibido.
