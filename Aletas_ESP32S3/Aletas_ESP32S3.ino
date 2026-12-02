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
