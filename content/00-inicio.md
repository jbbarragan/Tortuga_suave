<div class="eyebrow">IBERO · INTEGRACIÓN MECATRÓNICA · 2026</div>

# Tortuga suave

<p class="lead">Cuatro aletas de silicona. Un mismo movimiento.</p>

<figure class="final-prototype"><img src="assets/img/prototipo_final.webp" alt="Prototipo final de la tortuga suave, con caparazón verde y cuatro aletas blancas"><figcaption>Prototipo final de la tortuga suave. Vista del conjunto ensamblado con su caparazón y las cuatro aletas.</figcaption></figure>

## El proyecto

Construimos aletas de Ecoflex con conductos internos para mover una tortuga mediante aire. El trabajo comenzó con moldes y pruebas de inflado; después se ajustaron las vías y el accionamiento de las válvulas. Este reporte reúne esa evolución, los archivos de fabricación y el control de la configuración actual.

| Configuración actual | Implementación |
|---|---|
| Aletas y accionamiento | Cuatro aletas, cuatro servos físicos: uno por aleta |
| Orden de movimiento | Una señal PWM compartida; las cuatro aletas actúan a la vez |
| Inflado | Vía central y una lateral se alimentan simultáneamente |
| Vía restante | La otra lateral queda sin conexión al suministro y sin uso |
| Control externo | ESP32 y electrónica de alimentación fuera del cuerpo |
| Entrada al cuerpo | Una manguera de aire y un cable con PWM, alimentación y tierra común |

Los 4 servos accionan 8 válvulas mediante coples: alimentación N/A y alivio N/C por cada par. La salida de alimentación se divide hacia las dos vías activas de su aleta. Durante el empuje entra aire a ambas; en el retorno se descarga ese mismo circuito. No hay una secuencia independiente por vía ni desfase entre aletas.

[Abrir simulación](#/simulacion) · [Ver conexiones](#/neumatica) · [Descargar programa ESP32](Aletas_ESP32S3/Aletas_ESP32S3.ino)

## Equipo

Joshua Abdiel Barragán Guardado · José Martín Santoyo Espinoza · Alfredo José Mérida López.

## Qué contiene el reporte

Las fotografías y videos documentan las pruebas de fabricación y el banco neumático. Los STL y el proyecto 3MF conservan las geometrías recibidas. La reconstrucción en MATLAB se presenta como referencia biomecánica; la simulación interactiva muestra la lógica de mando de esta versión.

La decisión de usar cuatro servos, PWM común y electrónica externa corresponde a la configuración indicada por el equipo. No se presentan como resultados medidos la fuerza de empuje, velocidad de nado, presión en cámara ni consumo. El código final fija 1 s de inflado y 5 s de cierre/descarga, después de una espera inicial de 5 s. A 1.2 bar se reportaron fugas y fuerza insuficiente para mover el contenido del conjunto. [Ver resultados finales](#/resultados) y [estimación de costos](#/costos).

## De los moldes al movimiento

Las primeras pruebas mostraron problemas de unión entre vaciados y abombamientos locales. Los insertos posteriores forman tres conductos longitudinales. En la configuración actual se utilizan dos de ellos a la vez; el tercero se conserva en la geometría, pero no interviene en el ciclo.

La siguiente comprobación es física: registrar si las cuatro aletas responden de manera uniforme con el mismo pulso y suministro. Una orden común sincroniza el mando; las diferencias de montaje, fugas o rigidez pueden cambiar la respuesta de cada aleta.

**Decisión final de bombeo:** bomba encendida continuamente con alimentación externa. El DRV8833 se descartó por el retardo de actuación observado; el firmware solo gobierna las válvulas mediante el PWM común.

## Objetivo y decisiones de diseño

Desarrollar una tortuga de cuatro aletas de Ecoflex cuya deformación neumática produzca movimiento. El trabajo enlaza la referencia biomecánica, la fabricación por prueba y error y un control común para las cuatro aletas.

Se conservó la geometría de tres vías, utilizando dos simultáneamente en el entregable. El cople doble reduce el accionamiento a un servo por aleta; la electrónica externa concentra el mando y la alimentación fuera del cuerpo. Esta decisión exige resolver la sujeción del cable y la manguera y considerar su efecto sobre el movimiento.

![Disposición funcional del conjunto](docs/disposicion.svg)

A continuación se presentan los fundamentos y el modelo cinemático; después, las iteraciones que llevaron a la geometría final, el control implementado y los resultados del conjunto.
