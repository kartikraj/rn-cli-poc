/**
 * TurboModule spec for NativeToast.
 * Android: native Toast; iOS: UIAlertController alert.
 *
 * @format
 */
import type { TurboModule } from 'react-native/Libraries/TurboModule/RCTExport';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  showNativeToast(message: string): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeToast');
