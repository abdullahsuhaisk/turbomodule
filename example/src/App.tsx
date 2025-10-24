import { useState, useEffect } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  multiply,
  getDeviceName,
  getSystemVersion,
  getBatteryLevel,
  getDeviceId,
  getModel,
} from 'turbomodule';

export default function App() {
  const [deviceInfo, setDeviceInfo] = useState({
    deviceName: '',
    systemVersion: '',
    batteryLevel: 0,
    deviceId: '',
    model: '',
  });

  console.log('deviceInfo', deviceInfo);

  const multiplyResult = multiply(3, 7);

  const loadDeviceInfo = async () => {
    try {
      const [deviceName, systemVersion, batteryLevel, deviceId, model] =
        await Promise.all([
          getDeviceName(),
          getSystemVersion(),
          getBatteryLevel(),
          getDeviceId(),
          getModel(),
        ]);

      setDeviceInfo({
        deviceName,
        systemVersion,
        batteryLevel,
        deviceId,
        model,
      });
    } catch (error) {
      console.error('Error loading device info:', error);
    }
  };

  useEffect(() => {
    loadDeviceInfo();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.title}>TurboModule Test</Text>
        <Text style={styles.result}>Multiply 3 x 7 = {multiplyResult}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Device Info</Text>
        <Text style={styles.info}>Device Name: {deviceInfo.deviceName}</Text>
        <Text style={styles.info}>
          System Version: {deviceInfo.systemVersion}
        </Text>
        <Text style={styles.info}>
          Battery Level: {(deviceInfo.batteryLevel * 100).toFixed(1)}%
        </Text>
        <Text style={styles.info}>Device ID: {deviceInfo.deviceId}</Text>
        <Text style={styles.info}>Model: {deviceInfo.model}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={loadDeviceInfo}>
        <Text style={styles.buttonText}>Refresh Device Info</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  result: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  info: {
    fontSize: 14,
    marginVertical: 2,
    color: '#666',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
