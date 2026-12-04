# Iteraciones, fallos y aprendizajes

> Antecedentes y ensayos de desarrollo. Esta sección no define el entregable final; la configuración vigente y los resultados están en [Prototipo final](#/resultados).


<p class="lead">El desarrollo incluyó una primera prueba de movimiento multieje y ensayos posteriores de fabricación. Se distinguen esos antecedentes del modelo final de la aleta.</p>

## Primera iteración: movimiento en todos los ejes

<figure><img src="assets/img/inserto_impreso_azul.jpg" alt="Inserto azul cilíndrico de la primera iteración"><figcaption>Primera iteración del proyecto. Este inserto no corresponde al modelo final de la aleta.</figcaption></figure>

Esta primera iteración mostró que se podían generar movimientos en todos los ejes al variar la presión ingresada en cada vía. Fue una prueba del principio de actuación: la combinación de vías y presiones cambiaba la dirección del movimiento. Esa observación no equivale a medir fuerza de propulsión ni a demostrar que la tortuga completa pudiera desplazarse con carga.

## Ensayos previos de fabricación

Las pruebas de vaciado y de formación de canales se conservan como antecedentes. La fotografía de la aleta sobre el molde naranja se trasladó a [Modelo final](#/prototipo), conforme a la identificación del equipo; no se utiliza como evidencia de una aleta fallida.

<figure><img src="Fallos_aprendizajes/molde_cubos.jpg" alt="Molde previo con hileras de cubos"><figcaption>Ensayo previo de fabricación con cámaras formadas por cubos.</figcaption></figure>

### Evidencia: video de un ensayo previo

El video muestra la aleta conectada con manguera al banco neumático (regulador con manómetro y electroválvula). Se grabó con audio y se le **quitó el sonido** para publicarlo como evidencia.

<figure style="max-width:380px">
<video controls muted playsinline preload="metadata" src="assets/video/prueba_aleta_1_sin_audio.mp4"></video>
<figcaption>Ensayo previo de aleta (sin audio, 1 min). En lugar de una flexión controlada se ven abombamientos locales cuando entra el aire.</figcaption>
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

Un molde de los ensayos previos tenía hileras de **cubos** para formar cámaras en la aleta. Los cubos dejaban paredes entre cámaras que **rigidizaban** el cuerpo y **limitaban el movimiento**: la aleta no se doblaba en el eje deseado al inflar.

**Qué se decidió.** Eliminar las cámaras de cubos y usar **vías continuas, largas y con posiciones desfasadas** entre sí, de modo que cada vía flexione la aleta en una dirección concreta ([Geometría y fabricación](#/prototipo)).

## Ensayo con cubos: molde con hileras de cubos y vaciado en una pieza

Este ensayo usó un molde impreso en negro con tres hileras de cubos que forman ventanas (cámaras) en la aleta, tres orificios de fijación y canales en la base. Se coló silicón en el molde y se desmoldó la aleta con las ventanas marcadas.

<div class="grid3">
<figure><img src="assets/img/molde_intento2_cubos.jpg" alt="Molde negro impreso con tres hileras de cubos sostenido en la mano"><figcaption>Molde del ensayo con cubos: tres hileras de cubos y canales de entrada.</figcaption></figure><figure><img src="assets/img/molde_intento2_vaciado_1.jpg" alt="Molde con silicón gris curado mostrando las ventanas de los cubos"><figcaption>Primer vaciado en el molde con cubos; se ven burbujas atrapadas y rebabas.</figcaption></figure><figure><img src="assets/img/aleta_intento2_vaciada.jpg" alt="Aleta de silicón translúcido con tres columnas de ventanas rectangulares"><figcaption>Aleta del ensayo con cubos: tres columnas de ventanas.</figcaption></figure>
</div>

**Observaciones (de las fotografías).** El silicón del primer vaciado muestra burbujas pequeñas y rebaba en el borde del molde; las ventanas dejan paredes entre celdas, consistente con el problema de rigidez descrito arriba.

## Ensayo con vías continuas: insertos diagonales

Este ensayo abandonó las celdas de cubos y colocó tres varillas azules impresas, en disposición diagonal, dentro del molde para formar vías continuas. La aleta anterior (en blanco, sobre la mesa) sirve de referencia de contorno.

<figure style="max-width:360px"><img src="assets/img/molde_intento3_insertos_diagonales.jpg" alt="Molde negro con tres insertos azules en diagonal y una aleta blanca al fondo"><figcaption>Ensayo con vías continuas: tres insertos azules en diagonal dentro del molde; extremos negros salen por la base.</figcaption></figure>

## Aleta inflada: flexión con la vía central

<figure style="max-width:520px"><img src="assets/img/aleta_inflado_central.jpg" alt="Mano sosteniendo una aleta de silicón curvada en forma de gancho"><figcaption>Aleta curvada al inflar la vía central; se observa una flexión marcada en arco.</figcaption></figure>

La flexión en arco confirma que una vía continua puede doblar la aleta.

## Resumen de aprendizajes

| Qué falló | Causa | Decisión de diseño |
|---|---|---|
| Vías que se despegaban a presión | Dos vaciados: la unión silicón–silicón era débil | Colada en una sola pieza con inserto formador de vías |
| La aleta no flexionaba | Cubos que rigidizaban y repartían el aire en celdas | Vías continuas, desfasadas, sin cámaras de cubos |
| Prueba solo con un banco fijo | Electroválvulas y regulador de laboratorio, sin secuencia | Electrónica propia con válvulas de servo y secuencia automática ([Control](#/neumatica)) |


## Electrónica planteada y no concluida

Se planteó y comenzó a armar una electrónica propia, pero **ese montaje nunca se concluyó ni se probó**. Las fotografías siguientes documentan únicamente el avance de armado; no acreditan funcionamiento eléctrico ni corresponden a la electrónica del entregable final.

<figure><img src="assets/img/electronica_placa_2pisos.jpg" alt="Montaje electrónico inconcluso de dos niveles"><figcaption>Electrónica planteada y parcialmente armada. El montaje no se concluyó ni se probó.</figcaption></figure>
<figure><img src="assets/img/electronica_potencia_perfboard.jpg" alt="Placa perforada del montaje electrónico inconcluso"><figcaption>Avance de armado sobre placa perforada, conservado como aprendizaje. No es evidencia de una electrónica funcional.</figcaption></figure>

Se descartaron los sensores y otros elementos de ese planteamiento al simplificar el sistema final. En particular, el sensor de presión disponible tenía un límite de medición reportado de 0.4 bar frente a los 1.2 bar de la aplicación: no podía proporcionar la medición requerida y su utilidad se habría reducido a presencia de presión. No se considera apto para conectarlo a 1.2 bar sin conocer su tolerancia de sobrepresión. El control final recurrió a tiempos fijos, sin realimentación de presión.

### Accionamiento de bomba descartado

Por separado, durante las pruebas del accionamiento con DRV8833 el equipo observó un retardo, descrito como saturación de los canales, que impedía introducir suficiente presión en un ciclo. Esa observación no implica que se haya probado la placa inconclusa de las fotografías. En la configuración final se retiró el driver y se mantuvo la bomba encendida continuamente; la ESP32 solo temporiza los servos.

### Aprendizaje de diseño

Los moldes y canales se desarrollaron por prueba y error. No se contaba con conocimiento previo de simulación de fluidos; esa herramienta habría sido útil para estudiar los flujos y orientar los canales desde una primera etapa. El modelo cinemático de MATLAB no sustituye ese análisis. Estos ensayos condujeron a la geometría que se presenta a continuación.

## Último error encontrado: abombamiento del cople

<div data-pending-video="assets/video/error_cople.mp4"><p><strong>error_cople — archivo pendiente de incorporar.</strong> Registro del abombamiento del cople de manguera pese al refuerzo.</p></div>

Durante el inflado, el cople de manguera tiende a expandirse antes que la aleta. El equipo atribuye este comportamiento a la distribución de presiones; se conserva como el último error observado y como punto de mejora del circuito neumático.
