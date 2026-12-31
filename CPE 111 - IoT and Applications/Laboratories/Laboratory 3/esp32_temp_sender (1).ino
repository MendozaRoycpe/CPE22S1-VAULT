/*
  Body Temperature Sender - ESP32 Dev Module + LM35
  Reads the LM35 (analog), averages the readings, and sends the
  temperature over Wi-Fi (HTTP POST, JSON) to the Python server.

  Wiring (LM35 flat side facing you, pins down: +Vs | Vout | GND):
    +Vs  -> ESP32 VIN (5V)
    Vout -> ESP32 GPIO 34
    GND  -> ESP32 GND
  No library and no resistor needed.
*/

#include <WiFi.h>
#include <HTTPClient.h>

// ---------- EDIT THESE ----------
const char* WIFI_SSID     = "President Putin 2.0";
const char* WIFI_PASSWORD = "warcrime at its finest";
// IPv4 of the computer running server.py (run `ipconfig` on Windows)
const char* SERVER_URL    = "http://10.47.229.101:5000/temperature";
// --------------------------------

const int   LM35_PIN        = 34;     // ADC1 pin (ADC2 does not work with Wi-Fi)
const int   SAMPLES         = 64;     // average many readings to reduce noise
const float CAL_OFFSET_C    = 0.0;    // adjust after comparing with a real thermometer
const unsigned long SEND_INTERVAL_MS = 2000;

void connectWiFi() {
  Serial.print("Connecting to Wi-Fi");
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println();
  Serial.print("Connected. ESP32 IP: ");
  Serial.println(WiFi.localIP());
}

float readTempC() {
  analogSetPinAttenuation(LM35_PIN, ADC_11db);
  long sumMv = 0;
  for (int i = 0; i < SAMPLES; i++) {
    sumMv += analogReadMilliVolts(LM35_PIN);
    delay(5);
  }
  float mv = sumMv / (float)SAMPLES;
  if (mv < 50) return NAN;            // almost 0 V: sensor probably not connected
  return (mv / 10.0) + CAL_OFFSET_C;  // LM35 gives 10 mV per degree C
}

void setup() {
  Serial.begin(115200);
  connectWiFi();
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) {
    connectWiFi();
  }

  // 1) CAPTURE
  float tempC = readTempC();
  if (isnan(tempC)) {
    Serial.println("Sensor not found. Check the LM35 wiring.");
    delay(SEND_INTERVAL_MS);
    return;
  }
  Serial.printf("Captured: %.2f C\n", tempC);

  // 2) TRANSMIT
  HTTPClient http;
  http.begin(SERVER_URL);
  http.addHeader("Content-Type", "application/json");
  String payload = "{\"device\":\"esp32-01\",\"temperature\":" + String(tempC, 2) + "}";
  int code = http.POST(payload);
  Serial.printf("Sent: %s  -> HTTP %d\n", payload.c_str(), code);
  http.end();

  delay(SEND_INTERVAL_MS);
}
