# Un canal de mando

## 19–20. Programa y estados

El programa maneja un único canal PWM. Esa salida se distribuye a los cuatro servos físicos: no se crea un arreglo de cuatro salidas ni una secuencia individual por aleta.

![Estados del programa](docs/flujo.svg)

Al encender, ordena alivio y espera. El comando `s` inicia empuje → alivio → empuje. El comando `x` detiene el ciclo y mantiene la orden de alivio. Si llegan juntos, el paro tiene prioridad. Un fallo reportado por la API PWM bloquea el ciclo hasta reiniciar; se debe cortar el suministro de aire y revisar el mecanismo.

## 21. Carga y operación

1. Abrir `Aletas_ESP32S3/Aletas_ESP32S3.ino` en Arduino IDE y seleccionar la placa ESP32 concreta.
2. Usar Arduino-ESP32 3.x. Confirmar `SERVO_PIN` contra el pinout de la placa.
3. Ajustar `EMPUJE_US` y `ALIVIO_US` sin presión. Los valores 1000 y 1250 µs son puntos de partida para las posiciones nominales de 0° y 45°.
4. Abrir el monitor serie a 115200 baudios. Enviar `s` para iniciar y `x` para parar.
5. Ajustar `EMPUJE_MS` y `ALIVIO_MS` con las cuatro aletas conectadas. El suministro de aire se opera externamente.

Los cuatro acoples deben alinearse mecánicamente. Este programa no puede aplicar cuatro calibraciones diferentes a una sola señal. El paro serie tampoco es un paro físico de emergencia ni detecta una desconexión de USB.

## 22–24. Dependencias y fuente

Se usa LEDC de Arduino-ESP32 3.x, sin biblioteca adicional de servos. [Documentación de Espressif](https://docs.espressif.com/projects/arduino-esp32/en/latest/api/ledc.html). No se afirma una prueba sobre hardware en esta entrega.

[Descargar programa completo](Aletas_ESP32S3/Aletas_ESP32S3.ino)

```cpp
#include <Arduino.h>
// Arduino-ESP32 3.x. Un PWM compartido por los CUATRO servos físicos.
// GPIO4 es una propuesta: comprobar el pinout de la placa mini utilizada.
constexpr uint8_t SERVO_PIN = 4;
constexpr uint32_t PWM_HZ = 50;
constexpr uint8_t PWM_BITS = 12;
// Pulsos de partida, NO una calibración medida. Alinear los cuatro acoples.
constexpr uint16_t EMPUJE_US = 1000;  // posición nominal 0 grados
constexpr uint16_t ALIVIO_US = 1250;  // posición nominal 45 grados
constexpr uint32_t EMPUJE_MS = 2000; // ajuste inicial, no dato experimental
constexpr uint32_t ALIVIO_MS = 1500;
// 90 grados NO participa: su función neumática no está definida.
// La bomba se opera externamente; este programa no controla su potencia.
enum State { REPOSO, EMPUJE, ALIVIO, FALLO };
State state = REPOSO;
uint32_t since = 0;
bool attached = false;
bool writePulse(uint16_t us) {
  const uint32_t duty = (uint32_t(us) * ((1UL << PWM_BITS)-1) + 10000) / 20000;
  return attached && ledcWrite(SERVO_PIN, duty);
}
void fault() {
  state = FALLO;
  if (attached) { ledcDetach(SERVO_PIN); attached = false; }
  pinMode(SERVO_PIN, OUTPUT); digitalWrite(SERVO_PIN, LOW);
  Serial.println("FALLO PWM: cortar suministro de aire y revisar. Reiniciar para recuperar.");
}
void enter(State next) {
  if (state == FALLO) return;
  if (!writePulse(next == EMPUJE ? EMPUJE_US : ALIVIO_US)) { fault(); return; }
  state = next; since = millis();
  Serial.println(next == EMPUJE ? "EMPUJE: central + lateral, cuatro aletas" :
                 next == ALIVIO ? "ALIVIO: cuatro aletas" : "REPOSO: orden de alivio");
}
void setup() {
  Serial.begin(115200);
  attached = ledcAttach(SERVO_PIN, PWM_HZ, PWM_BITS);
  if (!attached) { fault(); return; }
  enter(REPOSO); // nunca inicia el inflado automáticamente
  Serial.println("s: iniciar ciclo; x: detener en alivio. Bomba externa.");
}
void loop() {
  bool start = false, stop = false;
  while (Serial.available()) {
    const char c = Serial.read();
    start |= c == 's' || c == 'S';
    stop  |= c == 'x' || c == 'X';
  }
  if (state == FALLO) return;
  if (stop) { enter(REPOSO); return; } // paro domina un lote de comandos
  if (start && state == REPOSO) enter(EMPUJE);
  const uint32_t elapsed = uint32_t(millis() - since);
  if (state == EMPUJE && elapsed >= EMPUJE_MS) enter(ALIVIO);
  else if (state == ALIVIO && elapsed >= ALIVIO_MS) enter(EMPUJE);
}

```
