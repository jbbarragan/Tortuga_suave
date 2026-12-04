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
