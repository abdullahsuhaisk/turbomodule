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
  const [result, setResult] = useState<number | undefined>();
  const [deviceName, setDeviceName] = useState<string>('');
  const [systemVersion, setSystemVersion] = useState<string>('');
  const [batteryLevel, setBatteryLevel] = useState<number>(0);
  const [deviceId, setDeviceId] = useState<string>('');
  const [model, setModel] = useState<string>('');

  console.log('deviceName', deviceName, 'systemVersion', systemVersion, 'batteryLevel', batteryLevel, 'deviceId', deviceId, 'model', model);

  const multiplyResult = multiply(3, 7);

  const loadDeviceInfo = async () => {
    try {
      const name = getDeviceName();
      setDeviceName(name);

      const version = getSystemVersion();
      setSystemVersion(version);

      const battery = await getBatteryLevel();
      setBatteryLevel(battery);

      const id = getDeviceId();
      setDeviceId(id);

      const deviceModel = getModel();
      setModel(deviceModel);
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
        <Text style={styles.info}>Device Name: {deviceName}</Text>
        <Text style={styles.info}>
          System Version: {systemVersion}
        </Text>
        <Text style={styles.info}>
          Battery Level: {(batteryLevel * 100).toFixed(1)}%
        </Text>
        <Text style={styles.info}>Device ID: {deviceId}</Text>
        <Text style={styles.info}>Model: {model}</Text>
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
