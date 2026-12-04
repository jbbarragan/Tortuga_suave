# Prototipo final y entregable

## 25. Configuración final

<figure class="final-prototype"><img src="assets/img/prototipo_final.webp" alt="Tortuga ensamblada con cuatro aletas"><figcaption>Vista general del prototipo ensamblado.</figcaption></figure>

El entregable utiliza **4 servos, 8 válvulas y 4 aletas**. Cada servo mueve un par de válvulas manuales: alimentación N/A y alivio N/C en la referencia de inflado. Las cuatro aletas reciben el mismo PWM y operan en paralelo; en cada una se alimentan juntas la vía central y una lateral. La tercera vía no se usa.

<figure><img src="assets/img/cople_doble_final.webp" alt="Servo montado sobre dos válvulas con acoplamiento mecánico impreso"><figcaption>Mecanismo final aportado por el equipo: un servo acciona el par de válvulas mediante el cople. El arreglo se repite en las cuatro aletas.</figcaption></figure>

El control y la alimentación permanecen fuera del cuerpo. Entran una manguera y un cable multiconductor para PWM, V+ y GND. La ESP32-S3 Super Mini utiliza únicamente GPIO4 para el PWM común. El programa arranca con 5 s de cierre; después alterna **1 s de inflado a 0° y 5 s de cierre/descarga a 90°**. La bomba permanece encendida continuamente mediante alimentación externa. El DRV8833 se retiró porque el retardo observado, descrito por el equipo como saturación de los canales, impedía introducir suficiente presión en un ciclo. No se emplea el sensor de presión ni un paro serie.

La presión de uso reportada es **1.2 bar**. El inventario del proyecto incluye dos bombas; el código final no controla ninguna bomba y no se especifica el cableado individual de ambas. Las dos ESP32-C3 del presupuesto son materiales del proyecto; el controlador final descrito es S3.

## 26–28. Evidencia y resultados

### Aleta armada

<div data-pending-video="assets/video/aleta_armada.mp4"><p><strong>aleta_armada — archivo pendiente de incorporar.</strong> El equipo describe este video como muestra del funcionamiento final de una aleta. No estaba incluido en los archivos recibidos para esta revisión.</p></div>

### Error en el cople

<div data-pending-video="assets/video/error_cople.mp4"><p><strong>error_cople — archivo pendiente de incorporar.</strong> El equipo describe el abombamiento inicial del cople de manguera, aun con refuerzo. No estaba incluido en los archivos recibidos para esta revisión.</p></div>

Las observaciones siguientes proceden del relato de ensayos del equipo; no se presentan como mediciones extraídas de los videos pendientes.

## Observaciones de diseño

A 1.2 bar, las válvulas manuales accionadas por los servos presentan pérdidas considerables. No en todos los casos se consigue inflar simultáneamente la vía central y la lateral necesarias para el empuje. Además, el cople de manguera se infla primero pese al refuerzo, según la observación del equipo atribuida a la distribución de presiones.

Aunque la aleta alcanza la deformación prevista cuando se infla correctamente, **no genera fuerza suficiente para mover el contenido del conjunto**. Se obtuvo actuación de la aleta, pero no se alcanzó el objetivo de propulsar la tortuga con su carga. No se dispone de una fuerza medida en newtons ni de curvas de presión o caudal.

Los moldes y sus canales se desarrollaron por prueba y error. Durante el proyecto no se contó con conocimiento previo de simulación de fluidos; esa herramienta habría sido útil para estudiar los flujos y orientar la geometría de los canales desde una primera etapa. La reconstrucción cinemática de MATLAB no constituye una simulación de fluidos.

El sensor disponible, con límite de medición reportado de 0.4 bar, se descartó frente a los 1.2 bar de la aplicación. El control quedó en lazo abierto mediante temporizaciones, como se muestra en el firmware final de ESP32-S3 Super Mini.

## 29. Alcance de los antecedentes

Los moldes, STL, fotografías de banco, ensayos anteriores y la referencia MATLAB se conservan para explicar el desarrollo. **No describen el entregable final salvo donde se indica expresamente.** Las versiones anteriores de geometría y electrónica no sustituyen la configuración final descrita en esta sección.

[Control final](#/software-rubrica) · [Circuito neumático](#/neumatica) · [Estimación de costos](#/costos).
