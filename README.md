# Aletas neumáticas bioinspiradas — informe técnico

**Equipo:** Joshua Abdiel Barragán Guardado · José Martín Santoyo Espinoza · Alfredo José Mérida López

Aletas neumáticas de silicón (Ecoflex) inspiradas en la tortuga marina, con válvulas de tres posiciones accionadas por servo y control con ESP32-S3.

**Informe técnico con estilo editorial IEEE:** `index.html` (se publica en GitHub Pages y se abre en un Codespace).

## Ver el reporte

### GitHub Pages
1. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Haz push a `main`. El flujo `.github/workflows/pages.yml` publica el sitio en `https://jbbarragan.github.io/Tortuga_suave/`.

### Codespace
**Code → Codespaces → Create codespace on main.** Al abrirse arranca `python3 serve.py` y el puerto 8000 se reenvía; el reporte se abre en la vista previa (o desde la pestaña *Ports*).

### Local
```bash
python3 serve.py 8000
# abrir http://localhost:8000
```
> No abras `index.html` con doble clic: el navegador bloquea la carga de los `.md` y los STL.

## Editar el contenido
| Qué | Dónde |
|---|---|
| Texto de cada sección | `content/*.md` |
| Orden y títulos de secciones | `content/index.json` |
| Modelos STL del visor 3D | `content/stl.json` |
| Estilos / scripts | `assets/css`, `assets/js` |

Las secciones utilizan prosa académica y anotaciones técnicas neutras. El visor STL se inserta con `<div data-stl-viewer="actuales"></div>`. Las figuras se numeran automáticamente por sección en la vista web.

## Contenido del repositorio
`STL/` molde e insertos · `cople_*` acople servo–válvula · `Aletas_ESP32S3/` firmware · `Matlab_simulaciones/` cinemática · `Fallos_aprendizajes/` evidencias · `simulacion_aletas.html` secuencia interactiva.

## Actualización de la rúbrica (31 criterios)

Abrir `#/evaluacion` en el reporte: matriz filtrable, seis capítulos y registros CSV descargables. La documentación incorpora la observación de pérdida de capacidad al abrir varios canales con la bomba de 1.2 bar, la segunda bomba y el escalado lineal 1.30 de las aletas para soportar el peso. Estos cambios fueron reportados por el equipo; las mediciones de carga no están adjuntas.

Los modelos base y el firmware original se conservan identificados como anteriores. No se han inventado fotos, resultados, PCB ni archivos de fabricación V3. `content/rubrica.json` registra el estado documental, no una nota automática. Si cambia esta matriz, actualizar también la tabla en `content/15-matriz-rubrica.md`.

### Actualizar y publicar

1. Sustituir el contenido del repositorio por el contenido de esta carpeta, incluyendo `.github`; conservar la carpeta `.git` existente.
2. Ejecutar `python scripts/verificar_reporte.py` y `python scripts/generar_manifiesto.py`.
3. Revisar con `python serve.py 8000`.
4. Incorporar los cambios a `main` mediante el flujo habitual; el workflow Pages incluido publica el sitio.

Los CSV en `registros/` se editan externamente; el sitio no guarda cambios de pruebas. Completar resultados solo después de medirlos y enlazar su evidencia. La revisión del sitio no sustituye compilación Arduino ni validación en el robot.

### Corrección de despliegue: no artifacts named github-pages

El workflow ahora separa `build` y `deploy`, publica `_site` como `github-pages`, comprueba el ID de carga y exige `needs: build` antes de desplegar. El artefacto se conserva siete días.

- Copiar también `.github/workflows/pages.yml` y `scripts/preparar_pages.py`; subir solamente los archivos visibles del sitio no actualiza el workflow.
- El contenido de `Tortuga_suave-main` debe quedar en la raíz del repositorio, sin una carpeta adicional alrededor.
- En Settings → Pages seleccionar GitHub Actions como origen.
- Hacer un commit nuevo y ejecutar este workflow desde `main`. Reejecutar un run antiguo puede usar su workflow antiguo; si el artefacto expiró, ejecutar todo el workflow nuevamente, no solo el trabajo de despliegue.
- Si existe otro workflow que también publica Pages, desactivarlo o corregirlo para evitar ejecuciones distintas. No borrar workflows ajenos al despliegue.
- El aviso `punycode` no explica la ausencia del artefacto. Si vuelve a fallar, revisar el paso «Subir artefacto github-pages» de la misma ejecución.

Validación local: estructura YAML, enlaces del reporte y generación de `_site`. El despliegue remoto requiere ejecutar GitHub Actions en el repositorio; no está verificado desde este paquete.
