#include <Arduino.h>
#include <Adafruit_MPU6050.h>
#include <Adafruit_Sensor.h>
#include <WebSocketsServer.h>
#include <ArduinoJson.h>
#include <Wire.h> 


Adafruit_MPU6050 mpu;

// wifi credentials
const char* ssid = "";
const char* password = "";

unsigned long then = 0;

float rotationX;
float rotationY;
float rotationZ;

WebSocketsServer webSocket(81);

void webSocketEvent(uint8_t num, WStype_t type, uint8_t * payload, size_t length) {
  if (type == WStype_CONNECTED) {
    Serial.printf("Client %u connected\n", num);
  }
  if (type == WStype_DISCONNECTED) {
    Serial.printf("Client %u disconnected\n", num);
  }
}

void setup() {
  Serial.begin(115200);
  Serial.println("Testing MPU6050 accelerometer");

  Wire.begin(SDA, SCL);
  //begin wifi connection in order to connect with the frontend
  WiFi.begin(ssid, password);

  if (!mpu.begin()) {
    Serial.println("Failed to find MPU6050");
    while(1){
      Serial.println("Retrying...");
      delay(10);
    }
  }

  Serial.println("MPU6050 found!");

  mpu.setHighPassFilter(MPU6050_HIGHPASS_1_25_HZ);
  mpu.setMotionDetectionThreshold(6);
  mpu.setMotionDetectionDuration(15);
  mpu.setInterruptPinLatch(true);
  mpu.setInterruptPinPolarity(true);
  mpu.setMotionInterrupt(true);
  //begin a websocket server that the frontend connects to
  webSocket.begin();
  webSocket.onEvent(webSocketEvent);

  delay(100);
}

  void loop() {
      webSocket.loop();
      // get the ip for the frontend. remove when ip known
      Serial.println(WiFi.localIP());

      sensors_event_t a, g,temp;
      mpu.getEvent(&a, &g, &temp);

      float rotationRateX = g.gyro.x; //rad per sec
      float rotationRateY = g.gyro.y;
      float rotationRateZ = g.gyro.z;;

      // build JSON

      StaticJsonDocument<128> document;

      document["x"] = rotationRateX;
      document["y"] = rotationRateY;
      document["z"] = rotationRateZ;

      char buffer[128];
      serializeJson(document, buffer);

      webSocket.broadcastTXT(buffer);
      

      delay(16); 
  }


float blend(){}