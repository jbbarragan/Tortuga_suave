# Iteraciones, fallos y aprendizajes

> Antecedentes y ensayos de desarrollo. Esta sección no define el entregable final; la configuración vigente y los resultados están en [Prototipo final](#/integracion-rubrica).


<p class="lead">Documentar lo que no funcionó es parte del resultado. La primera aleta falló por dos decisiones de fabricación, y de esas fallas salió el diseño actual.</p>

## Iteración 1: primera aleta

La primera aleta se coló en un molde impreso en 3D y se probó en un banco neumático.

<div class="grid2">
<figure><img src="Fallos_aprendizajes/aleta_fallida1.jpg" alt="Aleta de silicón translúcido sobre su molde impreso naranja"><figcaption>La aleta de la primera iteración sobre su molde.</figcaption></figure>
<figure><img src="Fallos_aprendizajes/molde_cubos.jpg" alt="Aleta translúcida y las dos mitades del molde negro, una con hileras de cubos"><figcaption>Molde con hileras de cubos y la aleta que produjo.</figcaption></figure>
</div>

### Evidencia: la prueba en video

El video muestra la aleta conectada con manguera al banco neumático (regulador con manómetro y electroválvula). Se grabó con audio y se le **quitó el sonido** para publicarlo como evidencia.

<figure style="max-width:380px">
<video controls muted playsinline preload="metadata" src="assets/video/prueba_aleta_1_sin_audio.mp4"></video>
<figcaption>Prueba de la primera aleta (sin audio, 1 min). En lugar de una flexión controlada se ven abombamientos locales cuando entra el aire.</figcaption>
</figure>

La descripción del video es una lectura de lo que se ve en él. Si recuerdas con exactitud la presión usada y en qué punto falló la aleta, agrégalo aquí para dejar el registro completo.

## Problema 1: adherencia entre dos vaciados

Para formar las vías de aire la aleta se hizo en **dos vaciados**: una primera capa de silicón y una segunda sobre ella. La interfaz entre ambas quedó como una costura débil: ahí quedaban las vías, y la unión no resistía la presión.

<figure style="max-width:460px">
<img src="Fallos_aprendizajes/error_vias_2vaciados.jpg" alt="Extremo de la aleta con tres orificios circulares de las vías, atravesado por la línea de unión de los dos vaciados">
<figcaption>Extremo de la aleta: se ven las tres vías y la línea donde se unen los dos vaciados.</figcaption>
</figure>

**Por qué pasa.** El silicón curado casi no se adhiere a silicón curado: la segunda capa se "apoya" sobre la primera sin formar un enlace tan fuerte como el del material continuo. Funciona mejor cuando la segunda capa se vierte con la primera todavía pegajosa (curado parcial), o con un adhesivo de silicón, y aun así sigue siendo el punto débil.

**Qué se decidió.** Pasar a un diseño donde las vías se forman con un **inserto** (los pernos impresos del [prototipo actual](#/prototipo)) y la aleta se cuela de una sola pieza, para que el silicón sea continuo alrededor de cada vía.

## Problema 2: los cubos limitaban el movimiento

El primer molde tenía hileras de **cubos** para formar cámaras en la aleta. Los cubos dejaban paredes entre cámaras que **rigidizaban** el cuerpo y **limitaban el movimiento**: la aleta no se doblaba en el eje deseado al inflar.

**Qué se decidió.** Eliminar las cámaras de cubos y usar **vías continuas, largas y con posiciones desfasadas** entre sí, de modo que cada vía flexione la aleta en una dirección concreta ([sección 05](#/prototipo)).

## Intento 2: molde con hileras de cubos y vaciado en una pieza

El segundo intento usó un molde impreso en negro con tres hileras de cubos que forman ventanas (cámaras) en la aleta, tres orificios de fijación y canales en la base. Se coló silicón en el molde y se desmoldó la aleta con las ventanas marcadas.

<div class="grid3">
<figure><img src="assets/img/molde_intento2_cubos.jpg" alt="Molde negro impreso con tres hileras de cubos sostenido en la mano"><figcaption>Molde del intento 2: tres hileras de cubos y canales de entrada.</figcaption></figure><figure><img src="assets/img/molde_intento2_vaciado_1.jpg" alt="Molde con silicón gris curado mostrando las ventanas de los cubos"><figcaption>Primer vaciado en el molde del intento 2; se ven burbujas atrapadas y rebabas.</figcaption></figure><figure><img src="assets/img/aleta_intento2_vaciada.jpg" alt="Aleta de silicón translúcido con tres columnas de ventanas rectangulares"><figcaption>Aleta desmoldada del intento 2: tres columnas de ventanas.</figcaption></figure>
</div>

**Observaciones (de las fotografías).** El silicón del primer vaciado muestra burbujas pequeñas y rebaba en el borde del molde; las ventanas dejan paredes entre celdas, consistente con el problema de rigidez descrito arriba.

## Intento 3: insertos diagonales

El tercer intento abandonó las celdas de cubos y colocó tres varillas azules impresas, en disposición diagonal, dentro del molde para formar vías continuas. La aleta anterior (en blanco, sobre la mesa) sirve de referencia de contorno.

<figure style="max-width:360px"><img src="assets/img/molde_intento3_insertos_diagonales.jpg" alt="Molde negro con tres insertos azules en diagonal y una aleta blanca al fondo"><figcaption>Intento 3: tres insertos azules en diagonal dentro del molde; extremos negros salen por la base.</figcaption></figure>

## Aleta inflada: flexión con la vía central

<figure style="max-width:520px"><img src="assets/img/aleta_inflado_central.jpg" alt="Mano sosteniendo una aleta de silicón curvada en forma de gancho"><figcaption>Aleta curvada al inflar la vía central; se observa una flexión marcada en arco.</figcaption></figure>

La flexión en arco confirma que una vía continua puede doblar la aleta.

## Resumen de aprendizajes

| Qué falló | Causa | Decisión de diseño |
|---|---|---|
| Vías que se despegaban a presión | Dos vaciados: la unión silicón–silicón era débil | Colada en una sola pieza con inserto formador de vías |
| La aleta no flexionaba | Cubos que rigidizaban y repartían el aire en celdas | Vías continuas, desfasadas, sin cámaras de cubos |
| Prueba solo con un banco fijo | Electroválvulas y regulador de laboratorio, sin secuencia | Electrónica propia con válvulas de servo y secuencia automática ([sección 06](#/neumatica)) |


## Observaciones de diseño

A 1.2 bar, las válvulas manuales accionadas por los servos presentan pérdidas considerables. No en todos los casos se consigue inflar simultáneamente la vía central y la lateral necesarias para el empuje. Además, el cople de manguera se infla primero pese al refuerzo, según la observación del equipo atribuida a la distribución de presiones.

Aunque la aleta alcanza la deformación prevista cuando se infla correctamente, **no genera fuerza suficiente para mover el contenido del conjunto**. Se obtuvo actuación de la aleta, pero no se alcanzó el objetivo de propulsar la tortuga con su carga. No se dispone de una fuerza medida en newtons ni de curvas de presión o caudal.

Los moldes y sus canales se desarrollaron por prueba y error. Durante el proyecto no se contó con conocimiento previo de simulación de fluidos; esa herramienta habría sido útil para estudiar los flujos y orientar la geometría de los canales desde una primera etapa. La reconstrucción cinemática de MATLAB no constituye una simulación de fluidos.

El sensor disponible, con límite de medición reportado de 0.4 bar, se descartó frente a los 1.2 bar de la aplicación. El control quedó en lazo abierto mediante temporizaciones, como se muestra en el firmware final de ESP32-S3 Super Mini.

## Accionamiento de bomba descartado

El DRV8833 se utilizó en pruebas previas. El equipo observó un retardo, descrito como saturación de los canales, que impedía introducir suficiente presión durante un ciclo. En el entregable final se retiró y la bomba permanece activa continuamente; la ESP32 solo temporiza los servos.
