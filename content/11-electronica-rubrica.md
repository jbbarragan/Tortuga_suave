# Electrónica y conexiones finales

## 13. Diagrama de alimentación y control

![Diagrama eléctrico funcional final](docs/electronica.svg)

La ESP32-S3 Super Mini y las fuentes permanecen fuera del cuerpo. Un cable multiconductor lleva PWM, alimentación de servos y GND hacia los 4 servos; una manguera lleva aire al distribuidor de las 8 válvulas.

| Conexión final | Destino / función |
|---|---|
| GPIO4 | Señal PWM compartida por S1, S2, S3 y S4; 50 Hz, 14 bits |
| Fuente regulada de servos, V+ | Alimentación de los 4 servos en paralelo, según tensión de cada modelo |
| GND de fuente de servos | Retornos de los 4 servos y GND de ESP32 |
| Alimentación externa de bomba | Bomba encendida continuamente durante el ensayo |
| GPIO5 y GPIO6 | Sin uso en el firmware final |

**El GPIO transmite señal, no alimenta los motores.** La bomba no depende de una salida de la ESP32 y permanece activa tanto durante el inflado como durante el cierre de las válvulas. El inventario incluye dos bombas; no se proporcionó el cableado individual de ambas ni se presupone un arreglo serie/paralelo.

## 14–16. Componentes y alcance

| Elemento | Cantidad / alcance |
|---|---|
| Controlador final | ESP32-S3 Super Mini, externa |
| Servos | 4, uno por aleta; la fotografía muestra un Steren MOT-135 |
| Válvulas manuales | 8: cuatro de alimentación N/A y cuatro de alivio N/C |
| Fuente de servos | Externa; dimensionada para la demanda simultánea de los 4 servos |
| Bomba | Alimentación externa continua, independiente del PWM |
| DRV8833 | Descartado; no pertenece al entregable final |
| Sensor de presión | Descartado; no participa en el control final |

El esquema es funcional y editable; no sustituye un PCB ni un plano de fabricación. La etiqueta del servo fotografiado indica 4.5–6 Vcc; verificar la tensión admisible en las cuatro unidades y la corriente de su fuente.

## Motivo para retirar el DRV8833

En las pruebas, el equipo observó un retardo de actuación asociado al accionamiento con DRV8833, descrito como saturación de los canales. La bomba no alcanzaba a introducir presión suficiente dentro de un ciclo. Por ello se retiró el driver y se decidió mantener la bomba activa en todo momento, temporizando únicamente las válvulas. Esta explicación recoge la observación experimental; no se dispone de trazas eléctricas que aíslen la causa del retardo.

## 17. Fotografías del desarrollo previo

<figure><img src="assets/img/electronica_placa_2pisos.jpg" alt="Electrónica de una etapa previa"><figcaption>Montaje previo; los componentes presentes no definen el circuito final.</figcaption></figure>
<figure><img src="assets/img/electronica_potencia_perfboard.jpg" alt="Montaje electrónico de banco"><figcaption>Ensayo de banco conservado como antecedente, anterior a la decisión de alimentar continuamente la bomba.</figcaption></figure>

## 18. Comprobaciones pendientes

Registrar corriente simultánea, caída de tensión, calentamiento y pulsos reales; documentar la alimentación externa continua de bomba. La revisión del reporte no sustituye una prueba eléctrica del montaje.
