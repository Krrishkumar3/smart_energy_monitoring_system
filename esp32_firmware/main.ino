#include <WiFi.h>
#include <HTTPClient.h>

// Replace with your network credentials
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// Replace with your Backend API Endpoint
// Ensure you change the IP address to the machine running your Node.js server!
const char* serverName = "http://192.168.1.100:5000/api/energy";

// Simulated Sensor Variables
float voltage = 230.0;
float current = 0.0;
float power = 0.0;
float powerFactor = 0.95;
float energyKwh = 1250.5; // starting mock value

unsigned long lastTime = 0;
// Timer set to 5 seconds (5000)
unsigned long timerDelay = 5000;

void setup() {
  Serial.begin(115200);

  WiFi.begin(ssid, password);
  Serial.println("Connecting to WiFi...");
  
  while(WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("");
  Serial.print("Connected to WiFi network with IP Address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Send an HTTP POST request every timerDelay milliseconds
  if ((millis() - lastTime) > timerDelay) {
    
    // 1. Simulate Reading Sensor Data
    simulateSensorData();

    // 2. Check WiFi connection status
    if(WiFi.status() == WL_CONNECTED){
      HTTPClient http;

      // Your Domain name with URL path or IP address with path
      http.begin(serverName);

      // Specify content-type header
      http.addHeader("Content-Type", "application/json");

      // 3. Create JSON payload string
      String jsonPayload = "{";
      jsonPayload += "\"voltage\":" + String(voltage) + ",";
      jsonPayload += "\"current\":" + String(current) + ",";
      jsonPayload += "\"power\":" + String(power) + ",";
      jsonPayload += "\"power_factor\":" + String(powerFactor) + ",";
      jsonPayload += "\"energy_kwh\":" + String(energyKwh);
      jsonPayload += "}";

      Serial.print("Sending Payload: ");
      Serial.println(jsonPayload);

      // 4. Send HTTP POST request
      int httpResponseCode = http.POST(jsonPayload);

      Serial.print("HTTP Response code: ");
      Serial.println(httpResponseCode);

      // Free resources
      http.end();
    }
    else {
      Serial.println("WiFi Disconnected");
    }
    lastTime = millis();
  }
}

void simulateSensorData() {
  // Simulate minor fluctuations in AC mains
  voltage = random(2250, 2350) / 10.0; // 225.0V to 235.0V
  
  // Simulate load current variations (e.g. appliances turning on/off)
  current = random(10, 150) / 10.0; // 1.0A to 15.0A
  
  // Power factor varies slightly depending on load
  powerFactor = random(85, 99) / 100.0; // 0.85 to 0.99
  
  // Calculate Active Power (P = V * I * PF)
  power = voltage * current * powerFactor;
  
  // Accumulate Energy (1 W for 5 seconds = 5 Joules / 3600000 = kWh)
  // To make simulation noticeable, we artificially inflate energy accumulation speed
  float energyConsumedNow = (power * (timerDelay / 1000.0)) / 3600.0; 
  energyKwh += (energyConsumedNow / 1000.0) * 10; // *10 factor just to see changes faster
}
