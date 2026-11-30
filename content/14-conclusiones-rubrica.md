# 6. Conclusiones y entrega

## 30. Conclusiones técnicas

El desarrollo permitió identificar dos problemas de manufactura: la unión entre vaciados y la deformación localizada de las cámaras iniciales. La elección de un inserto y vías longitudinales desfasadas responde a esos problemas, y los modelos disponibles permiten revisar la evolución geométrica. Sin ensayos comparativos no se puede afirmar una mejora cuantitativa en durabilidad o movimiento.

En integración, la apertura simultánea de canales mostró una limitación de capacidad neumática con la bomba original de 1.2 bar, según el equipo. La incorporación de una segunda bomba y el aumento lineal de las aletas en 30 % son cambios orientados a mejorar el inflado y soportar el peso del robot. El aumento de escala también incrementa volumen y demanda de aire; por ello se requiere validar conjuntamente suministro, masa y deformación, sin inferir capacidad de carga solo del tamaño.

La documentación incluye código, geometría base y pruebas iniciales, pero la entrega física final aún requiere vincular CAD, circuitos, firmware de dos bombas, fotos y resultados de la misma revisión. La cinemática de referencia no constituye validación experimental del robot. La matriz distingue cobertura documental de evidencia de cumplimiento: no otorga automáticamente los 100 puntos de la rúbrica.

## 31. Evidencias y archivos coherentes con la entrega

| Evidencia | Archivo / ubicación | Qué acredita | Qué no acredita |
|---|---|---|---|
| Foto de falla | [Aleta](Fallos_aprendizajes/aleta_fallida1.jpg) | Existencia de pieza inicial | Ensamblaje V3 |
| Unión de vaciados | [Detalle](Fallos_aprendizajes/error_vias_2vaciados.jpg) | Configuración de vías y unión | Presión de falla medida |
| Prueba inicial | [Video](assets/video/prueba_aleta_1_sin_audio.mp4) | Registro visual de una aleta | Soporte de carga completa |
| Inserto | [Foto](assets/img/inserto_impreso_azul.jpg) | Pieza física | Revisión exacta sin etiqueta |
| Cinemática | [Imagen](Matlab_simulaciones/Comparacion_angulos.png) | Comparación de referencia/modelo | Movimiento medido del prototipo |
| Firmware | [Arduino](Aletas_ESP32S3/Aletas_ESP32S3.ino) | Implementación de una bomba y seis servos | Dos bombas / diez servos demostrados |

**Control de versiones:** [manifiesto SHA-256](docs/manifiesto_archivos.csv) de los archivos entregados, excluyéndose a sí mismo. [Bitácora de fabricación](registros/fabricacion.csv), [materiales](registros/materiales.csv) y [pruebas](registros/pruebas.csv) permiten asociar cada evidencia a su versión y registrar los faltantes.

Para cerrar la entrega, incorporar en el repositorio los archivos realmente utilizados, añadir sus enlaces al apartado correspondiente, actualizar `content/rubrica.json` y ejecutar `python scripts/verificar_reporte.py` y `python scripts/generar_manifiesto.py`. El manifiesto detecta identidad de archivos; no verifica autenticidad de resultados físicos.
