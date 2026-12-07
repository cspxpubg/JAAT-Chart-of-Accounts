import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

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


// Native Android full backup: write a real JSON file and open Android share/save sheet.
window.JAATBackup = {
  saveAndShare: async (json, fileName) => {
    const saved = await Filesystem.writeFile({ path: fileName, data: json, directory: Directory.Documents, recursive: true, encoding: 'utf8' });
    await Share.share({ title: 'JAAT Full Backup', text: 'JAAT Chart of Accounts full backup. Keep this file safe.', url: saved.uri, dialogTitle: 'Save JAAT backup' });
    return { uri: saved.uri };
  }
};
