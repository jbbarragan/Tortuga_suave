# Control final por tiempos

## 19–20. Programa, flujo y estados

La **ESP32-S3 Super Mini** utiliza GPIO4 como PWM común de los 4 servos que accionan las 8 válvulas. **La bomba permanece activa continuamente, alimentada externamente; no se utiliza DRV8833 ni se conmuta la bomba desde el firmware.** GPIO5 y GPIO6 ya no forman parte del control final.

![Diagrama de flujo](docs/flujo.svg)

![Diagrama de estados](docs/estados.svg)

El programa configura PWM a 50 Hz y 14 bits, ordena 90° y espera 5 s. Después repite automáticamente 0° durante 1 s y 90° durante 5 s. El cierre corresponde a la alimentación; el alivio se abre mediante el cople complementario. No hay comandos serie de inicio o paro.

El código se adaptó al cambio final indicado por el equipo: se retiraron el mando AIN1/AIN2 y las funciones de encendido y apagado de bomba. Se conserva la temporización original de 1000 y 5000 ms; el comentario de 0.5 s se corrigió a 1 s. Si falla la configuración PWM, el programa se bloquea y solicita cortar el suministro externo: **ese fallo no apaga la bomba**. Tampoco se leen sensores ni se comprueban fallos de escritura PWM durante el ciclo.

## 21. Carga y operación

1. Abrir [Aletas_ESP32S3.ino](Aletas_ESP32S3/Aletas_ESP32S3.ino), seleccionar la ESP32-S3 utilizada y usar Arduino-ESP32 3.x.
2. Confirmar GPIO4 y alinear los cuatro mecanismos para los pulsos de 500 y 1500 µs, sin forzar topes.
3. Alimentar los servos desde su fuente regulada, con GND común a la ESP32. La bomba tiene alimentación externa continua durante el ensayo.
4. Al iniciar o reiniciar el controlador, se esperan 5 s a 90° y comienza el ciclo automático de 6 s.
5. Para detener el ensayo, cortar manualmente la alimentación de la bomba y descargar el circuito de manera controlada. Reiniciar o desconectar la ESP32 no detiene la bomba externa.

## Sensor descartado

El equipo reporta un límite de medición de 0.4 bar para el sensor disponible, frente a los 1.2 bar de la aplicación. Se descartó como realimentación: su utilidad se habría reducido a detectar presencia de presión, sin medir el intervalo de trabajo. No se afirma que pudiera conectarse con seguridad a 1.2 bar, pues no se dispone de su ficha de sobrepresión. Se recurrió a tiempos fijos con `delay()` en lazo abierto.

## 22–24. Dependencias y fuente

Se utiliza LEDC, sin biblioteca adicional de servos: [API de Espressif](https://docs.espressif.com/projects/arduino-esp32/en/latest/api/ledc.html). Las dos ESP32-C3 de la estimación de costos son materiales del proyecto; el controlador final indicado es S3. La lógica se revisó, sin afirmar una compilación o ejecución física desde esta entrega.

[Descargar programa completo](Aletas_ESP32S3/Aletas_ESP32S3.ino)

```cpp
#include <Arduino.h>

// ESP32-S3 Super Mini: un PWM común para 4 servos / 8 válvulas.
// La bomba permanece encendida desde su alimentación externa.
// No se usa DRV8833 ni se conmuta la bomba desde la ESP32.
constexpr uint8_t PIN_SERVO = 4;
constexpr uint32_t SERVO_HZ = 50;
constexpr uint8_t PWM_BITS = 14;
constexpr uint32_t PWM_MAX = (1UL << PWM_BITS) - 1;

// Ajustar a los servos y al cople; detener si fuerza un tope.
constexpr uint32_t PULSO_0_US = 500;
constexpr uint32_t PULSO_90_US = 1500;
constexpr uint32_t TIEMPO_ABIERTO_MS = 1000;
constexpr uint32_t TIEMPO_CERRADO_MS = 5000;

void servoPulso(uint32_t microsegundos) {
  const uint32_t duty =
      ((uint64_t)microsegundos * PWM_MAX) / 20000UL;
  ledcWrite(PIN_SERVO, duty);
}
void setup() {
  Serial.begin(115200);
  if (!ledcAttach(PIN_SERVO, SERVO_HZ, PWM_BITS)) {
    Serial.println("Error PWM. Cortar manualmente el suministro externo de aire.");
    while (true) { delay(1000); }
  }
  servoPulso(PULSO_90_US);
  delay(TIEMPO_CERRADO_MS);
}
void loop() {
  // Alimentación abierta y alivio cerrado: 1 segundo.
  servoPulso(PULSO_0_US);
  delay(TIEMPO_ABIERTO_MS);
  // Alimentación cerrada y alivio abierto: 5 segundos.
  servoPulso(PULSO_90_US);
  delay(TIEMPO_CERRADO_MS);
}
```
