# 1. Concepto y definición

## 1. Problema, objetivos y requisitos

Se requiere una tortuga robótica con aletas flexibles que transforme órdenes eléctricas en deformaciones neumáticas repetibles. El problema de integración es obtener movimiento útil con el peso del cuerpo, las válvulas y la alimentación, manteniendo vías estancas y una fabricación reproducible.

**Objetivo general:** desarrollar e integrar aletas de Ecoflex con vías internas y control secuencial. **Objetivos específicos:** fabricar aletas sin la unión débil de dos vaciados; generar la secuencia T → descarga T → D+P → descarga P → descarga D; documentar carga, deformación y consumo; permitir inicio y paro controlados.

| Requisito | Criterio de verificación | Situación |
|---|---|---|
| Tres vías por aleta delantera | Accionar T, P y D individualmente y combinados | Diseño y código disponibles; medición pendiente |
| Soportar el peso del conjunto | Registrar masa total y desplazamiento bajo esa carga | Aletas +30 % reportadas; capacidad sin cuantificar |
| Inflado multicanal | Comparar presión y tiempo con 1 y 2 bombas | Segunda bomba incorporada según el equipo |
| Inicio y paro | START/STOP y s/x producen las acciones esperadas | Implementado en firmware anterior; ensayo físico pendiente |
| Reproducibilidad | CAD, planos, parámetros, firmware y evidencia con versión común | Entrega parcial: ver matriz |

Restricciones: moldes e insertos rígidos impresos en PLA/PETG; geometría de tres vías; seis servos implementados frente a diez previstos para cuatro aletas; presupuesto de masa y energía aún por medir. Los 1.2 bar identifican la bomba original según el equipo, no una presión medida en cámara ni una presión admisible del Ecoflex.

## 2. Bocetos de la solución

![Boceto de disposición](docs/disposicion.svg)

Boceto conceptual, no a escala: cuerpo central, dos aletas anteriores de tres vías y dos posteriores previstas de dos vías. Las bombas se muestran en el cuerpo solo como propuesta de disposición; no se dispone de una fotografía que confirme su ubicación real. La sección triangular de vías y el acople se ilustran en [geometría](#/prototipo).

## 3. Alternativas y selección

| Decisión | Alternativas consideradas | Selección y fundamento | Límite de la evidencia |
|---|---|---|---|
| Fabricación | Dos vaciados / colada con inserto | Colada continua para eliminar la interfaz débil observada | Falla inicial fotografiada |
| Vías | Celdas cúbicas / vías longitudinales desfasadas | Vías para orientar deformación y reducir restricciones locales | Ensayo comparativo cuantitativo pendiente |
| Accionamiento | Solenoide por vía / válvula con servo | Servo para regular apertura; peso y consumo motivaron la decisión | No hay comparación medida de masa o caudal |
| Suministro | Una bomba / dos bombas | Dos bombas tras pérdida de capacidad al abrir varios canales | Cambio reportado, sin curva presión–caudal |
| Tamaño | Escala base / escala 1.30 | +30 % lineal para buscar soporte del peso conservando diseño | No demuestra por sí solo mayor carga útil |

## 4. Arquitectura general

![Relación entre subsistemas](docs/arquitectura.svg)

El software genera órdenes, la electrónica acciona válvulas y bombas, la neumática presuriza las vías y la mecánica transforma presión en deformación. No existe realimentación de presión o posición implementada en el firmware adjunto. La cinemática MATLAB es una referencia independiente, no una medición del robot.
