# Conclusiones

## 30. Lo que cambia en esta versión

El diseño actual emplea cuatro servos, uno por aleta. Cada uno mueve un par de válvulas y las cuatro aletas reciben la misma señal PWM. En el empuje se alimentan simultáneamente la vía central y una lateral; en el retorno ambas descargan. La tercera vía no se utiliza.

La electrónica externa permite concentrar el control y la alimentación en el banco. El cuerpo conserva los servos y el circuito neumático, conectado por una sola manguera y un cable multiconductor. El cople y la alineación mecánica determinan si una señal común produce el comportamiento esperado en todas las aletas.

Las iteraciones de fabricación, modelos y videos documentan el desarrollo. Todavía hace falta medir el movimiento del conjunto, las fugas, el consumo y el efecto del cable y la manguera. La animación explica la secuencia, pero no demuestra capacidad de propulsión.

## 31. Archivos de la entrega

El reporte incluye el [programa de un canal PWM](Aletas_ESP32S3/Aletas_ESP32S3.ino), el [diagrama eléctrico editable](docs/electronica.svg), la [simulación](simulacion_aletas.html), los STL originales y los registros de fabricación y pruebas. La [matriz de criterios](#/evaluacion) separa documentación disponible y comprobaciones pendientes.
