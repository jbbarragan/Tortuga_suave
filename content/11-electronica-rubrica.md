# 3. Electrónica

<figure style="max-width:620px"><img src="assets/img/electronica_placa_2pisos.jpg" alt="Placa perforada de dos pisos con ESP32, cuatro módulos HX711, una placa pequeña, capacitores y borneras azules"><figcaption>Vista previa de la electrónica: placa de dos pisos sobre separadores metálicos. Piso superior con ESP32, cuatro módulos HX711, una placa pequeña con headers, capacitores y borneras; piso inferior con borneras y resistencias.</figcaption></figure>

## 13. Diagrama de bloques electrónico

![Bloques de alimentación y control](docs/electronica.svg)

El diagrama diferencia lógica, potencia y carga; es una arquitectura funcional, no un circuito listo para fabricar. La segunda bomba es un cambio reportado. Su modelo, tensión, corriente, driver, protección, conexión neumática y señal de mando no están documentados. El firmware adjunto solo tiene una salida de bomba: no se asignan pines nuevos sin definir el hardware real.

## 14. Lista de materiales electrónicos

| Elemento | Cantidad | Especificación conocida | Por confirmar |
|---|---|---|---|
| ESP32-S3 | 1 | Controlador objetivo del firmware | Modelo exacto de placa y pinout |
| Servomotores | 6 implementados / 10 previstos | PWM 50 Hz, pulsos calibrables | Modelo, tensión, par y corriente |
| Bomba original | 1 | 1.2 bar reportados por el equipo | Modelo, tensión, corriente y curva |
| Segunda bomba | 1 añadida | Cambio de suministro reportado | Todas las características y conexión |
| Etapa de potencia de bomba | Por definir en montaje final | Señales IN1/IN2 en código anterior | Parte, corriente y disipación |
| Escape normalmente abierto | 1 en arquitectura anterior | Actuación VENT por driver | Modelo, tensión y montaje V3 |
| MOSFET y diodo de escape | 1 conjunto en diseño anterior | Bobina separada del GPIO | Referencias y dimensionamiento |
| START / STOP | 1 de cada uno | START NO, STOP NC a GND | Referencias físicas |
| Alimentación / regulación / protección | Según consumo final | Ramas lógica, servos y bombas | Tensiones, corriente total, fusibles y conectores |

No se propone una lista de compra con números de parte supuestos. Completar proveedor y referencia en [materiales](registros/materiales.csv).

## 15. Esquemático completo y editable

**Pendiente de incorporar:** no hay un archivo KiCad/EasyEDA u otro esquemático editable en el paquete recibido. El esquema final debe reflejar las dos bombas, sus drivers, alimentación y protección, conectores numerados, tierra común de señales cuando proceda y las seis/diez salidas realmente implementadas. Un diagrama de bloques no demuestra cumplimiento de este punto.

### Mapa del firmware anterior

| Función | GPIO | Conexión lógica |
|---|---|---|
| T1, P1, D1, T2, P2, D2 | 1, 2, 4, 5, 6, 7 | Señal PWM a servos; potencia desde su alimentación |
| IN1 / IN2 | 8 / 9 | Entradas del driver de una bomba |
| VENT | 10 | Driver de escape; HIGH solicita cierre |
| STOP | 11 | Contacto NC a GND, INPUT_PULLUP; HIGH detiene |
| START | 12 | Contacto NO a GND, INPUT_PULLUP |

## 16. Diseño de tarjeta y archivos de fabricación

**No adjuntos:** PCB editable, disposición de componentes, Gerber, taladros y vistas de cobre. Si el montaje real es en protoboard o placa perforada, debe documentarse así, sin llamarlo PCB fabricada. Vincular cada entrega al esquemático y revisión del sistema mediante el manifiesto de archivos.

## 17. Manufactura y montaje electrónico

No hay evidencia identificada de soldadura o tarjeta terminada. Incorporar fotografías de ambas caras, conectores, alimentación y drivers; registrar revisión, procedimiento, inspección de soldaduras, continuidad, correcciones y responsable en [fabricación](registros/fabricacion.csv).

**Evidencia fotográfica de la tarjeta.** Tarjeta de potencia y control armada sobre placa perforada de 10 × 15 cm: ESP32 en headers, relé SUN HOLD RAS-1220M (bobina 12 V), módulo HX711, módulo reductor tipo step-down con disipadores, borneras de tornillo, capacitores electrolíticos y cableado de potencia. A la derecha, la bomba de diafragma con motor DC y manguera azul.

<figure style="max-width:520px"><img src="assets/img/electronica_potencia_perfboard.jpg" alt="Placa perforada verde con ESP32, relé naranja, módulo HX711, reductor de voltaje y bomba de diafragma"><figcaption>Tarjeta de potencia y control en placa perforada, reductor de voltaje y bomba.</figcaption></figure>

## 18. Pruebas electrónicas por bloques

| Bloque | Procedimiento propuesto | Resultado esperado | Estado |
|---|---|---|---|
| Alimentación | Medir cada rama en reposo y al accionar cargas | Dentro de especificación de los componentes seleccionados | Sin medición |
| PWM / servos | Verificar periodo y pulsos; calibrar válvula sin presión | 50 Hz y posiciones físicas correctas | Implementación en código; prueba pendiente |
| Bomba 1 y bomba 2 | Ensayar por separado y juntas; medir corriente y tensión | Sin reinicio ni caída fuera de especificación | Pendiente |
| Escape | Comprobar apertura/cierre y descarga del colector | Correspondencia entre VENT y paso real | Pendiente |
| STOP | Abrir contacto y desconectar su cable | Bomba comandada OFF; inspeccionar presión residual | Pendiente |

Registrar instrumento, unidades, valor esperado, valor medido, conformidad y archivo de evidencia en [pruebas](registros/pruebas.csv). La aceptación debe fijarse antes del ensayo según los componentes reales.
