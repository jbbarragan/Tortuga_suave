# Integración y pruebas

## 25. Prototipo final

<figure class="final-prototype"><img src="assets/img/prototipo_final.webp" alt="Prototipo final ensamblado de la tortuga suave, con caparazón verde y cuatro aletas blancas"><figcaption>Prototipo final proporcionado por el equipo: caparazón, cuerpo y cuatro aletas ensambladas.</figcaption></figure>

La fotografía documenta el conjunto final. Las pruebas de movimiento y las mediciones se registran por separado.

El cuerpo recibe una manguera y un cable. La manguera se reparte entre los cuatro conjuntos de válvulas; el cable lleva PWM, alimentación de servos y tierra. La ESP32 y la electrónica de alimentación están fuera. Cada servo mueve las dos válvulas de su aleta.

<figure><img src="assets/img/banco_dos_aletas_acumulador.jpg" alt="Banco neumático previo"><figcaption>Banco de desarrollo. Esta imagen se conserva como antecedente, no como prueba del montaje final con cuatro aletas.</figcaption></figure>
<figure><img src="assets/img/multiple_neumatico_v1.jpg" alt="Múltiple neumático de desarrollo"><figcaption>Múltiple utilizado durante el desarrollo.</figcaption></figure>

## 26–28. Comprobaciones de integración

| Ensayo | Qué observar | Estado |
|---|---|---|
| Orden común, sin presión | Los cuatro servos alcanzan las mismas posiciones funcionales | Por registrar en hardware |
| Empuje | Central y lateral se inflan juntas en cada aleta | Por registrar en hardware |
| Alivio | Ambas vías activas descargan; la tercera no se presuriza | Por registrar en hardware |
| Paro serie | Se detiene la repetición y se ordena alivio | Implementado en código; ensayo físico pendiente |
| Movimiento completo | Respuesta de las cuatro aletas con cable y manguera instalados | Sin resultados cuantitativos adjuntos |

## 29. Evolución

Las primeras versiones se centran en fabricar conductos continuos y evitar fallas de unión entre vaciados. La decisión actual simplifica el mando: cuatro mecanismos reciben una orden común. Las fotografías y videos previos siguen disponibles en [Iteraciones](#/iteraciones).

Se retiran las afirmaciones de diez servos, seis canales PWM, segunda bomba y aumento de escala como características del montaje actual: no forman parte de la configuración confirmada para esta entrega. La cantidad y prestaciones del suministro externo deben registrarse en la documentación del banco real.
