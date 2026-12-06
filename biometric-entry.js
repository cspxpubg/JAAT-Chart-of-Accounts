import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';

window.JAATBiometric = {
  checkBiometry: () => BiometricAuth.checkBiometry(),
  authenticate: (options) => BiometricAuth.authenticate(options)
};
