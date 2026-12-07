import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';

window.JAATBiometric = {
  checkBiometry: () => BiometricAuth.checkBiometry(),
  authenticate: (options) => BiometricAuth.authenticate(options)
};

window.JAATVoice = {
  available: () => SpeechRecognition.available(),
  checkPermissions: () => SpeechRecognition.checkPermissions(),
  requestPermissions: () => SpeechRecognition.requestPermissions(),
  start: (options) => SpeechRecognition.start(options),
  stop: () => SpeechRecognition.stop()
};
