# Concepto y requisitos

## 1. Objetivo

Desarrollar una tortuga con cuatro aletas de Ecoflex accionadas neumáticamente. Las cuatro deben ejecutar la misma secuencia: inflar juntas la vía central y una lateral de cada aleta, y después descargar ambas.

El montaje utiliza un servo por aleta, dos válvulas acopladas por servo y un PWM común. La tercera vía de cada aleta queda sin uso. La electrónica permanece fuera del cuerpo, conectado por una manguera y un cable multiconductor.

## 2. Disposición

![Disposición funcional](docs/disposicion.svg)

El esquema representa la decisión de montaje del equipo; no asigna medidas ni simula flotabilidad. Los archivos de moldes se consultan en [Geometría](#/prototipo).

## 3. Decisiones de diseño

Se conserva la geometría de tres vías y se simplifica el accionamiento usando dos juntas. El cople permite controlar alimentación y alivio con un solo servo. La señal común evita tener que programar cuatro secuencias; exige alinear los mecanismos para que respondan igual.

Llevar el control y la alimentación fuera del cuerpo cambia la integración: hay que resolver el paso del cable y la manguera, su sujeción y su efecto sobre el movimiento. No se asigna una reducción de masa ni una autonomía que no se hayan medido.

## 4. Arquitectura

[Diagrama neumático](#/neumatica) · [Diagrama eléctrico](#/electronica-rubrica) · [Código](#/software-rubrica).

El control es de lazo abierto. El sensor de presión se descartó por su límite reportado de 0.4 bar frente a 1.2 bar de uso. Se utilizan temporizaciones; no se mide presión ni posición durante el ciclo.
