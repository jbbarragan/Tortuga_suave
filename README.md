# Tortuga suave · reporte

Configuración: cuatro servos físicos, un PWM común, vía central y una lateral activas simultáneamente en cada aleta. Electrónica externa. Una manguera y un cable multiconductor hacia el cuerpo. La tercera vía queda sin uso.

## Publicar

Copiar el contenido de esta carpeta a la raíz del repositorio, incluida `.github/workflows/pages.yml`. En Settings → Pages seleccionar GitHub Actions. El push a `main` ejecuta verificación, genera `_site`, sube `github-pages` y despliega el artefacto del mismo flujo.

## Vista local

```sh
python3 serve.py
```

## Comprobar

```sh
python3 scripts/verificar_reporte.py
python3 scripts/preparar_pages.py
```

Firmware: `Aletas_ESP32S3/Aletas_ESP32S3.ino`, Arduino-ESP32 3.x, GPIO4 propuesto (confirmar placa). Comandos serie: `s` iniciar, `x` detener en alivio. La bomba es externa y no la controla este programa. Pulsos y tiempos iniciales deben calibrarse. Sin prueba de hardware certificada.

El cable reúne PWM, V+ de servos y GND común. Cuatro servos reales comparten la señal; no se alimentan del GPIO. El diagrama `docs/electronica.svg` detalla esta conexión.

Los CAD, fotografías y videos originales se conservan como antecedentes; el modelo de acople previo no sustituye el CAD del cople doble. La simulación es ilustrativa. Se retiraron de los capítulos activos las configuraciones incorrectas de servos y las especificaciones no confirmadas.
