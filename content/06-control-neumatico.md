# Control neumático, conexiones y programa

El entregable tiene **4 servos y 8 válvulas manuales**, en cuatro pares accionados mecánicamente. Una única señal PWM hace que las cuatro aletas reciban la misma orden, sin desfases.

![Circuito neumático del entregable](docs/arquitectura.svg)

## Arreglo de pares N/A y N/C

Cada servo mueve una válvula de alimentación, dispuesta como normalmente abierta (N/A), y una de alivio, dispuesta como normalmente cerrada (N/C). Aquí N/A y N/C describen la referencia mecánica del par a 0°: entrada abierta y alivio cerrado. No implican un retorno automático por resorte al cortar energía.

| Conjunto | Servo | Válvulas acopladas | Destino |
|---|---|---|---|
| Aleta 1 | S1 | V1 alimentación N/A + V2 alivio N/C | Central + lateral activa |
| Aleta 2 | S2 | V3 alimentación N/A + V4 alivio N/C | Central + lateral activa |
| Aleta 3 | S3 | V5 alimentación N/A + V6 alivio N/C | Central + lateral activa |
| Aleta 4 | S4 | V7 alimentación N/A + V8 alivio N/C | Central + lateral activa |

Una manguera llega al distribuidor de cuatro ramas. En cada rama la alimentación se divide hacia la vía central y la lateral que produce el empuje. El alivio descarga las dos vías. La otra lateral queda aislada y sin uso.

## Ciclo final temporizado

| Etapa | Servo / pulso | Bomba | Alimentación | Alivio | Duración |
|---|---|---|---|---|---|
| Arranque | 90° / 1500 µs | Encendida continuamente | Cerrada | Abierto por el cople | 5 s, una vez |
| Inflado | 0° / 500 µs | Encendida continuamente | Abierta | Cerrado | 1 s |
| Cierre y descarga | 90° / 1500 µs | Encendida continuamente | Cerrada | Abierto por el cople | 5 s |

La bomba permanece activa en todas las etapas; el DRV8833 se descartó por el retardo observado en las pruebas. El ciclo solo abre y cierra las válvulas.

Después del arranque, las últimas dos etapas se repiten automáticamente: periodo de 6 s. El programa manda posiciones, pero no mide la apertura efectiva de las válvulas. La alineación del cople debe producir esta inversión complementaria en los cuatro pares.


La secuencia neumática se implementa con las siguientes conexiones y el programa de tiempos fijos.

## Diagrama de alimentación y control

![Diagrama eléctrico funcional final](docs/electronica.svg)

La ESP32-S3 Super Mini y las fuentes permanecen fuera del cuerpo. Un cable multiconductor lleva PWM, alimentación de servos y GND hacia los 4 servos; una manguera lleva aire al distribuidor de las 8 válvulas.

| Conexión final | Destino / función |
|---|---|
| GPIO4 | Señal PWM compartida por S1, S2, S3 y S4; 50 Hz, 14 bits |
| Fuente regulada de servos, V+ | Alimentación de los 4 servos en paralelo, según tensión de cada modelo |
| GND de fuente de servos | Retornos de los 4 servos y GND de ESP32 |
| Alimentación externa de bomba | Bomba encendida continuamente durante el ensayo |
| GPIO5 y GPIO6 | Sin uso en el firmware final |

**El GPIO transmite señal, no alimenta los motores.** La bomba no depende de una salida de la ESP32 y permanece activa tanto durante el inflado como durante el cierre de las válvulas. El inventario incluye dos bombas; no se proporcionó el cableado individual de ambas ni se presupone un arreglo serie/paralelo.

### Componentes y alcance

| Elemento | Cantidad / alcance |
|---|---|
| Controlador final | ESP32-S3 Super Mini, externa |
| Servos | 4, uno por aleta; la fotografía muestra un Steren MOT-135 |
| Válvulas manuales | 8: cuatro de alimentación N/A y cuatro de alivio N/C |
| Fuente de servos | Externa; dimensionada para la demanda simultánea de los 4 servos |
| Bomba | Alimentación externa continua, independiente del PWM |
| DRV8833 | Descartado; no pertenece al entregable final |
| Sensor de presión | Descartado; no participa en el control final |

El esquema es funcional y editable; no sustituye un PCB ni un plano de fabricación. La etiqueta del servo fotografiado indica 4.5–6 Vcc; verificar la tensión admisible en las cuatro unidades y la corriente de su fuente.


## Programa, flujo y estados

La **ESP32-S3 Super Mini** utiliza GPIO4 como PWM común de los 4 servos que accionan las 8 válvulas. **La bomba permanece activa continuamente, alimentada externamente; no se utiliza DRV8833 ni se conmuta la bomba desde el firmware.** GPIO5 y GPIO6 ya no forman parte del control final.

![Diagrama de flujo](docs/flujo.svg)

![Diagrama de estados](docs/estados.svg)

El programa configura PWM a 50 Hz y 14 bits, ordena 90° y espera 5 s. Después repite automáticamente 0° durante 1 s y 90° durante 5 s. El cierre corresponde a la alimentación; el alivio se abre mediante el cople complementario. No hay comandos serie de inicio o paro.

El código se adaptó al cambio final indicado por el equipo: se retiraron el mando AIN1/AIN2 y las funciones de encendido y apagado de bomba. Se conserva la temporización original de 1000 y 5000 ms; el comentario de 0.5 s se corrigió a 1 s. Si falla la configuración PWM, el programa se bloquea y solicita cortar el suministro externo: **ese fallo no apaga la bomba**. Tampoco se leen sensores ni se comprueban fallos de escritura PWM durante el ciclo.

## Carga y operación

1. Abrir [Aletas_ESP32S3.ino](Aletas_ESP32S3/Aletas_ESP32S3.ino), seleccionar la ESP32-S3 utilizada y usar Arduino-ESP32 3.x.
2. Confirmar GPIO4 y alinear los cuatro mecanismos para los pulsos de 500 y 1500 µs, sin forzar topes.
3. Alimentar los servos desde su fuente regulada, con GND común a la ESP32. La bomba tiene alimentación externa continua durante el ensayo.
4. Al iniciar o reiniciar el controlador, se esperan 5 s a 90° y comienza el ciclo automático de 6 s.
5. Para detener el ensayo, cortar manualmente la alimentación de la bomba y descargar el circuito de manera controlada. Reiniciar o desconectar la ESP32 no detiene la bomba externa.

## Dependencias y fuente

Se utiliza LEDC, sin biblioteca adicional de servos: [API de Espressif](https://docs.espressif.com/projects/arduino-esp32/en/latest/api/ledc.html). El controlador final indicado es S3. Las C3 se contabilizan como materiales del desarrollo en la estimación de costos.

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

La simulación siguiente permite recorrer estas mismas fases; no calcula la deformación a partir del flujo ni de la presión.
