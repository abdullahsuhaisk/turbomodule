import Turbomodule from './NativeTurbomodule';

export function multiply(a: number, b: number): number {
  return Turbomodule.multiply(a, b);
}
