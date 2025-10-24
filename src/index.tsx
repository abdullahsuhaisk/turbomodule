import Turbomodule from './NativeTurbomodule';

export function multiply(a: number, b: number): number {
  return Turbomodule.multiply(a, b);
}

export function getDeviceName(): string {
  return Turbomodule.getDeviceName();
}

export function getSystemVersion(): string {
  return Turbomodule.getSystemVersion();
}

export function getBatteryLevel(): Promise<number> {
  return Turbomodule.getBatteryLevel();
}

export function getDeviceId(): string {
  return Turbomodule.getDeviceId();
}

export function getModel(): string {
  return Turbomodule.getModel();
}

export default Turbomodule;
