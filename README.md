# Tortuga suave — reporte final actualizado

Reporte estático para GitHub Pages. Configuración vigente: 4 servos, 8 válvulas N/A–N/C en pares, un PWM GPIO4; bomba activa continuamente y sin DRV8833. ESP32-S3 Super Mini: espera inicial 5 s, luego inflado 1 s / cierre y descarga 5 s. Sin sensor de presión.

## Publicación

Copiar el contenido de esta carpeta a la raíz del repositorio, incluyendo `.github/workflows/pages.yml`. En Settings → Pages usar GitHub Actions. Se conserva el workflow recibido. No subir el ZIP como sustituto de los archivos del sitio.

Vista local: `python3 serve.py`.
Verificación: `python3 scripts/verificar_reporte.py`.
Preparación del sitio: `python3 scripts/preparar_pages.py`.

## Evidencias pendientes

No se recibieron `aleta_armada` ni `error_cople` en el ZIP. Incorporar sus videos reales en `assets/video/aleta_armada.mp4` y `assets/video/error_cople.mp4`. Las secciones Integración y resultados (aleta_armada) e Iteraciones, errores y aprendizajes (error_cople) los mostrarán automáticamente; mientras tanto mantiene un aviso visible. No se han sustituido por otros ensayos.

## Alcance

Se documentan observaciones del equipo a 1.2 bar: pérdidas en válvulas, abombamiento del cople y fuerza insuficiente para mover el contenido. Los modelos y ensayos previos se conservan como antecedentes. La simulación ilustra el mando, no modela fluidos ni demuestra propulsión.

Costo estimado: $6,000 MXN; $3,600 en partidas con importe indicado y $2,400 restantes agrupados para Ecoflex y PLA sin inventar precios individuales. Se agradece a Janet López. Las dos C3 del inventario se distinguen de la S3 final.

La revisión no ejecuta el firmware en hardware. Un fallo o reset de ESP32 no apaga la bomba externa.

## Identificación corregida de los modelos

Inserto azul cilíndrico: primera iteración, demostró movimiento multieje según presión por vía. Aleta sobre molde naranja: modelo final confirmado por el equipo. Se reutiliza su fotografía original de mayor resolución; se conserva también la referencia recién aportada.

## Organización del reporte

Una sola secuencia de 11 capítulos: proyecto, fundamentos, bioinspiración, MATLAB, aprendizajes, fabricación, control, simulación, resultados, costos y conclusiones. Se elimina la matriz de evaluación y se integran los contenidos antes duplicados. La electrónica de las fotografías quedó inconclusa y no se probó; se documenta únicamente en aprendizajes.
