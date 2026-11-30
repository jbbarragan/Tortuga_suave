# 4. Programación e interfaz

## 19. Arquitectura del software

| Componente | Entrada → procesamiento → salida | Archivo |
|---|---|---|
| Firmware | START/STOP/serie → máquina de estados → PWM, bomba y escape | [Arduino](Aletas_ESP32S3/Aletas_ESP32S3.ino) |
| Reporte | Índice JSON y Markdown → router y renderizado → secciones y evidencias | [app.js](assets/js/app.js) |
| Visor | Mallas STL → cámara y renderizado → inspección geométrica | [stl-viewer.js](assets/js/stl-viewer.js) |
| Simulación web | Controles del usuario → secuencia temporal → animación | [Simulador](simulacion_aletas.html) |
| Cinemática | Datos de referencia → aproximación periódica → curvas y video | [MATLAB](Matlab_simulaciones/movimiento_aletas.m) |

El sitio es estático: muestra y descarga archivos, pero no controla el robot ni guarda ediciones de evidencias en un servidor. Los registros CSV se editan y se incorporan al repositorio. La simulación tampoco envía órdenes al ESP32.

## 20. Diagrama de flujo

![Flujo del firmware](docs/flujo.svg)

En IDLE espera inicio; en ISOLATE apaga bomba y cierra vías; en POSITION configura escape y válvulas; en ACTIVE aplica la acción temporizada. STOP o `x` detienen. Un fallo PWM lleva a FAULT, desde donde no se reinicia mediante `s`. Las dos barreras de 250 ms por estado suman 2.5 s al ciclo nominal de 7 s: total 9.5 s.

## 21. Interfaz y procedimiento de operación

**Reporte:** ejecutar `python serve.py 8000` en la raíz y abrir `http://localhost:8000`. El índice navega por secciones, el visor permite inspeccionar STL y la matriz permite filtrar los criterios. No hay usuario ni contraseña local.

**Controlador anterior (una bomba, seis servos):**

1. Verificar que hardware, pines y calibración corresponden al archivo descargado. El código no representa aún el montaje de dos bombas.
2. Abrir `Aletas_ESP32S3/Aletas_ESP32S3.ino` en Arduino IDE, seleccionar placa ESP32-S3 y puerto real.
3. Compilar y cargar; abrir monitor serie a **115200 baud**. Registrar versión del core y configuración de placa usadas.
4. Con STOP cerrado, iniciar con START o `s`; detener con STOP o `x`. No arranca automáticamente.
5. Tras FAULT, corregir la causa y reiniciar el controlador. Comprobar físicamente la descarga antes de intervenir en las vías.

Los pulsos de 1000/1250/1500 µs son provisionales; se calibran por servo. Tiempos: `seq[].ms`; asentamiento: `SETTLE_MS`; GPIO: `SERVO`, `IN1`, `IN2`, `VENT`, `STOP`, `START`. No existe control remoto Wi-Fi implementado.

**Capturas:** no se adjuntaron capturas del monitor serie en operación real; agregarlas con fecha y revisión. El simulador es una interfaz demostrativa, no evidencia de ejecución física.

## 22. Librerías y dependencias

| Recurso | Función | Versión identificada / estado |
|---|---|---|
| Arduino-ESP32 / Arduino.h | GPIO, serie, LEDC | 3.x indicado en fuente; versión exacta de compilación no registrada |
| marked | Markdown en navegador | 12.0.2, incluido localmente |
| Three.js + STLLoader + OrbitControls | Visor geométrico | Copias locales; ver inventario de dependencias |
| Python | Servidor local | Python 3; biblioteca estándar |
| NumPy, SciPy, Pillow | Digitalización y ajuste de referencia | Versiones de ejecución original no registradas |
| Matplotlib y FFmpeg | Gráficas y video | Versiones originales no registradas |
| MATLAB | Cinemática | Versión original no registrada |

El reporte usa recursos incluidos y no necesita instalar paquetes JavaScript. Para reproducir los scripts científicos se deben registrar las versiones del entorno utilizado; no se presenta un bloqueo de dependencias inventado como si fuera el original. Ver [inventario](docs/dependencias.txt).

## 23. Organización en funciones

| Función | Responsabilidad |
|---|---|
| `valve(i,p)` | Convierte el pulso calibrado en duty LEDC de 14 bits |
| `all(p)` | Ordena una posición a las seis válvulas y acumula fallos |
| `pumpOff()` | Coloca IN1/IN2 en LOW |
| `halt(fault)` | Apaga bomba, abre escape y solicita apertura de vías; entra en IDLE/FAULT |
| `enter(s)` | Selecciona etapa e inicia aislamiento |
| `beginCycle()` | Permite arranque solo desde IDLE, con PWM válido y STOP cerrado |
| `setup()` | Configura GPIO, serie y seis canales PWM; comienza detenido |
| `loop()` | Atiende paro e inicio y avanza por tiempo sin delay bloqueante |
| `route()` (web) | Carga la sección solicitada y libera el visor anterior |
| `decorate()` (web) | Prepara tablas, enlaces, visores y matriz de requisitos |

## 24. Código fuente final descargable

El [firmware disponible](Aletas_ESP32S3/Aletas_ESP32S3.ino) es completo para la arquitectura anterior; no constituye código final demostrado para dos bombas o diez servos. El ZIP actualizado conserva todos los fuentes. La compilación Arduino y la ejecución física deben registrarse en el hardware real; no se afirma haberlas verificado en esta revisión documental.

Para cerrar el criterio: adjuntar el firmware utilizado en la demostración V3, definir mando de ambas bombas y asignación neumática, registrar core/placa, compilar y vincular su hash al video. No conectar una segunda carga a un driver sin verificar su capacidad.
