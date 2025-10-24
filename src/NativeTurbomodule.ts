import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  multiply(a: number, b: number): number;
  // DeviceInfo methods
  getDeviceName(): string;
  getSystemVersion(): string;
  getBatteryLevel(): Promise<number>;
  getDeviceId(): string;
  getModel(): string;
}

export default TurboModuleRegistry.getEnforcing<Spec>('Turbomodule');
