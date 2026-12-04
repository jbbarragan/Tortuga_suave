# Conclusiones

## 30. Alcances y limitaciones

El prototipo integra 4 servos y 8 válvulas en cuatro pares. Un PWM común coordina las aletas, con inflado simultáneo de la vía central y una lateral. El ciclo final de 1 s de inflado y 5 s de cierre/descarga actúa únicamente sobre las válvulas. La bomba permanece activa continuamente, sin DRV8833: el retardo observado en las pruebas con ese driver impedía alcanzar presión suficiente en un ciclo.

## Observaciones de diseño

A 1.2 bar, las válvulas manuales accionadas por los servos presentan pérdidas considerables. No en todos los casos se consigue inflar simultáneamente la vía central y la lateral necesarias para el empuje. Además, el cople de manguera se infla primero pese al refuerzo, según la observación del equipo atribuida a la distribución de presiones.

Aunque la aleta alcanza la deformación prevista cuando se infla correctamente, **no genera fuerza suficiente para mover el contenido del conjunto**. Se obtuvo actuación de la aleta, pero no se alcanzó el objetivo de propulsar la tortuga con su carga. No se dispone de una fuerza medida en newtons ni de curvas de presión o caudal.

Los moldes y sus canales se desarrollaron por prueba y error. Durante el proyecto no se contó con conocimiento previo de simulación de fluidos; esa herramienta habría sido útil para estudiar los flujos y orientar la geometría de los canales desde una primera etapa. La reconstrucción cinemática de MATLAB no constituye una simulación de fluidos.

El sensor disponible, con límite de medición reportado de 0.4 bar, se descartó frente a los 1.2 bar de la aplicación. El control quedó en lazo abierto mediante temporizaciones, como se muestra en el firmware final de ESP32-S3 Super Mini.

La siguiente iteración requiere mejorar la estanqueidad de las válvulas y la rigidez del cople de manguera, estudiar el flujo hacia los canales y medir fuerza disponible frente a la carga. La animación del reporte representa la orden simultánea, no demuestra propulsión ni calcula las pérdidas.

## 31. Archivos de la entrega

Se incluyen el [firmware final](Aletas_ESP32S3/Aletas_ESP32S3.ino), [flujo](docs/flujo.svg), [estados](docs/estados.svg), [conexiones eléctricas](docs/electronica.svg), [simulación](simulacion_aletas.html), estimación de costos y archivos de fabricación originales. Los videos finales se identifican como pendientes hasta incorporar sus archivos.
