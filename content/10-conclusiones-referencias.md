# Conclusiones, trabajo futuro y referencias

La primera iteración permitió observar movimientos en todos los ejes al variar la presión de cada vía. El desarrollo posterior llevó a la aleta final sobre molde naranja y al accionamiento simultáneo de las cuatro aletas mediante 4 servos y 8 válvulas.

Se logró la deformación de la aleta, pero no fuerza suficiente para desplazar el contenido del conjunto. Las pérdidas en las válvulas y el abombamiento del cople a 1.2 bar limitaron el inflado simultáneo de los canales. Por ello, el resultado se presenta como un prototipo de actuación con limitaciones de propulsión, sin atribuirle capacidad de nado demostrada.

La electrónica inicialmente planteada quedó inconclusa y sin probar. El sistema final simplificó el control: sin sensor de presión, sin DRV8833 y con bomba continuamente activa. La ESP32-S3 mantiene un ciclo de válvulas de 1 s de inflado y 5 s de cierre/descarga, tras 5 s iniciales de espera.

## Trabajo futuro

Mejorar la estanqueidad de las válvulas y la rigidez del cople, estudiar los flujos de los canales y medir la fuerza disponible frente a una carga definida. También hace falta registrar corriente simultánea, caída de tensión y respuesta de las cuatro aletas. La simulación de fluidos podría orientar nuevas geometrías; la animación actual solo explica el mando.

Queda pendiente incorporar el CAD del cople doble con cotas, los videos finales y los resultados cuantitativos. Los archivos originales de geometría se conservan como antecedentes; su correspondencia exacta con la pieza final debe confirmarse antes de reproducirla.

## Referencias

1. van der Geest, N., Garcia, L., Nates, R., Godoy, D. A. *New insight into the swimming kinematics of wild Green sea turtles (Chelonia mydas).* Scientific Reports 12, 18151 (2022). doi:10.1038/s41598-022-21459-y
2. van der Geest, N., Garcia, L., Borret, F., Nates, R., Gonzalez, A. *Soft-robotic green sea turtle (Chelonia mydas) developed to replace animal experimentation provides new insight into their propulsive strategies.* Scientific Reports 13, 11983 (2023). doi:10.1038/s41598-023-37904-5
3. Rus, D., Tolley, M. T. *Design, fabrication and control of soft robots.* Nature 521, 467–475 (2015).
4. Ilievski, F., Mazzeo, A. D., Shepherd, R. F., Chen, X., Whitesides, G. M. *Soft robotics for chemists.* Angewandte Chemie International Edition 50, 1890–1895 (2011).
5. Mosadegh, B. et al. *Pneumatic networks for soft robotics that actuate rapidly.* Advanced Functional Materials 24, 2163–2170 (2014).
6. Polygerinos, P. et al. *Soft robotics: review of fluid-driven intrinsically soft devices; manufacturing, sensing, control, and applications in human-robot interaction.* Advanced Engineering Materials 19, 1700016 (2017).

## Archivos descargables

- [STL: inserto v9](STL/Inserto_junta_triangular_v9.stl), [inserto v7](STL/Inserto_junta_triangular_v7.stl), [molde v7](STL/Molde_junta_triangular_v7.stl)
- [Proyecto de impresión del molde (.3mf)](Molde_aleta.3mf)
- [Acople: STL](cople_prototipo.stl) y [fuente OpenSCAD](cople_parametrico.scad)
- [Firmware ESP32-S3](Aletas_ESP32S3/Aletas_ESP32S3.ino)
- [Script MATLAB](Matlab_simulaciones/movimiento_aletas.m)
- [Video original de la primera prueba, con audio](Fallos_aprendizajes/prueba_aleta_1.mp4)

- [Diagrama de flujo](docs/flujo.svg)
- [Diagrama de estados](docs/estados.svg)
- [Diagrama eléctrico funcional](docs/electronica.svg)
- [Simulación del ciclo](simulacion_aletas.html)
