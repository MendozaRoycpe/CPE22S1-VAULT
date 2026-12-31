/*
  Body Temperature Sender - ESP32 Dev Module + DS18B20
  Captures temperature and sends it over Wi-Fi (HTTP POST, JSON) to a Python server.

  Wiring (DS18B20, flat side facing you, pins down: GND | DATA | VCC):
    GND  -> ESP32 GND
    VCC  -> ESP32 3V3
    DATA -> ESP32 GPIO 4
    4.7k resistor between DATA and 3V3 (pull-up)

  Libraries (Library Manager): "OneWire" and "DallasTemperature"
*/

#include <WiFi.h>
#include <HTTPClient.h>
#include <OneWire.h>
#include <DallasTemperature.h>

// ---------- EDIT THESE ----------
const char* WIFI_SSID     = "YOUR_WIFI_NAME";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";
// IP of the computer running server.py (run `ipconfig` on Windows, use the IPv4 address)
const char* SERVER_URL    = "http://192.168.1.100:5000/temperature";
// --------------------------------

const int  ONE_WIRE_PIN = 4;
const unsigned long SEND_INTERVAL_MS = 2000;

OneWire oneWire(ONE_WIRE_PIN);
DallasTemperature sensors(&oneWire);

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

void setup() {
  Serial.begin(115200);
  sensors.begin();
  connectWiFi();
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) {
    connectWiFi();
  }

  // 1) CAPTURE
  sensors.requestTemperatures();
  float tempC = sensors.getTempCByIndex(0);

  if (tempC == DEVICE_DISCONNECTED_C) {
    Serial.println("Sensor not found. Check wiring and the 4.7k pull-up.");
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
